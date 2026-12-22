import { CakeRecord, CategoryRecord, STORE_INFO } from './seedData';

export interface CakeFilters {
  search?: string;
  category?: string;
  price?: string;
  includeHidden?: boolean;
}

export function escapeHtml(input: unknown): string {
  const str = String(input ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    || 'prodotto';
}

export function uniqueSlug(
  name: string,
  existingSlugs: string[],
  ignoreSlug?: string
): string {
  const base = slugify(name);
  const taken = new Set(existingSlugs.filter((s) => s !== ignoreSlug));
  if (!taken.has(base)) {
    return base;
  }
  let counter = 2;
  while (taken.has(`${base}-${counter}`)) {
    counter++;
  }
  return `${base}-${counter}`;
}

export function formatEuro(price: number): string {
  return '€' + price.toFixed(2).replace('.', ',');
}

export function filterCakes(
  cakes: CakeRecord[],
  categories: CategoryRecord[],
  filters: CakeFilters
): CakeRecord[] {
  const search = (filters.search ?? '').trim().toLowerCase();
  const categoryFilter = (filters.category ?? '').trim().toLowerCase();
  const priceFilter = (filters.price ?? '').trim();

  const categoryBySlug = new Map(categories.map((c) => [c.slug.toLowerCase(), c.id]));

  return cakes
    .filter((cake) => {
      if (!filters.includeHidden && !cake.isAvailable) {
        return false;
      }
      if (search) {
        const hay = `${cake.cakeName} ${cake.description} ${cake.allergens}`.toLowerCase();
        if (!hay.includes(search)) {
          return false;
        }
      }
      if (categoryFilter) {
        const numericId = Number(categoryFilter);
        if (!Number.isNaN(numericId) && numericId > 0) {
          if (cake.categoryId !== numericId) return false;
        } else {
          const matchedId = categoryBySlug.get(categoryFilter);
          if (matchedId === undefined || cake.categoryId !== matchedId) return false;
        }
      }
      if (priceFilter === 'under_35' && cake.price > 35) return false;
      if (priceFilter === '35_60' && (cake.price < 35 || cake.price > 60)) return false;
      if (priceFilter === 'over_60' && cake.price <= 60) return false;
      return true;
    })
    .sort((a, b) => a.sortOrder - b.sortOrder || b.id - a.id);
}

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  errors: Record<string, string>;
}

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  branch: 'milano' | 'crema';
  subject: string;
  message: string;
}

export function validateContactInput(body: Record<string, unknown>): ValidationResult<ContactInput> {
  const errors: Record<string, string> = {};
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const branchRaw = String(body.branch ?? '').trim();
  const subject = String(body.subject ?? '').trim();
  const message = String(body.message ?? '').trim();

  if (name.length < 2 || name.length > 120) {
    errors.name = 'Inserisci un nome valido (almeno 2 caratteri).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Inserisci un indirizzo email valido.';
  }
  if (!/^[0-9\s\-+()]{8,25}$/.test(phone)) {
    errors.phone = 'Inserisci un numero di telefono valido.';
  }
  if (branchRaw !== 'milano' && branchRaw !== 'crema') {
    errors.branch = 'Seleziona una sede valida (Milano o Crema).';
  }
  if (subject.length < 3 || subject.length > 180) {
    errors.subject = 'Inserisci un oggetto di almeno 3 caratteri.';
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Scrivi un messaggio di almeno 10 caratteri.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      name,
      email,
      phone,
      branch: branchRaw as 'milano' | 'crema',
      subject,
      message,
    },
  };
}

export interface CakeInput {
  cakeName: string;
  categoryId: number;
  price: number;
  unit: string;
  servings: string;
  description: string;
  allergens: string;
  isFeatured: boolean;
  isAvailable: boolean;
  metaTitle: string;
  metaDescription: string;
}

