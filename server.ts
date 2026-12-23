import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';
import express, { NextFunction, Request, Response } from 'express';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import {
  buildSitemapXml,
  filterCakes,
  slugify,
  uniqueSlug,
  validateCakeInput,
  validateContactInput,
} from './src/lib/catalog';
import {
  CakeRecord,
  CategoryRecord,
  ContactRecord,
  createInitialCakes,
  createInitialCategories,
  createInitialContacts,
} from './src/lib/seedData';
import {
  renderAdminCakeFormPage,
  renderAdminCakesPage,
  renderAdminCategoriesPage,
  renderAdminDashboardPage,
  renderAdminLoginPage,
  renderAdminMessagesPage,
} from './src/views/admin';
import {
  AssetTags,
  renderCakeDetailPage,
  renderHomePage,
  renderMenuPage,
} from './src/views/storefront';

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const STORAGE_PUBLIC_DIR = path.resolve(ROOT_DIR, 'storage', 'app', 'public');
const UPLOADS_DIR = path.resolve(STORAGE_PUBLIC_DIR, 'cakes');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// In-memory store pre-seeded with the exact same 5 categories, 15 attached product photos, and 2 inquiries
let categories: CategoryRecord[] = createInitialCategories();
let cakes: CakeRecord[] = createInitialCakes();
let contacts: ContactRecord[] = createInitialContacts();
let nextCategoryId = categories.length + 1;
let nextCakeId = cakes.length + 1;
let nextContactId = contacts.length + 1;

// Admin Auth State (env ADMIN_PASSWORD takes precedence; otherwise supports first-run claim setup)
const DEFAULT_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@latortadijulia.it').trim().toLowerCase();
const DEFAULT_ADMIN_NAME = (process.env.ADMIN_NAME || 'Julia Admin').trim();
let claimedAdminEmail: string | null = null;
let claimedAdminHash: string | null = null;

function isEnvPasswordConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
}

function needsAdminSetup(): boolean {
  return !isEnvPasswordConfigured() && !claimedAdminHash;
}

interface SessionData {
  adminEmail?: string;
  adminName?: string;
  csrfToken: string;
  flashSuccess?: string;
  flashError?: string;
}

const sessions = new Map<string, SessionData>();
const SESSION_COOKIE = 'ltdj_session';

function isHttpsRequest(req: Request): boolean {
  const fwdProto = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  return req.secure || fwdProto === 'https';
}

function emitSessionCookie(
  req: Request,
  res: Response,
  sid: string,
  maxAgeSeconds = 60 * 60 * 8
): void {
  const attrs = isHttpsRequest(req)
    ? `Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=${maxAgeSeconds}`
    : `Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSeconds}`;
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=${encodeURIComponent(sid)}; ${attrs}`);
}

function getOrCreateSession(req: Request, res: Response): { sid: string; session: SessionData } {
  const existingSid = typeof req.cookies?.[SESSION_COOKIE] === 'string' ? req.cookies[SESSION_COOKIE] : '';
  if (existingSid && sessions.has(existingSid)) {
    return { sid: existingSid, session: sessions.get(existingSid)! };
  }
  const sid = crypto.randomBytes(32).toString('hex');
  const session: SessionData = {
    csrfToken: crypto.randomBytes(24).toString('hex'),
  };
  sessions.set(sid, session);
  emitSessionCookie(req, res, sid);
  return { sid, session };
}

function consumeFlash(session: SessionData): { flashSuccess?: string; flashError?: string } {
  const flashSuccess = session.flashSuccess;
  const flashError = session.flashError;
  delete session.flashSuccess;
  delete session.flashError;
  return { flashSuccess, flashError };
}

function verifyOriginAndCsrf(req: Request, session: SessionData): boolean {
  const origin = req.headers.origin;
  const expectedHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();
  if (origin && expectedHost) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== expectedHost) {
        return false;
      }
    } catch {
      return false;
    }
  }
  const token = String(req.body?._csrf ?? req.headers['x-csrf-token'] ?? '');
  if (!token || token.length !== session.csrfToken.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(session.csrfToken));
}

// Multer safe image upload (confined strictly within public/uploads)
const ALLOWED_MIMES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
    filename: (_req, file, cb) => {
      const ext = ALLOWED_MIMES[file.mimetype] || '.jpg';
      cb(null, `cake-${crypto.randomUUID()}${ext}`);
    },
  }),
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIMES[file.mimetype]) {
      cb(null, true);
    } else {
      cb(new Error('Formato immagine non supportato. Usa JPG, PNG o WebP.'));
    }
  },
});

function resolveUploadedUrl(file?: Express.Multer.File): string | null {
  if (!file) return null;
  const resolved = path.resolve(file.path);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
    return null;
  }
  return `/storage/cakes/${path.basename(resolved)}`;
}

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').toString().split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`).toString().split(',')[0].trim();
  return `${proto}://${host}`;
}

