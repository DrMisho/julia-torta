import {
  buildBakeryJsonLd,
  buildProductJsonLd,
  escapeHtml,
  formatEuro,
} from '../lib/catalog';
import {
  CakeRecord,
  CategoryRecord,
  STORE_INFO,
} from '../lib/seedData';

export interface AssetTags {
  cssTag: string;
  jsTag: string;
}

interface StorefrontShellOptions {
  title: string;
  description: string;
  canonicalUrl: string;
  baseUrl: string;
  ogImage?: string;
  ogType?: string;
  activePath: 'home' | 'cakes' | 'other';
  productJsonLd?: string;
  assets: AssetTags;
  content: string;
}

function renderStorefrontShell(opts: StorefrontShellOptions): string {
  const ogImg = opts.ogImage ?? `${opts.baseUrl}/assets/aistudio/photo_2025-01-22_19-12-08_c609388c.jpg`;
  const bakeryLd = buildBakeryJsonLd(opts.baseUrl, opts.description, ogImg);
  const keywords =
    'torte artigianali Milano, pasticceria Crema, torte personalizzate Milano, torta 18 anni, torta compleanno su misura, baklava pistacchio Milano, dolci orientali Crema, La Torta Di Julia, cake design Lombardia';

  const branchFooterHtml = STORE_INFO.branches
    .map(
      (b) => `
      <div class="space-y-3">
        <h3 class="text-sm font-semibold tracking-wide text-white">${escapeHtml(b.label)}</h3>
        <address class="not-italic text-sm leading-relaxed text-stone-400">
          ${escapeHtml(b.street)}<br>
          ${escapeHtml(b.postalCode)} ${escapeHtml(b.city)} ${escapeHtml(b.region)}, ${escapeHtml(b.country)}
        </address>
        <p class="text-xs text-stone-400">${escapeHtml(b.hours)}</p>
        <a href="${escapeHtml(b.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="inline-block text-sm font-medium text-stone-200 underline underline-offset-4 hover:text-white">
          Indicazioni su Google Maps
        </a>
      </div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(opts.title)}</title>
  <meta name="description" content="${escapeHtml(opts.description)}">
  <meta name="keywords" content="${escapeHtml(keywords)}">
  <meta name="author" content="La Torta Di Julia">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="geo.region" content="IT-25">
  <meta name="geo.placename" content="Milano, Crema">
  <link rel="canonical" href="${escapeHtml(opts.canonicalUrl)}">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="alternate icon" href="/favicon.ico">
  <link rel="apple-touch-icon" href="/favicon.svg">
  <meta name="theme-color" content="#8C2D46">

  <meta property="og:locale" content="it_IT">
  <meta property="og:type" content="${escapeHtml(opts.ogType ?? 'website')}">
  <meta property="og:site_name" content="La Torta Di Julia">
  <meta property="og:title" content="${escapeHtml(opts.title)}">
  <meta property="og:description" content="${escapeHtml(opts.description)}">
  <meta property="og:url" content="${escapeHtml(opts.canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImg)}">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(opts.title)}">
  <meta name="twitter:description" content="${escapeHtml(opts.description)}">
  <meta name="twitter:image" content="${escapeHtml(ogImg)}">

  <script type="application/ld+json">${bakeryLd}</script>
  ${opts.productJsonLd ? `<script type="application/ld+json">${opts.productJsonLd}</script>` : ''}

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  ${opts.assets.cssTag}
</head>
<body class="bg-canvas text-ink antialiased selection:bg-brand/15 selection:text-brand">
  <header class="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
    <div class="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
      <a href="/" class="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <img src="/favicon.svg" alt="" width="34" height="34" class="h-8.5 w-8.5 rounded-lg" aria-hidden="true">
        <span class="font-display text-2xl font-bold tracking-tight text-ink">La Torta Di Julia</span>
      </a>

      <nav aria-label="Navigazione principale" class="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted">
        <a href="/" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink ${opts.activePath === 'home' ? 'text-ink underline underline-offset-8 decoration-brand decoration-2' : ''}">Home</a>
        <a href="/cakes" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink ${opts.activePath === 'cakes' ? 'text-ink underline underline-offset-8 decoration-brand decoration-2' : ''}">Collezioni</a>
        <a href="/#chi-siamo" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink">Chi Siamo</a>
        <a href="/#sedi" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink">Le Sedi</a>
      </nav>

      <div class="flex items-center gap-3 shrink-0">
        <a href="/#contatti" class="hidden sm:inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0">
          Ordina Su Misura
        </a>
        <button
          type="button"
          data-mobile-menu-toggle
          aria-expanded="false"
          aria-controls="mobile-nav"
          aria-label="Apri menu di navigazione"
          class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink md:hidden hover:bg-surface-subtle"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>
    </div>

    <div id="mobile-nav" data-mobile-menu class="hidden border-t border-line bg-surface px-4 py-4 md:hidden">
      <nav aria-label="Navigazione mobile" class="flex flex-col gap-2 text-sm font-medium">
        <a href="/" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Home</a>
        <a href="/cakes" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Collezioni &amp; Prezzi</a>
        <a href="/#chi-siamo" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Chi Siamo</a>
        <a href="/#sedi" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Le Sedi (Milano &amp; Crema)</a>
        <a href="/#contatti" class="mt-2 inline-flex items-center justify-center rounded-lg bg-brand px-4 py-3 text-center font-semibold text-white hover:bg-brand-hover">Ordina Su Misura</a>
      </nav>
    </div>
  </header>

  <main>${opts.content}</main>

  <footer class="mt-24 border-t border-line bg-ink text-stone-300">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div class="space-y-4">
          <a href="/" class="inline-flex items-center gap-3">
            <img src="/favicon.svg" alt="" width="34" height="34" class="h-8.5 w-8.5 rounded-lg" aria-hidden="true">
            <span class="font-display text-2xl font-bold text-white">La Torta Di Julia</span>
          </a>
          <p class="text-sm leading-relaxed text-stone-400">
            Alta pasticceria artigianale dal 2008. Torte personalizzate per cerimonie e compleanni, crostate di frutta fresca e dolci orientali al pistacchio.
          </p>
          <div class="flex items-center gap-4 pt-1 text-sm">
            <a href="${escapeHtml(STORE_INFO.socials.instagram)}" target="_blank" rel="noopener noreferrer" class="text-stone-300 underline-offset-4 hover:text-white hover:underline">Instagram</a>
            <span aria-hidden="true" class="text-stone-600">·</span>
            <a href="${escapeHtml(STORE_INFO.socials.tiktok)}" target="_blank" rel="noopener noreferrer" class="text-stone-300 underline-offset-4 hover:text-white hover:underline">TikTok</a>
            <span aria-hidden="true" class="text-stone-600">·</span>
            <a href="${escapeHtml(STORE_INFO.socials.facebook)}" target="_blank" rel="noopener noreferrer" class="text-stone-300 underline-offset-4 hover:text-white hover:underline">Facebook</a>
          </div>
        </div>

        ${branchFooterHtml}

        <div class="space-y-3">
          <h3 class="text-sm font-semibold tracking-wide text-white">Contatti &amp; Link</h3>
          <div class="space-y-1.5 text-sm text-stone-400">
            <p><a href="tel:${escapeHtml(STORE_INFO.phoneHref)}" class="hover:text-white">${escapeHtml(STORE_INFO.phone)}</a></p>
            <p><a href="mailto:${escapeHtml(STORE_INFO.email)}" class="hover:text-white">${escapeHtml(STORE_INFO.email)}</a></p>
          </div>
          <ul class="space-y-2 pt-3 text-sm">
            <li><a href="/cakes" class="text-stone-400 hover:text-white">Catalogo Completo</a></li>
            <li><a href="/sitemap.xml" class="text-stone-400 hover:text-white">Mappa del Sito (SEO)</a></li>
            <li><a href="/admin" class="text-stone-400 hover:text-white">Area Riservata Admin</a></li>
          </ul>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800 pt-8 text-xs text-stone-500 sm:flex-row">
        <p>&copy; ${new Date().getFullYear()} La Torta Di Julia. Tutti i diritti riservati.</p>
        <p>Milano · Crema — Pasticceria Artigianale</p>
      </div>
    </div>
  </footer>
  ${opts.assets.jsTag}
</body>
</html>`;
}

function renderCakeCard(cake: CakeRecord, categoryName: string): string {
  return `
  <article class="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
    <a href="/cakes/${escapeHtml(cake.slug)}" class="relative block aspect-[4/3] overflow-hidden bg-surface-subtle">
      <img
        src="${escapeHtml(cake.thumbnail || '/img/no-image.png')}"
        alt="${escapeHtml(cake.cakeName)} – ${escapeHtml(categoryName)}"
        loading="lazy"
        referrerpolicy="no-referrer"
        class="h-full w-full object-cover object-[center_20%] transition-transform duration-300 group-hover:scale-[1.03]"
      >
    </a>
    <div class="flex flex-1 flex-col justify-between p-5">
      <div>
        <div class="flex items-center gap-2 text-xs text-ink-muted">
          <span>${escapeHtml(categoryName)}</span>
          ${cake.servings ? `<span aria-hidden="true">·</span><span class="truncate">${escapeHtml(cake.servings)}</span>` : ''}
        </div>
        <h3 class="mt-2 font-display text-2xl font-semibold leading-snug text-ink">
          <a href="/cakes/${escapeHtml(cake.slug)}" class="transition-colors hover:text-brand">${escapeHtml(cake.cakeName)}</a>
        </h3>
        <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted">${escapeHtml(cake.description)}</p>
      </div>
      <div class="mt-5 flex items-baseline justify-between border-t border-line pt-4">
        <div class="flex items-baseline gap-1.5">
          <span class="text-base font-bold text-ink tabular-nums">${escapeHtml(formatEuro(cake.price))}</span>
          <span class="text-xs text-ink-muted">${escapeHtml(cake.unit)}</span>
        </div>
        <a href="/cakes/${escapeHtml(cake.slug)}" class="text-sm font-semibold text-brand transition-colors hover:text-brand-hover whitespace-nowrap shrink-0">Scopri dettagli</a>
      </div>
    </div>
  </article>`;
}

export function renderHomePage(params: {
  baseUrl: string;
  categories: (CategoryRecord & { cakesCount: number })[];
  featuredCakes: CakeRecord[];
  totalCakesCount: number;
  categoryNameById: Map<number, string>;
  csrfToken: string;
  assets: AssetTags;
  contactSuccess?: string;
  contactErrors?: Record<string, string>;
  contactOld?: Record<string, string>;
  prefillSubject?: string;
}): string {
  const categoryCardsHtml = params.categories
    .map(
      (cat) => `
      <a href="/cakes?category=${escapeHtml(cat.slug)}" class="group overflow-hidden rounded-xl border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div class="aspect-[4/3] overflow-hidden bg-surface-subtle">
          <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" loading="lazy" referrerpolicy="no-referrer" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105">
        </div>
        <div class="p-4">
          <h3 class="font-display text-lg font-bold leading-snug text-ink group-hover:text-brand">${escapeHtml(cat.name)}</h3>
          <p class="mt-1 text-xs text-ink-muted tabular-nums">${cat.cakesCount} prodotti</p>
        </div>
      </a>`
    )
    .join('');

  const featuredTabsHtml = params.categories
    .map(
      (cat) => `
      <a href="/cakes?category=${escapeHtml(cat.slug)}" class="rounded-md px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink whitespace-nowrap shrink-0">
        ${escapeHtml(cat.name.replace(/^(Torte per |Torte di |Torte alla )/i, ''))}
      </a>`
    )
    .join('');

  const featuredCardsHtml = params.featuredCakes
    .map((cake) => renderCakeCard(cake, params.categoryNameById.get(cake.categoryId) ?? 'Artigianale'))
    .join('');

  const branchesHtml = STORE_INFO.branches
    .map(
      (b) => `
      <div class="rounded-xl border border-line bg-canvas p-5">
        <p class="text-xs font-semibold text-brand">${escapeHtml(b.label)}</p>
        <p class="mt-1.5 text-sm font-semibold text-ink">${escapeHtml(b.street)}</p>
        <p class="text-sm text-ink-muted">${escapeHtml(b.postalCode)} ${escapeHtml(b.city)} ${escapeHtml(b.region)}, ${escapeHtml(b.country)}</p>
        <p class="mt-2 text-xs text-ink-muted">${escapeHtml(b.hours)}</p>
        <a href="${escapeHtml(b.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-xs font-semibold text-brand underline-offset-4 hover:underline">
          Apri su Google Maps
        </a>
      </div>`
    )
    .join('');

  const errs = params.contactErrors ?? {};
  const old = params.contactOld ?? {};
  const subjectVal = old.subject ?? params.prefillSubject ?? '';

  const content = `
  <section class="border-b border-line bg-surface">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div class="grid items-stretch gap-10 lg:grid-cols-12">
        <div class="flex flex-col justify-center lg:col-span-6 lg:pr-6">
          <p class="text-sm font-medium tracking-wide text-brand">
            Pasticceria Artigianale dal 2008 · Milano &amp; Crema
          </p>
          <h1 class="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Torte artigianali scolpite per i tuoi momenti più belli
          </h1>
          <p class="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
            Dalle torte monumentali per 18esimi e cerimonie ai dolci mediorientali al pistacchio preparati ogni mattina nel nostro laboratorio. Ingredienti freschi, ricette di famiglia e decorazioni interamente fatte a mano.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-4">
            <a href="/cakes" class="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0">
              Esplora le Collezioni
            </a>
            <a href="#contatti" class="inline-flex items-center justify-center rounded-lg border border-line bg-surface px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle whitespace-nowrap shrink-0">
              Richiedi Torta Su Misura
            </a>
          </div>
        </div>

        <div class="lg:col-span-6">
          <div class="grid h-full grid-cols-12 gap-4">
            <div class="col-span-7 overflow-hidden rounded-2xl border border-line bg-surface-subtle">
              <img src="/assets/aistudio/photo_2025-01-22_19-12-08_c609388c.jpg" alt="Torta Reale 18 Anni a tre piani con corona – La Torta Di Julia" referrerpolicy="no-referrer" class="h-full min-h-[340px] w-full object-cover lg:h-full">
            </div>
            <div class="col-span-5 grid grid-rows-2 gap-4">
              <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
                <img src="/assets/aistudio/photo_2024-10-26_23-07-07_0a21b0c0.jpg" alt="Cheesecake ai frutti di bosco freschi" referrerpolicy="no-referrer" class="h-full min-h-[160px] w-full object-cover">
              </div>
              <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
                <img src="/assets/aistudio/IMG-20250121-WA0006_ea0dc643.jpg" alt="Vassoio Gran Selezione Baklava e Pistacchio" referrerpolicy="no-referrer" class="h-full min-h-[160px] w-full object-cover">
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-8 lg:grid-cols-4">
        <div>
          <p class="font-display text-2xl font-bold text-ink tabular-nums">Dal 2008</p>
          <p class="mt-1 text-sm text-ink-muted">Ricette artigianali di famiglia</p>
        </div>
        <div>
          <p class="font-display text-2xl font-bold text-ink tabular-nums">2 Boutique</p>
          <p class="mt-1 text-sm text-ink-muted">Milano (Via Padova) e Crema</p>
        </div>
        <div>
          <p class="font-display text-2xl font-bold text-ink tabular-nums">100% Su Misura</p>
          <p class="mt-1 text-sm text-ink-muted">Cake design, gusti e dediche</p>
        </div>
        <div>
          <p class="font-display text-2xl font-bold text-ink tabular-nums">Ogni Mattina</p>
          <p class="mt-1 text-sm text-ink-muted">Frutta fresca e pistacchio intero</p>
        </div>
      </div>
    </div>
  </section>

  <section id="collezioni" class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p class="text-sm font-medium text-brand">Le Nostre Specialità</p>
        <h2 class="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Esplora per Categoria</h2>
      </div>
      <a href="/cakes" class="text-sm font-semibold text-brand underline-offset-4 hover:underline whitespace-nowrap shrink-0">
        Vedi tutto il menu (${params.totalCakesCount} creazioni)
      </a>
    </div>

    <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5" data-testid="category-grid">
      ${categoryCardsHtml}
    </div>

    <div class="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-14 sm:flex-row sm:items-end">
      <div>
        <p class="text-sm font-medium text-brand">Selezione della Pasticceria</p>
        <h2 class="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Le Creazioni più Richieste</h2>
      </div>
      <div class="flex flex-wrap items-center gap-1 rounded-lg bg-surface-subtle p-1">
        <a href="/cakes" class="rounded-md bg-surface px-3 py-1.5 text-xs font-semibold text-ink shadow-xs whitespace-nowrap shrink-0">Tutte</a>
        ${featuredTabsHtml}
      </div>
    </div>

    <div class="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3" data-testid="featured-grid">
      ${featuredCardsHtml}
    </div>

    <div class="mt-12 text-center">
      <a href="/cakes" class="inline-flex items-center justify-center rounded-lg border border-ink bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white">
        Apri il Catalogo Completo &amp; Listino Prezzi
      </a>
    </div>
  </section>

  <section id="chi-siamo" class="border-y border-line bg-surface py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
            <img src="/assets/aistudio/photo_2024-10-26_23-07-02_225cb693.jpg" alt="La nostra pasticceria artigianale La Torta Di Julia" loading="lazy" referrerpolicy="no-referrer" class="aspect-[4/3] w-full object-cover">
          </div>
        </div>
        <div class="lg:col-span-6">
          <p class="text-sm font-medium text-brand">Chi Siamo</p>
          <h2 class="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
            L'incontro tra alta pasticceria italiana e tradizione orientale
          </h2>
          <p class="mt-5 text-base leading-relaxed text-ink-muted">
            Nata nel 2008 dalla passione per l'arte dolciaria, <strong>La Torta Di Julia</strong> unisce la finezza del cake design italiano e delle crostate di frutta fresca con l'autenticità della pasticceria mediorientale al pistacchio.
          </p>
          <p class="mt-4 text-base leading-relaxed text-ink-muted">
            Ogni torta nasce su ordinazione nel nostro laboratorio: pan di Spagna soffici, creme preparate al momento con bacche di vaniglia, frutta selezionata e decorazioni modellate a mano per rendere indimenticabile ogni compleanno, matrimonio, nascita o evento aziendale.
          </p>

          <div id="sedi" class="mt-8 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            ${branchesHtml}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="contatti" class="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
    <div class="grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <p class="text-sm font-medium text-brand">Ordini &amp; Consulenza</p>
        <h2 class="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
          Prenota la tua torta o richiedi un preventivo
        </h2>
        <p class="mt-4 text-base leading-relaxed text-ink-muted">
          Raccontaci l'occasione, il numero di invitati, il gusto preferito e la sede di ritiro tra Milano e Crema. Ti ricontatteremo rapidamente per definire ogni dettaglio.
        </p>

        <dl class="mt-8 space-y-5 border-t border-line pt-6 text-sm">
          <div>
            <dt class="font-semibold text-ink">Telefono &amp; WhatsApp</dt>
            <dd class="mt-1 text-ink-muted"><a href="tel:${escapeHtml(STORE_INFO.phoneHref)}" class="hover:text-brand">${escapeHtml(STORE_INFO.phone)}</a></dd>
          </div>
          <div>
            <dt class="font-semibold text-ink">Email</dt>
            <dd class="mt-1 text-ink-muted"><a href="mailto:${escapeHtml(STORE_INFO.email)}" class="hover:text-brand">${escapeHtml(STORE_INFO.email)}</a></dd>
          </div>
          <div>
            <dt class="font-semibold text-ink">Le Nostre Sedi</dt>
            <dd class="mt-1 space-y-1 text-ink-muted">
              <p>Via Padova, 95, 20127 Milano MI, Italy</p>
              <p>Viale Alcide De Gasperi, 7, 26013 Crema CR, Italy</p>
            </dd>
          </div>
        </dl>
      </div>

      <div class="lg:col-span-7">
        <div class="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          ${params.contactSuccess ? `<div role="status" class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm font-medium text-emerald-900">${escapeHtml(params.contactSuccess)}</div>` : ''}
          <form action="/contact" method="POST" class="space-y-5">
            <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="block text-sm font-medium text-ink">Nome e Cognome</label>
                <input id="contact-name" name="name" type="text" required value="${escapeHtml(old.name ?? '')}" placeholder="Es. Chiara Rossi" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                ${errs.name ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.name)}</p>` : ''}
              </div>
              <div>
                <label for="contact-email" class="block text-sm font-medium text-ink">Email</label>
                <input id="contact-email" name="email" type="email" required value="${escapeHtml(old.email ?? '')}" placeholder="nome@esempio.it" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                ${errs.email ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.email)}</p>` : ''}
              </div>
            </div>

            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-phone" class="block text-sm font-medium text-ink">Telefono</label>
                <input id="contact-phone" name="phone" type="tel" required value="${escapeHtml(old.phone ?? '')}" placeholder="+39 380 000 0000" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                ${errs.phone ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.phone)}</p>` : ''}
              </div>
              <div>
                <label for="contact-branch" class="block text-sm font-medium text-ink">Sede di Ritiro Preferita</label>
                <select id="contact-branch" name="branch" required class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                  <option value="milano" ${old.branch === 'milano' ? 'selected' : ''}>Milano – Via Padova, 95</option>
                  <option value="crema" ${old.branch === 'crema' ? 'selected' : ''}>Crema – Viale Alcide De Gasperi, 7</option>
                </select>
                ${errs.branch ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.branch)}</p>` : ''}
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block text-sm font-medium text-ink">Occasione o Prodotto</label>
              <input id="contact-subject" name="subject" type="text" required value="${escapeHtml(subjectVal)}" placeholder="Es. Torta di compleanno per 25 persone" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
              ${errs.subject ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.subject)}</p>` : ''}
            </div>

            <div>
              <label for="contact-message" class="block text-sm font-medium text-ink">Dettagli della Richiesta</label>
              <textarea id="contact-message" name="message" rows="4" required placeholder="Indica data dell'evento, numero di porzioni, gusti desiderati o personalizzazioni..." class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">${escapeHtml(old.message ?? '')}</textarea>
              ${errs.message ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.message)}</p>` : ''}
            </div>

            <button type="submit" class="w-full rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">
              Invia Richiesta alla Pasticceria
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>`;

  return renderStorefrontShell({
    title: 'La Torta Di Julia – Torte Artigianali a Milano e Crema',
    description:
      'Pasticceria artigianale a Milano (Via Padova 95) e Crema (Viale De Gasperi 7). Torte personalizzate per compleanni, 18esimi, cerimonie, crostate fresche e baklava al pistacchio.',
    canonicalUrl: `${params.baseUrl}/`,
    baseUrl: params.baseUrl,
    activePath: 'home',
    assets: params.assets,
    content,
  });
}

export function renderMenuPage(params: {
  baseUrl: string;
  categories: (CategoryRecord & { cakesCount: number })[];
  cakes: CakeRecord[];
  categoryNameById: Map<number, string>;
  activeCategory: string;
  activePrice: string;
  searchTerm: string;
  assets: AssetTags;
}): string {
  const buildFilterUrl = (cat: string) => {
    const qs = new URLSearchParams();
    if (cat) qs.set('category', cat);
    if (params.searchTerm) qs.set('search', params.searchTerm);
    if (params.activePrice) qs.set('price', params.activePrice);
    const s = qs.toString();
    return s ? `/cakes?${s}` : '/cakes';
  };

  const tabsHtml = params.categories
    .map((cat) => {
      const isActive = params.activeCategory === cat.slug || params.activeCategory === String(cat.id);
      return `<a href="${escapeHtml(buildFilterUrl(cat.slug))}" class="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${isActive ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'}">${escapeHtml(cat.name)} (${cat.cakesCount})</a>`;
    })
    .join('');

  const gridHtml =
    params.cakes.length > 0
      ? `
      <p class="mb-6 text-sm text-ink-muted tabular-nums" data-testid="catalog-count">Mostrati ${params.cakes.length} prodotti</p>
      <div class="grid gap-7 sm:grid-cols-2 lg:grid-cols-3" data-testid="catalog-grid">
        ${params.cakes.map((cake) => renderCakeCard(cake, params.categoryNameById.get(cake.categoryId) ?? 'Artigianale')).join('')}
      </div>`
      : `
      <div class="rounded-2xl border border-line bg-surface px-6 py-16 text-center">
        <h2 class="font-display text-2xl font-bold text-ink">Nessun dolce trovato</h2>
        <p class="mt-2 text-sm text-ink-muted">Prova a rimuovere i filtri o esplora tutte le categorie disponibili.</p>
        <a href="/cakes" class="mt-6 inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">Mostra tutto il catalogo</a>
      </div>`;

  const content = `
  <section class="border-b border-line bg-surface py-12">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" class="text-xs text-ink-muted">
        <a href="/" class="hover:text-ink">Home</a>
        <span aria-hidden="true" class="mx-2">/</span>
        <span class="text-ink">Collezioni &amp; Prezzi</span>
      </nav>

      <div class="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <h1 class="font-display text-4xl font-bold text-ink sm:text-5xl">Menu &amp; Collezioni</h1>
          <p class="mt-2 max-w-2xl text-base text-ink-muted">
            Tutte le nostre torte e specialità di pasticceria, ordinabili presso le sedi di Milano e Crema.
          </p>
        </div>

        <form action="/cakes" method="GET" class="flex flex-wrap items-center gap-3">
          ${params.activeCategory ? `<input type="hidden" name="category" value="${escapeHtml(params.activeCategory)}">` : ''}
          <label for="menu-search" class="sr-only">Cerca una torta o dolce</label>
          <input id="menu-search" type="search" name="search" value="${escapeHtml(params.searchTerm)}" placeholder="Cerca torta, pistacchio, frutta..." class="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink sm:w-64 focus:border-brand focus:bg-surface focus:outline-none">
          <label for="menu-price" class="sr-only">Fascia di prezzo</label>
          <select id="menu-price" name="price" class="rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
            <option value="">Tutti i prezzi</option>
            <option value="under_35" ${params.activePrice === 'under_35' ? 'selected' : ''}>Fino a €35</option>
            <option value="35_60" ${params.activePrice === '35_60' ? 'selected' : ''}>€35 – €60</option>
            <option value="over_60" ${params.activePrice === 'over_60' ? 'selected' : ''}>Oltre €60</option>
          </select>
          <button type="submit" class="rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0">Filtra</button>
          ${params.searchTerm || params.activeCategory || params.activePrice ? `<a href="/cakes" class="text-sm font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline whitespace-nowrap shrink-0">Ripristina</a>` : ''}
        </form>
      </div>

      <div class="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-surface-subtle p-1.5">
        <a href="${escapeHtml(buildFilterUrl(''))}" class="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${!params.activeCategory ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'}">Tutte le Categorie</a>
        ${tabsHtml}
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    ${gridHtml}
  </section>`;

  return renderStorefrontShell({
    title: 'Menu e Prezzi Torte Artigianali | La Torta Di Julia Milano & Crema',
    description:
      'Scopri il menu completo e i prezzi di La Torta Di Julia: torte personalizzate, 18esimi, torte bambini, cheesecake, crostate e baklava al pistacchio.',
    canonicalUrl: `${params.baseUrl}/cakes`,
    baseUrl: params.baseUrl,
    activePath: 'cakes',
    assets: params.assets,
    content,
  });
}

export function renderCakeDetailPage(params: {
  baseUrl: string;
  cake: CakeRecord;
  category?: CategoryRecord;
  relatedCakes: CakeRecord[];
  isAdmin: boolean;
  assets: AssetTags;
}): string {
  const catName = params.category?.name ?? 'Pasticceria Artigianale';
  const productLd = buildProductJsonLd(params.baseUrl, params.cake, catName);
  const fullImg = params.cake.thumbnail.startsWith('http')
    ? params.cake.thumbnail
    : `${params.baseUrl}${params.cake.thumbnail}`;

  const relatedHtml =
    params.relatedCakes.length > 0
      ? `
      <div class="mt-20 border-t border-line pt-14">
        <h2 class="font-display text-3xl font-bold text-ink">Altre creazioni in questa categoria</h2>
        <div class="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          ${params.relatedCakes.map((rc) => renderCakeCard(rc, catName)).join('')}
        </div>
      </div>`
      : '';

  const content = `
  <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
    <nav aria-label="Breadcrumb" class="text-xs text-ink-muted">
      <a href="/" class="hover:text-ink">Home</a>
      <span aria-hidden="true" class="mx-2">/</span>
      <a href="/cakes" class="hover:text-ink">Collezioni</a>
      ${params.category ? `<span aria-hidden="true" class="mx-2">/</span><a href="/cakes?category=${escapeHtml(params.category.slug)}" class="hover:text-ink">${escapeHtml(params.category.name)}</a>` : ''}
      <span aria-hidden="true" class="mx-2">/</span>
      <span class="text-ink">${escapeHtml(params.cake.cakeName)}</span>
    </nav>

    <div class="mt-8 grid items-start gap-10 lg:grid-cols-12">
      <div class="lg:col-span-6 lg:sticky lg:top-24">
        <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
          <img src="${escapeHtml(params.cake.thumbnail || '/img/no-image.png')}" alt="${escapeHtml(params.cake.cakeName)}" referrerpolicy="no-referrer" class="max-h-[560px] w-full bg-surface-subtle object-contain">
        </div>
      </div>

      <div class="lg:col-span-6">
        <div class="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
            <span>${escapeHtml(catName)}</span>
            <span aria-hidden="true">·</span>
            <span>${params.cake.isAvailable ? 'Disponibile su ordinazione' : 'Temporaneamente non disponibile'}</span>
          </div>

          <h1 class="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">${escapeHtml(params.cake.cakeName)}</h1>

          <div class="mt-5 flex items-baseline gap-2 border-y border-line py-4">
            <span class="text-3xl font-bold text-ink tabular-nums">${escapeHtml(formatEuro(params.cake.price))}</span>
            <span class="text-sm text-ink-muted">${escapeHtml(params.cake.unit)}</span>
          </div>

          <p class="mt-5 text-base leading-relaxed text-ink-muted">${escapeHtml(params.cake.description)}</p>

          <dl class="mt-6 grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-2">
            ${params.cake.servings ? `<div><dt class="font-semibold text-ink">Porzioni / Formato</dt><dd class="mt-1 text-ink-muted">${escapeHtml(params.cake.servings)}</dd></div>` : ''}
            ${params.cake.allergens ? `<div><dt class="font-semibold text-ink">Allergeni</dt><dd class="mt-1 text-ink-muted">${escapeHtml(params.cake.allergens)}</dd></div>` : ''}
            <div class="sm:col-span-2">
              <dt class="font-semibold text-ink">Ritiro in Pasticceria</dt>
              <dd class="mt-1 space-y-0.5 text-ink-muted">
                <p>Milano — Via Padova, 95, 20127 Milano MI, Italy</p>
                <p>Crema — Viale Alcide De Gasperi, 7, 26013 Crema CR, Italy</p>
              </dd>
            </div>
          </dl>

          <div class="mt-8 flex flex-wrap gap-3">
            <a href="/?prodotto=${encodeURIComponent('Ordine: ' + params.cake.cakeName)}#contatti" class="flex-1 inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap">
              Richiedi Questa Creazione
            </a>
            <a href="tel:${escapeHtml(STORE_INFO.phoneHref)}" class="inline-flex items-center justify-center rounded-lg border border-line bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle whitespace-nowrap">
              Chiama ${escapeHtml(STORE_INFO.phone)}
            </a>
          </div>

          ${params.isAdmin ? `<div class="mt-6 flex items-center gap-3 border-t border-line pt-5 text-xs"><span class="text-ink-muted">Gestione rapida:</span><a href="/admin/cakes/${escapeHtml(params.cake.slug)}/edit" class="font-semibold text-brand hover:underline">Modifica nel Pannello Admin</a></div>` : ''}
        </div>
      </div>
    </div>

    ${relatedHtml}
  </section>`;

  return renderStorefrontShell({
    title: params.cake.metaTitle || `${params.cake.cakeName} | La Torta Di Julia`,
    description: params.cake.metaDescription || params.cake.description.slice(0, 155),
    canonicalUrl: `${params.baseUrl}/cakes/${params.cake.slug}`,
    baseUrl: params.baseUrl,
    ogImage: fullImg,
    ogType: 'product',
    activePath: 'cakes',
    productJsonLd: productLd,
    assets: params.assets,
    content,
  });
}