export function validateCakeInput(
  body: Record<string, unknown>,
  validCategoryIds: number[]
): ValidationResult<CakeInput> {
  const errors: Record<string, string> = {};
  const cakeName = String(body.cake_name ?? '').trim();
  const categoryId = Number(body.category_id);
  const price = Number(body.price);
  const unit = String(body.unit ?? 'al kg').trim() || 'al kg';
  const servings = String(body.servings ?? '').trim();
  const description = String(body.description ?? '').trim();
  const allergens = String(body.allergens ?? '').trim();
  const metaTitle = String(body.meta_title ?? '').trim();
  const metaDescription = String(body.meta_description ?? '').trim();

  if (cakeName.length < 2 || cakeName.length > 160) {
    errors.cake_name = 'Il nome del prodotto deve avere tra 2 e 160 caratteri.';
  }
  if (!validCategoryIds.includes(categoryId)) {
    errors.category_id = 'Seleziona una categoria valida.';
  }
  if (Number.isNaN(price) || price < 1 || price > 9999.99) {
    errors.price = 'Inserisci un prezzo valido maggiore di €1.';
  }
  if (description.length < 10 || description.length > 2000) {
    errors.description = 'La descrizione deve contenere almeno 10 caratteri.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      cakeName,
      categoryId,
      price: Math.round(price * 100) / 100,
      unit: unit.slice(0, 40),
      servings: servings.slice(0, 80),
      description,
      allergens: allergens.slice(0, 255),
      isFeatured: body.is_featured === '1' || body.is_featured === 'on' || body.is_featured === true,
      isAvailable: body.is_available === '1' || body.is_available === 'on' || body.is_available === true,
      metaTitle: metaTitle.slice(0, 120),
      metaDescription: metaDescription.slice(0, 255),
    },
  };
}

export function buildBakeryJsonLd(baseUrl: string, description: string, imageUrl: string): string {
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: STORE_INFO.name,
    url: baseUrl,
    logo: `${baseUrl}/favicon.svg`,
    image: imageUrl,
    description,
    telephone: STORE_INFO.phone,
    email: STORE_INFO.email,
    servesCuisine: ['Pasticceria Italiana', 'Cake Design', 'Dolci Orientali'],
    priceRange: '€€',
    sameAs: Object.values(STORE_INFO.socials),
    department: STORE_INFO.branches.map((branch) => ({
      '@type': 'Bakery',
      name: `${STORE_INFO.name} – ${branch.city}`,
      telephone: STORE_INFO.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.street,
        addressLocality: branch.city,
        addressRegion: branch.region,
        postalCode: branch.postalCode,
        addressCountry: 'IT',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: branch.lat,
        longitude: branch.lng,
      },
      openingHours: 'Tu-Su 08:30-20:00',
    })),
  };
  return JSON.stringify(payload).replace(/<\/script/gi, '<\\/script');
}

export function buildProductJsonLd(
  baseUrl: string,
  cake: CakeRecord,
  categoryName: string
): string {
  const imgUrl = cake.thumbnail.startsWith('http') ? cake.thumbnail : `${baseUrl}${cake.thumbnail}`;
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: cake.cakeName,
    image: [imgUrl],
    description: cake.description,
    category: categoryName,
    brand: {
      '@type': 'Brand',
      name: STORE_INFO.name,
    },
    offers: {
      '@type': 'Offer',
      url: `${baseUrl}/cakes/${cake.slug}`,
      priceCurrency: 'EUR',
      price: cake.price.toFixed(2),
      availability: cake.isAvailable
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Bakery',
        name: STORE_INFO.name,
      },
    },
  };
  return JSON.stringify(payload).replace(/<\/script/gi, '<\\/script');
}

export function buildSitemapXml(
  baseUrl: string,
  categories: CategoryRecord[],
  cakes: CakeRecord[]
): string {
  const urls: string[] = [
    `<url><loc>${escapeHtml(baseUrl)}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>`,
    `<url><loc>${escapeHtml(baseUrl)}/cakes</loc><changefreq>daily</changefreq><priority>0.9</priority></url>`,
  ];

  for (const cat of categories) {
    urls.push(
      `<url><loc>${escapeHtml(baseUrl)}/cakes?category=${escapeHtml(cat.slug)}</loc><lastmod>${escapeHtml(cat.updatedAt)}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`
    );
  }

  for (const cake of cakes.filter((c) => c.isAvailable)) {
    urls.push(
      `<url><loc>${escapeHtml(baseUrl)}/cakes/${escapeHtml(cake.slug)}</loc><lastmod>${escapeHtml(cake.updatedAt)}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
}