function getCategoriesWithCounts(): (CategoryRecord & { cakesCount: number })[] {
  return [...categories]
    .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name))
    .map((cat) => ({
      ...cat,
      cakesCount: cakes.filter((c) => c.categoryId === cat.id && c.isAvailable).length,
    }));
}

function getCategoriesWithAllCounts(): (CategoryRecord & { cakesCount: number })[] {
  return [...categories]
    .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name))
    .map((cat) => ({
      ...cat,
      cakesCount: cakes.filter((c) => c.categoryId === cat.id).length,
    }));
}

function getCategoryMap(): Map<number, string> {
  return new Map(categories.map((c) => [c.id, c.name]));
}

function getUnreadCount(): number {
  return contacts.filter((c) => !c.isRead).length;
}

function resolveProductionAssets(): AssetTags | null {
  const manifestPath = path.join(PUBLIC_DIR, 'build', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    return null;
  }
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) as Record<
      string,
      { file: string }
    >;
    const cssFile = manifest['resources/css/app.css']?.file;
    const jsFile = manifest['resources/js/app.js']?.file;
    if (cssFile && jsFile) {
      return {
        cssTag: `<link rel="stylesheet" href="/build/${cssFile}">`,
        jsTag: `<script type="module" src="/build/${jsFile}"></script>`,
      };
    }
  } catch {
    return null;
  }
  return null;
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(cookieParser());
  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());

  let assets: AssetTags;
  const prodAssets = process.env.NODE_ENV === 'production' ? resolveProductionAssets() : null;

  if (prodAssets) {
    assets = prodAssets;
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'custom',
    });
    app.use(vite.middlewares);
    assets = {
      cssTag: `<link rel="stylesheet" href="/resources/css/app.css">`,
      jsTag: `<script type="module" src="/resources/js/app.js"></script>`,
    };
  }

  // Mirror Laravel's `php artisan storage:link` (/storage -> storage/app/public)
  app.use('/storage', express.static(STORAGE_PUBLIC_DIR, { maxAge: '1h' }));
  // Static public assets (favicon.svg, /build/*, /img/*)
  app.use(express.static(PUBLIC_DIR, { maxAge: '1h' }));

  // Auth Guard Middleware for Admin Routes
  const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
    const { session } = getOrCreateSession(req, res);
    if (!session.adminEmail) {
      res.redirect('/admin/login');
      return;
    }
    next();
  };

  // --- PUBLIC STOREFRONT ROUTES ---

  app.get('/', (req, res) => {
    const { session } = getOrCreateSession(req, res);
    const { flashSuccess } = consumeFlash(session);
    const availableCakes = filterCakes(cakes, categories, {});
    const featured = [...availableCakes]
      .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.sortOrder - b.sortOrder)
      .slice(0, 9);

    res.send(
      renderHomePage({
        baseUrl: getBaseUrl(req),
        categories: getCategoriesWithCounts(),
        featuredCakes: featured,
        totalCakesCount: availableCakes.length,
        categoryNameById: getCategoryMap(),
        csrfToken: session.csrfToken,
        assets,
        contactSuccess: flashSuccess,
        prefillSubject: typeof req.query.prodotto === 'string' ? req.query.prodotto : '',
      })
    );
  });

  app.get('/cakes', (req, res) => {
    const activeCategory = typeof req.query.category === 'string' ? req.query.category : '';
    const activePrice = typeof req.query.price === 'string' ? req.query.price : '';
    const searchTerm = typeof req.query.search === 'string' ? req.query.search : '';

    const filtered = filterCakes(cakes, categories, {
      category: activeCategory,
      price: activePrice,
      search: searchTerm,
    });

    res.send(
      renderMenuPage({
        baseUrl: getBaseUrl(req),
        categories: getCategoriesWithCounts(),
        cakes: filtered,
        categoryNameById: getCategoryMap(),
        activeCategory,
        activePrice,
        searchTerm,
        assets,
      })
    );
  });

  app.get('/cakes/:slug', (req, res) => {
    const { session } = getOrCreateSession(req, res);
    const cake = cakes.find((c) => c.slug === req.params.slug);
    if (!cake) {
      res.status(404).send('Prodotto non trovato.');
      return;
    }
    const category = categories.find((c) => c.id === cake.categoryId);
    const relatedCakes = cakes
      .filter((c) => c.categoryId === cake.categoryId && c.id !== cake.id && c.isAvailable)
      .slice(0, 3);

    res.send(
      renderCakeDetailPage({
        baseUrl: getBaseUrl(req),
        cake,
        category,
        relatedCakes,
        isAdmin: Boolean(session.adminEmail),
        assets,
      })
    );
  });

  app.post('/contact', (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Sessione scaduta. Ricarica la pagina e riprova.');
      return;
    }

    const validation = validateContactInput(req.body ?? {});
    if (!validation.ok || !validation.data) {
      const availableCakes = filterCakes(cakes, categories, {});
      res.status(422).send(
        renderHomePage({
          baseUrl: getBaseUrl(req),
          categories: getCategoriesWithCounts(),
          featuredCakes: availableCakes.slice(0, 9),
          totalCakesCount: availableCakes.length,
          categoryNameById: getCategoryMap(),
          csrfToken: session.csrfToken,
          assets,
          contactErrors: validation.errors,
          contactOld: {
            name: String(req.body?.name ?? ''),
            email: String(req.body?.email ?? ''),
            phone: String(req.body?.phone ?? ''),
            branch: String(req.body?.branch ?? 'milano'),
            subject: String(req.body?.subject ?? ''),
            message: String(req.body?.message ?? ''),
          },
        })
      );
      return;
    }

    contacts.unshift({
      id: nextContactId++,
      ...validation.data,
      isRead: false,
      createdAt: new Date().toISOString(),
    });

    session.flashSuccess =
      'Grazie per il tuo messaggio! Il nostro laboratorio ti risponderà al più presto.';
    res.redirect('/#contatti');
  });

  app.get('/sitemap.xml', (req, res) => {
    res.type('application/xml; charset=utf-8').send(buildSitemapXml(getBaseUrl(req), categories, cakes));
  });

  // --- ADMIN AUTH ROUTES ---

  app.get('/admin/login', (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (session.adminEmail) {
      res.redirect('/admin');
      return;
    }
    res.send(
      renderAdminLoginPage({
        needsSetup: needsAdminSetup(),
        defaultEmail: claimedAdminEmail || DEFAULT_ADMIN_EMAIL,
        csrfToken: session.csrfToken,
        assets,
      })
    );
  });

  app.post('/admin/setup', async (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    if (!needsAdminSetup()) {
      res.redirect('/admin/login');
      return;
    }

    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      res.status(422).send(
        renderAdminLoginPage({
          needsSetup: true,
          defaultEmail: DEFAULT_ADMIN_EMAIL,
          oldEmail: email,
          csrfToken: session.csrfToken,
          error: 'Inserisci un indirizzo email valido e una password di almeno 8 caratteri.',
          assets,
        })
      );
      return;
    }

    claimedAdminEmail = email;
    claimedAdminHash = await bcrypt.hash(password, 10);

    // Regenerate session ID on login
    const newSid = crypto.randomBytes(32).toString('hex');
    const authedSession: SessionData = {
      adminEmail: email,
      adminName: DEFAULT_ADMIN_NAME,
      csrfToken: crypto.randomBytes(24).toString('hex'),
      flashSuccess: 'Account amministratore configurato e accesso effettuato.',
    };
    sessions.set(newSid, authedSession);
    emitSessionCookie(req, res, newSid);
    res.redirect('/admin');
  });

  app.post('/admin/login', async (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    if (needsAdminSetup()) {
      res.redirect('/admin/login');
      return;
    }

    const email = String(req.body?.email ?? '').trim().toLowerCase();
    const password = String(req.body?.password ?? '');

    let authenticated = false;
    if (isEnvPasswordConfigured()) {
      const expectedEmail = DEFAULT_ADMIN_EMAIL;
      const envPass = process.env.ADMIN_PASSWORD!.trim();
      const passBufA = Buffer.from(password);
      const passBufB = Buffer.from(envPass);
      authenticated =
        email === expectedEmail &&
        passBufA.length === passBufB.length &&
        crypto.timingSafeEqual(passBufA, passBufB);
    } else if (claimedAdminEmail && claimedAdminHash) {
      authenticated = email === claimedAdminEmail && (await bcrypt.compare(password, claimedAdminHash));
    }

    if (!authenticated) {
      res.status(401).send(
        renderAdminLoginPage({
          needsSetup: false,
          defaultEmail: claimedAdminEmail || DEFAULT_ADMIN_EMAIL,
          oldEmail: email,
          csrfToken: session.csrfToken,
          error: 'Credenziali non valide o account non autorizzato.',
          assets,
        })
      );
      return;
    }

    const newSid = crypto.randomBytes(32).toString('hex');
    sessions.set(newSid, {
      adminEmail: email,
      adminName: DEFAULT_ADMIN_NAME,
      csrfToken: crypto.randomBytes(24).toString('hex'),
    });
    emitSessionCookie(req, res, newSid);
    res.redirect('/admin');
  });

  app.post('/admin/logout', requireAdmin, (req, res) => {
    const { sid, session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    sessions.delete(sid);
    emitSessionCookie(req, res, '', 0);
    res.redirect('/admin/login');
  });

  // --- PROTECTED ADMIN WORKSPACE ROUTES ---

  app.get('/admin', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    const { flashSuccess } = consumeFlash(session);

    res.send(
      renderAdminDashboardPage({
        cakes: [...cakes].sort((a, b) => b.id - a.id),
        categories: getCategoriesWithAllCounts(),
        contacts,
        categoryNameById: getCategoryMap(),
        adminName: session.adminName || DEFAULT_ADMIN_NAME,
        csrfToken: session.csrfToken,
        flashSuccess,
        assets,
      })
    );
  });

  app.get('/admin/cakes', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    const { flashSuccess } = consumeFlash(session);
    const search = typeof req.query.search === 'string' ? req.query.search : '';
    const activeCategory = typeof req.query.category === 'string' ? req.query.category : '';

    const filtered = filterCakes(cakes, categories, {
      search,
      category: activeCategory,
      includeHidden: true,
    });

    res.send(
      renderAdminCakesPage({
        cakes: filtered,
        categories,
        categoryNameById: getCategoryMap(),
        search,
        activeCategory,
        adminName: session.adminName || DEFAULT_ADMIN_NAME,
        unreadCount: getUnreadCount(),
        csrfToken: session.csrfToken,
        flashSuccess,
        assets,
      })
    );
  });

  app.get('/admin/cakes/create', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    res.send(
      renderAdminCakeFormPage({
        categories,
        adminName: session.adminName || DEFAULT_ADMIN_NAME,
        unreadCount: getUnreadCount(),
        csrfToken: session.csrfToken,
        assets,
      })
    );
  });

  app.post('/admin/cakes', requireAdmin, upload.single('thumbnail'), (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }

    const validation = validateCakeInput(
      req.body ?? {},
      categories.map((c) => c.id)
    );
    if (!validation.ok || !validation.data) {
      res.status(422).send(
        renderAdminCakeFormPage({
          categories,
          errors: validation.errors,
          old: Object.fromEntries(
            Object.entries(req.body ?? {}).map(([k, v]) => [k, String(v ?? '')])
          ),
          adminName: session.adminName || DEFAULT_ADMIN_NAME,
          unreadCount: getUnreadCount(),
          csrfToken: session.csrfToken,
          assets,
        })
      );
      return;
    }

    const uploadedUrl = resolveUploadedUrl(req.file);
    const slug = uniqueSlug(
      validation.data.cakeName,
      cakes.map((c) => c.slug)
    );

    const newCake: CakeRecord = {
      id: nextCakeId++,
      slug,
      ...validation.data,
      thumbnail: uploadedUrl || '/storage/cakes/torta-reale-18-anni-con-corona.jpg',
      sortOrder: cakes.length + 1,
      updatedAt: new Date().toISOString(),
    };
    cakes.unshift(newCake);
    session.flashSuccess = `Prodotto "${newCake.cakeName}" aggiunto al catalogo.`;
    res.redirect('/admin/cakes');
  });

  app.get('/admin/cakes/:slug/edit', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    const cake = cakes.find((c) => c.slug === req.params.slug);
    if (!cake) {
      res.status(404).send('Prodotto non trovato.');
      return;
    }
    res.send(
      renderAdminCakeFormPage({
        cake,
        categories,
        adminName: session.adminName || DEFAULT_ADMIN_NAME,
        unreadCount: getUnreadCount(),
        csrfToken: session.csrfToken,
        assets,
      })
    );
  });

  app.post('/admin/cakes/:slug/update', requireAdmin, upload.single('thumbnail'), (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    const cake = cakes.find((c) => c.slug === req.params.slug);
    if (!cake) {
      res.status(404).send('Prodotto non trovato.');
      return;
    }

    const validation = validateCakeInput(
      req.body ?? {},
      categories.map((c) => c.id)
    );
    if (!validation.ok || !validation.data) {
      res.status(422).send(
        renderAdminCakeFormPage({
          cake,
          categories,
          errors: validation.errors,
          old: Object.fromEntries(
            Object.entries(req.body ?? {}).map(([k, v]) => [k, String(v ?? '')])
          ),
          adminName: session.adminName || DEFAULT_ADMIN_NAME,
          unreadCount: getUnreadCount(),
          csrfToken: session.csrfToken,
          assets,
        })
      );
      return;
    }

    const uploadedUrl = resolveUploadedUrl(req.file);
    cake.cakeName = validation.data.cakeName;
    cake.slug = uniqueSlug(
      validation.data.cakeName,
      cakes.map((c) => c.slug),
      cake.slug
    );
    cake.categoryId = validation.data.categoryId;
    cake.price = validation.data.price;
    cake.unit = validation.data.unit;
    cake.servings = validation.data.servings;
    cake.description = validation.data.description;
    cake.allergens = validation.data.allergens;
    cake.isFeatured = validation.data.isFeatured;
    cake.isAvailable = validation.data.isAvailable;
    cake.metaTitle = validation.data.metaTitle;
    cake.metaDescription = validation.data.metaDescription;
    if (uploadedUrl) {
      cake.thumbnail = uploadedUrl;
    }
    cake.updatedAt = new Date().toISOString();

    session.flashSuccess = `Prodotto "${cake.cakeName}" aggiornato con successo.`;
    res.redirect('/admin/cakes');
  });

  app.post('/admin/cakes/:slug/delete', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    const idx = cakes.findIndex((c) => c.slug === req.params.slug);
    if (idx !== -1) {
      const removed = cakes.splice(idx, 1)[0];
      session.flashSuccess = `Prodotto "${removed.cakeName}" eliminato.`;
    }
    res.redirect('/admin/cakes');
  });

  // Categories CRUD
  app.get('/admin/categories', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    const { flashSuccess, flashError } = consumeFlash(session);
    res.send(
      renderAdminCategoriesPage({
        categories: getCategoriesWithAllCounts(),
        adminName: session.adminName || DEFAULT_ADMIN_NAME,
        unreadCount: getUnreadCount(),
        csrfToken: session.csrfToken,
        flashSuccess,
        flashError,
        assets,
      })
    );
  });

  app.post('/admin/categories', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    const name = String(req.body?.name ?? '').trim();
    const description = String(req.body?.description ?? '').trim();
    const sortOrder = Math.max(0, Number(req.body?.sort_order) || 0);

    if (name.length < 2 || name.length > 120) {
      session.flashError = 'Il nome della categoria deve avere almeno 2 caratteri.';
      res.redirect('/admin/categories');
      return;
    }
    if (categories.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      session.flashError = 'Esiste già una categoria con questo nome.';
      res.redirect('/admin/categories');
      return;
    }

    categories.push({
      id: nextCategoryId++,
      name,
      slug: uniqueSlug(slugify(name), categories.map((c) => c.slug)),
      description,
      image: '/storage/categories/torte-eventi-cerimonie.jpg',
      sortOrder,
      updatedAt: new Date().toISOString(),
    });

    session.flashSuccess = `Categoria "${name}" creata con successo.`;
    res.redirect('/admin/categories');
  });

  app.post('/admin/categories/:slug/delete', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    const cat = categories.find((c) => c.slug === req.params.slug);
    if (cat) {
      if (cakes.some((cake) => cake.categoryId === cat.id)) {
        session.flashError =
          'Impossibile eliminare una categoria che contiene prodotti. Sposta prima i prodotti in un\'altra categoria.';
      } else {
        categories = categories.filter((c) => c.id !== cat.id);
        session.flashSuccess = `Categoria "${cat.name}" eliminata.`;
      }
    }
    res.redirect('/admin/categories');
  });

  // Messages Inbox
  app.get('/admin/messages', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    const { flashSuccess } = consumeFlash(session);
    res.send(
      renderAdminMessagesPage({
        messages: contacts,
        adminName: session.adminName || DEFAULT_ADMIN_NAME,
        unreadCount: getUnreadCount(),
        csrfToken: session.csrfToken,
        flashSuccess,
        assets,
      })
    );
  });

  app.post('/admin/messages/:id/toggle-read', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    const msg = contacts.find((m) => m.id === Number(req.params.id));
    if (msg) {
      msg.isRead = !msg.isRead;
      session.flashSuccess = 'Stato del messaggio aggiornato.';
    }
    res.redirect('/admin/messages');
  });

  app.post('/admin/messages/:id/delete', requireAdmin, (req, res) => {
    const { session } = getOrCreateSession(req, res);
    if (!verifyOriginAndCsrf(req, session)) {
      res.status(403).send('Token di sicurezza non valido.');
      return;
    }
    contacts = contacts.filter((m) => m.id !== Number(req.params.id));
    session.flashSuccess = 'Messaggio eliminato.';
    res.redirect('/admin/messages');
  });

  // Error handler for Multer / runtime errors
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[Server Error]', err.message);
    res.status(400).send(`Errore nella richiesta: ${err.message}`);
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`La Torta Di Julia server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
