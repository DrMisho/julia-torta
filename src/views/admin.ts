import { escapeHtml, formatEuro } from '../lib/catalog';
import { CakeRecord, CategoryRecord, ContactRecord } from '../lib/seedData';
import { AssetTags } from './storefront';

interface AdminShellOptions {
  title: string;
  breadcrumb: string;
  activeNav: 'dashboard' | 'cakes' | 'categories' | 'messages';
  adminName: string;
  unreadCount: number;
  csrfToken: string;
  flashSuccess?: string;
  flashError?: string;
  assets: AssetTags;
  content: string;
}

function renderAdminShell(opts: AdminShellOptions): string {
  const navItem = (href: string, label: string, key: AdminShellOptions['activeNav'], extra?: string) => {
    const active = opts.activeNav === key;
    return `<a href="${href}" class="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors ${active ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'}"><span>${escapeHtml(label)}</span>${extra ? `<span class="font-mono text-xs tabular-nums text-slate-300">${escapeHtml(extra)}</span>` : ''}</a>`;
  };

  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>${escapeHtml(opts.title)} – Admin | La Torta Di Julia</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  ${opts.assets.cssTag}
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
  <div class="flex min-h-screen">
    <div data-admin-backdrop class="fixed inset-0 z-30 hidden bg-slate-900/50 lg:hidden"></div>

    <aside data-admin-sidebar class="fixed inset-y-0 left-0 z-40 flex w-64 -translate-x-full flex-col bg-slate-900 text-slate-200 transition-transform duration-200 lg:static lg:translate-x-0">
      <div class="flex h-16 items-center gap-3 border-b border-slate-800 px-5">
        <img src="/favicon.svg" alt="" width="30" height="30" class="h-7.5 w-7.5 rounded-lg" aria-hidden="true">
        <div class="min-w-0">
          <p class="truncate text-sm font-bold text-white">La Torta Di Julia</p>
          <p class="truncate text-xs text-slate-400">Console Gestionale</p>
        </div>
      </div>

      <nav aria-label="Menu Amministrazione" class="flex-1 space-y-1 px-3 py-5 text-sm font-medium">
        ${navItem('/admin', 'Panoramica', 'dashboard')}
        ${navItem('/admin/cakes', 'Prodotti & Torte', 'cakes')}
        ${navItem('/admin/categories', 'Categorie', 'categories')}
        ${navItem('/admin/messages', 'Messaggi Clienti', 'messages', opts.unreadCount > 0 ? String(opts.unreadCount) : undefined)}
      </nav>

      <div class="space-y-2 border-t border-slate-800 p-4 text-xs">
        <a href="/" class="flex w-full items-center justify-center rounded-lg border border-slate-700 px-3 py-2 font-medium text-slate-200 transition-colors hover:bg-slate-800">
          Apri Sito Pubblico
        </a>
        <form action="/admin/logout" method="POST">
          <input type="hidden" name="_csrf" value="${escapeHtml(opts.csrfToken)}">
          <button type="submit" class="w-full rounded-lg px-3 py-2 text-center font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white">
            Disconnetti (${escapeHtml(opts.adminName)})
          </button>
        </form>
      </div>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
        <div class="flex min-w-0 items-center gap-3">
          <button type="button" data-admin-sidebar-toggle aria-expanded="false" aria-label="Apri menu laterale" class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden">
            <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
          <p class="truncate text-sm text-slate-500">
            <span>Admin</span>
            <span aria-hidden="true" class="mx-2">/</span>
            <span class="font-semibold text-slate-900">${escapeHtml(opts.breadcrumb)}</span>
          </p>
        </div>

        <div class="flex shrink-0 items-center gap-3">
          <a href="/admin/cakes/create" class="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0">
            + Nuova Torta
          </a>
        </div>
      </header>

      <main class="flex-1 p-4 sm:p-6 lg:p-8">
        ${opts.flashSuccess ? `<div role="status" class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">${escapeHtml(opts.flashSuccess)}</div>` : ''}
        ${opts.flashError ? `<div role="alert" class="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900">${escapeHtml(opts.flashError)}</div>` : ''}
        ${opts.content}
      </main>
    </div>
  </div>
  ${opts.assets.jsTag}
</body>
</html>`;
}

export function renderAdminLoginPage(params: {
  needsSetup: boolean;
  defaultEmail: string;
  csrfToken: string;
  error?: string;
  oldEmail?: string;
  assets: AssetTags;
}): string {
  const formAction = params.needsSetup ? '/admin/setup' : '/admin/login';
  const headingSub = params.needsSetup
    ? 'Configurazione Iniziale Amministratore'
    : 'Accesso Pannello di Controllo';
  const buttonLabel = params.needsSetup
    ? 'Crea Password Admin & Accedi'
    : 'Accedi alla Console';

  return `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Accesso Amministrazione – La Torta Di Julia</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  ${params.assets.cssTag}
</head>
<body class="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12 text-slate-900 antialiased">
  <div class="w-full max-w-md">
    <div class="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div class="flex items-center gap-3">
        <img src="/favicon.svg" alt="" width="38" height="38" class="h-9.5 w-9.5 rounded-lg" aria-hidden="true">
        <div>
          <h1 class="font-display text-2xl font-bold leading-none text-slate-900">La Torta Di Julia</h1>
          <p class="mt-1 text-xs text-slate-500">${escapeHtml(headingSub)}</p>
        </div>
      </div>

      ${params.needsSetup ? `<div class="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">Prima esecuzione in anteprima: imposta una password amministratore (minimo 8 caratteri) per proteggere la console gestionale.</div>` : ''}
      ${params.error ? `<div role="alert" class="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">${escapeHtml(params.error)}</div>` : ''}

      <form method="POST" action="${formAction}" class="mt-6 space-y-5">
        <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">
        <div>
          <label for="admin-email" class="block text-sm font-medium text-slate-700">Indirizzo Email</label>
          <input id="admin-email" name="email" type="email" required autocomplete="email" value="${escapeHtml(params.oldEmail || params.defaultEmail)}" placeholder="admin@latortadijulia.it" class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand focus:outline-none">
        </div>

        <div>
          <label for="admin-password" class="block text-sm font-medium text-slate-700">Password</label>
          <input id="admin-password" name="password" type="password" required minlength="${params.needsSetup ? '8' : '1'}" autocomplete="${params.needsSetup ? 'new-password' : 'current-password'}" placeholder="${params.needsSetup ? 'Scegli una password (min. 8 caratteri)' : 'Inserisci la tua password'}" class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand focus:outline-none">
        </div>

        <button type="submit" class="w-full rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">
          ${escapeHtml(buttonLabel)}
        </button>
      </form>

      <div class="mt-6 border-t border-slate-200 pt-5 text-center">
        <a href="/" class="text-xs font-medium text-slate-500 hover:text-slate-900">&larr; Torna al sito pubblico</a>
      </div>
    </div>
  </div>
  ${params.assets.jsTag}
</body>
</html>`;
}

export function renderAdminDashboardPage(params: {
  cakes: CakeRecord[];
  categories: (CategoryRecord & { cakesCount: number })[];
  contacts: ContactRecord[];
  categoryNameById: Map<number, string>;
  adminName: string;
  csrfToken: string;
  flashSuccess?: string;
  assets: AssetTags;
}): string {
  const availableCount = params.cakes.filter((c) => c.isAvailable).length;
  const featuredCount = params.cakes.filter((c) => c.isFeatured).length;
  const unreadCount = params.contacts.filter((m) => !m.isRead).length;

  const recentRows = params.cakes
    .slice(0, 6)
    .map(
      (cake) => `
      <tr class="hover:bg-slate-50/70">
        <td class="px-5 py-3">
          <div class="flex items-center gap-3">
            <img src="${escapeHtml(cake.thumbnail || '/img/no-image.png')}" alt="" class="h-10 w-10 shrink-0 rounded-lg bg-slate-100 object-cover">
            <span class="max-w-[210px] truncate font-medium text-slate-900">${escapeHtml(cake.cakeName)}</span>
          </div>
        </td>
        <td class="px-4 py-3 text-xs text-slate-600">${escapeHtml(params.categoryNameById.get(cake.categoryId) ?? '—')}</td>
        <td class="px-4 py-3 text-right font-mono text-xs font-medium text-slate-900 tabular-nums">${escapeHtml(formatEuro(cake.price))}</td>
        <td class="px-5 py-3 text-right">
          <a href="/admin/cakes/${escapeHtml(cake.slug)}/edit" class="text-xs font-semibold text-brand hover:underline">Modifica</a>
        </td>
      </tr>`
    )
    .join('');

  const catList = params.categories
    .map(
      (cat) => `
      <li class="flex items-center justify-between py-3 text-sm">
        <span class="text-slate-700">${escapeHtml(cat.name)}</span>
        <span class="font-mono text-xs font-semibold text-slate-900 tabular-nums">${cat.cakesCount}</span>
      </li>`
    )
    .join('');

  const msgList = params.contacts
    .slice(0, 5)
    .map(
      (msg) => `
      <div class="px-5 py-3.5">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="font-semibold text-slate-900">${escapeHtml(msg.name)}</span>
          <span class="text-slate-500">${escapeHtml(msg.branch === 'milano' ? 'Milano' : 'Crema')} · ${msg.isRead ? 'Letto' : 'Nuovo'}</span>
        </div>
        <p class="mt-1 truncate text-xs text-slate-600">${escapeHtml(msg.subject)}</p>
      </div>`
    )
    .join('');

  const content = `
  <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
    <div class="rounded-xl border border-slate-200 bg-white p-5">
      <p class="text-xs font-medium text-slate-500">Prodotti in Catalogo</p>
      <p class="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">${params.cakes.length}</p>
      <p class="mt-1 text-xs text-slate-500 tabular-nums">${availableCount} disponibili online</p>
    </div>
    <div class="rounded-xl border border-slate-200 bg-white p-5">
      <p class="text-xs font-medium text-slate-500">Categorie Attive</p>
      <p class="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">${params.categories.length}</p>
      <p class="mt-1 text-xs text-slate-500">Organizzazione menu</p>
    </div>
    <div class="rounded-xl border border-slate-200 bg-white p-5">
      <p class="text-xs font-medium text-slate-500">In Evidenza in Home</p>
      <p class="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">${featuredCount}</p>
      <p class="mt-1 text-xs text-slate-500">Vetrina principale</p>
    </div>
    <div class="rounded-xl border border-slate-200 bg-white p-5">
      <p class="text-xs font-medium text-slate-500">Richieste Non Lette</p>
      <p class="mt-2 font-mono text-3xl font-semibold text-brand tabular-nums">${unreadCount}</p>
      <p class="mt-1 text-xs text-slate-500 tabular-nums">${params.contacts.length} messaggi totali</p>
    </div>
  </div>

  <div class="mt-8 grid gap-6 lg:grid-cols-12">
    <section class="rounded-xl border border-slate-200 bg-white lg:col-span-7">
      <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <h2 class="text-sm font-semibold text-slate-900">Prodotti Recenti</h2>
        <a href="/admin/cakes" class="text-xs font-semibold text-brand hover:underline">Gestisci tutti</a>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
            <tr>
              <th class="px-5 py-3 font-medium">Prodotto</th>
              <th class="px-4 py-3 font-medium">Categoria</th>
              <th class="px-4 py-3 text-right font-medium">Prezzo</th>
              <th class="px-5 py-3 text-right font-medium">Azione</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">${recentRows}</tbody>
        </table>
      </div>
    </section>

    <div class="space-y-6 lg:col-span-5">
      <section class="rounded-xl border border-slate-200 bg-white">
        <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 class="text-sm font-semibold text-slate-900">Distribuzione Categorie</h2>
          <a href="/admin/categories" class="text-xs font-semibold text-brand hover:underline">Gestisci</a>
        </div>
        <ul class="divide-y divide-slate-100 px-5">${catList}</ul>
      </section>

      <section class="rounded-xl border border-slate-200 bg-white">
        <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 class="text-sm font-semibold text-slate-900">Ultime Richieste Clienti</h2>
          <a href="/admin/messages" class="text-xs font-semibold text-brand hover:underline">Apri posta</a>
        </div>
        <div class="divide-y divide-slate-100">${msgList || '<p class="px-5 py-6 text-center text-sm text-slate-500">Nessun messaggio ricevuto.</p>'}</div>
      </section>
    </div>
  </div>`;

  return renderAdminShell({
    title: 'Panoramica',
    breadcrumb: 'Panoramica',
    activeNav: 'dashboard',
    adminName: params.adminName,
    unreadCount,
    csrfToken: params.csrfToken,
    flashSuccess: params.flashSuccess,
    assets: params.assets,
    content,
  });
}

export function renderAdminCakesPage(params: {
  cakes: CakeRecord[];
  categories: CategoryRecord[];
  categoryNameById: Map<number, string>;
  search: string;
  activeCategory: string;
  adminName: string;
  unreadCount: number;
  csrfToken: string;
  flashSuccess?: string;
  assets: AssetTags;
}): string {
  const catOptions = params.categories
    .map(
      (cat) =>
        `<option value="${escapeHtml(cat.slug)}" ${params.activeCategory === cat.slug ? 'selected' : ''}>${escapeHtml(cat.name)}</option>`
    )
    .join('');

  const rows = params.cakes
    .map(
      (cake) => `
      <tr class="hover:bg-slate-50/70">
        <td class="px-5 py-3.5">
          <div class="flex items-center gap-3.5">
            <img src="${escapeHtml(cake.thumbnail || '/img/no-image.png')}" alt="" class="h-12 w-12 shrink-0 rounded-lg bg-slate-100 object-cover">
            <div class="min-w-0">
              <a href="/cakes/${escapeHtml(cake.slug)}" target="_blank" class="block max-w-xs truncate font-semibold text-slate-900 hover:text-brand">${escapeHtml(cake.cakeName)}</a>
              <p class="mt-0.5 max-w-xs truncate text-xs text-slate-500">${escapeHtml(cake.servings || cake.slug)}</p>
            </div>
          </div>
        </td>
        <td class="px-4 py-3.5 text-xs text-slate-700">${escapeHtml(params.categoryNameById.get(cake.categoryId) ?? '—')}</td>
        <td class="px-4 py-3.5 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums">
          ${escapeHtml(formatEuro(cake.price))}
          <span class="block font-sans text-xs font-normal text-slate-500">${escapeHtml(cake.unit)}</span>
        </td>
        <td class="px-4 py-3.5 text-xs">
          <span class="font-medium ${cake.isAvailable ? 'text-emerald-700' : 'text-red-700'}">${cake.isAvailable ? 'Disponibile' : 'Nascosto'}</span>
          ${cake.isFeatured ? `<span class="text-slate-400"> · </span><span class="font-medium text-amber-700">In Evidenza</span>` : ''}
        </td>
        <td class="px-5 py-3.5 text-right">
          <div class="inline-flex items-center gap-2">
            <a href="/admin/cakes/${escapeHtml(cake.slug)}/edit" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap">Modifica</a>
            <form action="/admin/cakes/${escapeHtml(cake.slug)}/delete" method="POST" data-confirm-delete>
              <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">
              <button type="submit" aria-label="Elimina ${escapeHtml(cake.cakeName)}" class="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 whitespace-nowrap">Elimina</button>
            </form>
          </div>
        </td>
      </tr>`
    )
    .join('');

  const content = `
  <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
    <div>
      <h1 class="text-xl font-bold text-slate-900">Gestione Prodotti &amp; Torte</h1>
      <p class="mt-0.5 text-sm text-slate-500">Modifica prezzi, fotografie, descrizioni e metadati SEO del catalogo.</p>
    </div>
    <a href="/admin/cakes/create" class="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover whitespace-nowrap shrink-0">+ Aggiungi Prodotto</a>
  </div>

  <form method="GET" action="/admin/cakes" class="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
    <label for="admin-cake-search" class="sr-only">Cerca prodotto</label>
    <input id="admin-cake-search" type="search" name="search" value="${escapeHtml(params.search)}" placeholder="Cerca per nome o descrizione..." class="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm sm:w-72 focus:border-brand focus:outline-none">
    <label for="admin-cake-cat" class="sr-only">Filtra per categoria</label>
    <select id="admin-cake-cat" name="category" class="rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">
      <option value="">Tutte le categorie</option>
      ${catOptions}
    </select>
    <button type="submit" class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0">Filtra</button>
    ${params.search || params.activeCategory ? `<a href="/admin/cakes" class="text-sm font-medium text-slate-500 hover:text-slate-900">Ripristina</a>` : ''}
  </form>

  <div class="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
          <tr>
            <th class="px-5 py-3.5">Prodotto</th>
            <th class="px-4 py-3.5">Categoria</th>
            <th class="px-4 py-3.5 text-right">Prezzo</th>
            <th class="px-4 py-3.5">Stato</th>
            <th class="px-5 py-3.5 text-right">Azioni</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">${rows || '<tr><td colspan="5" class="px-5 py-12 text-center text-sm text-slate-500">Nessun prodotto trovato.</td></tr>'}</tbody>
      </table>
    </div>
  </div>`;

  return renderAdminShell({
    title: 'Prodotti & Torte',
    breadcrumb: 'Prodotti & Torte',
    activeNav: 'cakes',
    adminName: params.adminName,
    unreadCount: params.unreadCount,
    csrfToken: params.csrfToken,
    flashSuccess: params.flashSuccess,
    assets: params.assets,
    content,
  });
}

export function renderAdminCakeFormPage(params: {
  cake?: CakeRecord;
  categories: CategoryRecord[];
  errors?: Record<string, string>;
  old?: Record<string, string>;
  adminName: string;
  unreadCount: number;
  csrfToken: string;
  assets: AssetTags;
}): string {
  const isEdit = Boolean(params.cake);
  const errs = params.errors ?? {};
  const val = (key: string, fallback: string) => escapeHtml(params.old?.[key] ?? fallback);
  const selectedCatId = Number(params.old?.category_id ?? params.cake?.categoryId ?? params.categories[0]?.id ?? 1);
  const isAvailable = params.old ? params.old.is_available === '1' : (params.cake?.isAvailable ?? true);
  const isFeatured = params.old ? params.old.is_featured === '1' : (params.cake?.isFeatured ?? false);

  const catOptions = params.categories
    .map(
      (cat) =>
        `<option value="${cat.id}" ${selectedCatId === cat.id ? 'selected' : ''}>${escapeHtml(cat.name)}</option>`
    )
    .join('');

  const actionUrl = isEdit ? `/admin/cakes/${encodeURIComponent(params.cake!.slug)}/update` : '/admin/cakes';

  const content = `
  <div class="max-w-4xl">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-bold text-slate-900">${isEdit ? `Modifica: ${escapeHtml(params.cake!.cakeName)}` : 'Aggiungi Nuovo Prodotto'}</h1>
        <p class="mt-0.5 text-sm text-slate-500">Compila i dettagli del prodotto, carica una foto e ottimizza i testi SEO.</p>
      </div>
      <a href="/admin/cakes" class="text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">&larr; Elenco Prodotti</a>
    </div>

    <form action="${actionUrl}" method="POST" enctype="multipart/form-data" class="mt-6 space-y-6">
      <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">

      <div class="grid gap-6 rounded-xl border border-slate-200 bg-white p-6 md:grid-cols-2">
        <div class="md:col-span-2">
          <label for="cake_name" class="block text-sm font-medium text-slate-700">Nome del Prodotto *</label>
          <input id="cake_name" name="cake_name" type="text" required value="${val('cake_name', params.cake?.cakeName ?? '')}" placeholder="Es. Torta Pistacchio di Bronte" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
          ${errs.cake_name ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.cake_name)}</p>` : ''}
        </div>

        <div>
          <label for="category_id" class="block text-sm font-medium text-slate-700">Categoria *</label>
          <select id="category_id" name="category_id" required class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
            ${catOptions}
          </select>
          ${errs.category_id ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.category_id)}</p>` : ''}
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label for="price" class="block text-sm font-medium text-slate-700">Prezzo (€) *</label>
            <input id="price" name="price" type="number" step="0.50" min="1" required value="${val('price', params.cake ? String(params.cake.price) : '')}" placeholder="45.00" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-brand focus:outline-none">
            ${errs.price ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.price)}</p>` : ''}
          </div>
          <div>
            <label for="unit" class="block text-sm font-medium text-slate-700">Unità *</label>
            <input id="unit" name="unit" type="text" required value="${val('unit', params.cake?.unit ?? 'al kg')}" placeholder="al kg" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
          </div>
        </div>

        <div>
          <label for="servings" class="block text-sm font-medium text-slate-700">Porzioni / Formato</label>
          <input id="servings" name="servings" type="text" value="${val('servings', params.cake?.servings ?? '')}" placeholder="Es. 12 – 20 porzioni" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
        </div>

        <div>
          <label for="allergens" class="block text-sm font-medium text-slate-700">Allergeni</label>
          <input id="allergens" name="allergens" type="text" value="${val('allergens', params.cake?.allergens ?? '')}" placeholder="Es. Glutine, Uova, Latte, Pistacchio" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
        </div>

        <div class="md:col-span-2">
          <label for="description" class="block text-sm font-medium text-slate-700">Descrizione Completa *</label>
          <textarea id="description" name="description" rows="4" required class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">${val('description', params.cake?.description ?? '')}</textarea>
          ${errs.description ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.description)}</p>` : ''}
        </div>

        <div class="md:col-span-2">
          <label for="thumbnail" class="block text-sm font-medium text-slate-700">Fotografia Prodotto (JPG, PNG, WebP · max 4MB)</label>
          <div class="mt-2 flex flex-wrap items-center gap-5">
            <img id="cake-photo-preview" src="${escapeHtml(params.cake?.thumbnail || '/img/no-image.png')}" alt="Anteprima foto prodotto" class="h-24 w-32 rounded-lg border border-slate-200 bg-slate-100 object-cover">
            <div class="min-w-[220px] flex-1">
              <input id="thumbnail" name="thumbnail" type="file" accept="image/jpeg,image/png,image/webp" data-preview-target="#cake-photo-preview" class="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-slate-800 hover:file:bg-slate-200">
              ${errs.thumbnail ? `<p class="mt-1 text-xs text-red-700">${escapeHtml(errs.thumbnail)}</p>` : ''}
            </div>
          </div>
        </div>

        <div class="flex items-center gap-6 border-t border-slate-100 pt-4 md:col-span-2">
          <label class="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" name="is_available" value="1" ${isAvailable ? 'checked' : ''} class="h-4 w-4 rounded border-slate-300 text-brand">
            <span>Visibile e disponibile sul sito</span>
          </label>
          <label class="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input type="checkbox" name="is_featured" value="1" ${isFeatured ? 'checked' : ''} class="h-4 w-4 rounded border-slate-300 text-brand">
            <span>Mostra in evidenza in Homepage</span>
          </label>
        </div>
      </div>

      <div class="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
        <div>
          <h2 class="text-sm font-semibold text-slate-900">Ottimizzazione SEO (Google)</h2>
          <p class="text-xs text-slate-500">Opzionale: personalizza il titolo e la descrizione mostrati nei risultati di ricerca.</p>
        </div>
        <div>
          <label for="meta_title" class="block text-sm font-medium text-slate-700">Meta Title</label>
          <input id="meta_title" name="meta_title" type="text" maxlength="120" value="${val('meta_title', params.cake?.metaTitle ?? '')}" placeholder="Es. Torta Personalizzata Milano | La Torta Di Julia" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">
        </div>
        <div>
          <label for="meta_description" class="block text-sm font-medium text-slate-700">Meta Description</label>
          <textarea id="meta_description" name="meta_description" rows="2" maxlength="255" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">${val('meta_description', params.cake?.metaDescription ?? '')}</textarea>
        </div>
      </div>

      <div class="flex items-center justify-end gap-3">
        <a href="/admin/cakes" class="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Annulla</a>
        <button type="submit" class="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">${isEdit ? 'Salva Modifiche' : 'Pubblica Prodotto'}</button>
      </div>
    </form>
  </div>`;

  return renderAdminShell({
    title: isEdit ? 'Modifica Prodotto' : 'Nuovo Prodotto',
    breadcrumb: isEdit ? 'Prodotti / Modifica' : 'Prodotti / Nuovo',
    activeNav: 'cakes',
    adminName: params.adminName,
    unreadCount: params.unreadCount,
    csrfToken: params.csrfToken,
    assets: params.assets,
    content,
  });
}

export function renderAdminCategoriesPage(params: {
  categories: (CategoryRecord & { cakesCount: number })[];
  adminName: string;
  unreadCount: number;
  csrfToken: string;
  flashSuccess?: string;
  flashError?: string;
  assets: AssetTags;
}): string {
  const rows = params.categories
    .map(
      (cat) => `
      <div class="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div class="flex min-w-0 items-center gap-4">
          <img src="${escapeHtml(cat.image || '/img/no-image.png')}" alt="" class="h-14 w-16 shrink-0 rounded-lg bg-slate-100 object-cover">
          <div class="min-w-0">
            <p class="font-semibold text-slate-900">${escapeHtml(cat.name)}</p>
            <p class="mt-0.5 line-clamp-1 text-xs text-slate-500">${escapeHtml(cat.description || 'Nessuna descrizione')}</p>
            <p class="mt-1 font-mono text-xs text-slate-500 tabular-nums">${cat.cakesCount} prodotti · Ordine ${cat.sortOrder}</p>
          </div>
        </div>
        <div class="flex shrink-0 items-center gap-2">
          <a href="/admin/cakes?category=${escapeHtml(cat.slug)}" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap">Vedi Prodotti</a>
          <form action="/admin/categories/${escapeHtml(cat.slug)}/delete" method="POST" data-confirm-delete>
            <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">
            <button type="submit" aria-label="Elimina categoria ${escapeHtml(cat.name)}" class="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap">Elimina</button>
          </form>
        </div>
      </div>`
    )
    .join('');

  const content = `
  <div class="grid gap-8 lg:grid-cols-12">
    <section class="h-fit rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
      <h1 class="text-base font-bold text-slate-900">Nuova Categoria</h1>
      <p class="mt-1 text-xs text-slate-500">Organizza le torte e i dolci del menu in sezioni chiare.</p>
      <form action="/admin/categories" method="POST" class="mt-5 space-y-4">
        <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">
        <div>
          <label for="cat-name" class="block text-sm font-medium text-slate-700">Nome Categoria *</label>
          <input id="cat-name" name="name" type="text" required placeholder="Es. Torte Matrimoniali" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">
        </div>
        <div>
          <label for="cat-desc" class="block text-sm font-medium text-slate-700">Descrizione</label>
          <textarea id="cat-desc" name="description" rows="3" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none"></textarea>
        </div>
        <div>
          <label for="cat-order" class="block text-sm font-medium text-slate-700">Ordine di visualizzazione</label>
          <input id="cat-order" name="sort_order" type="number" min="0" value="${params.categories.length + 1}" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm tabular-nums focus:border-brand focus:outline-none">
        </div>
        <button type="submit" class="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">Crea Categoria</button>
      </form>
    </section>

    <section class="rounded-xl border border-slate-200 bg-white lg:col-span-8">
      <div class="border-b border-slate-200 px-6 py-4">
        <h2 class="text-base font-bold text-slate-900">Categorie Esistenti (${params.categories.length})</h2>
      </div>
      <div class="divide-y divide-slate-100">${rows}</div>
    </section>
  </div>`;

  return renderAdminShell({
    title: 'Categorie',
    breadcrumb: 'Categorie',
    activeNav: 'categories',
    adminName: params.adminName,
    unreadCount: params.unreadCount,
    csrfToken: params.csrfToken,
    flashSuccess: params.flashSuccess,
    flashError: params.flashError,
    assets: params.assets,
    content,
  });
}

export function renderAdminMessagesPage(params: {
  messages: ContactRecord[];
  adminName: string;
  unreadCount: number;
  csrfToken: string;
  flashSuccess?: string;
  assets: AssetTags;
}): string {
  const cards = params.messages
    .map(
      (msg) => `
      <article class="rounded-xl border ${msg.isRead ? 'border-slate-200 bg-white' : 'border-brand/30 bg-white shadow-xs'} p-5">
        <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span class="font-semibold text-slate-900">${escapeHtml(msg.name)}</span>
              <span aria-hidden="true">·</span>
              <span>Sede ${msg.branch === 'milano' ? 'Milano' : 'Crema'}</span>
              <span aria-hidden="true">·</span>
              <span class="${msg.isRead ? 'text-slate-500' : 'font-semibold text-brand'}">${msg.isRead ? 'Letto' : 'Nuova richiesta'}</span>
              <span aria-hidden="true">·</span>
              <time class="tabular-nums">${escapeHtml(msg.createdAt.slice(0, 16).replace('T', ' '))}</time>
            </div>
            <h2 class="mt-2 text-base font-semibold text-slate-900">${escapeHtml(msg.subject)}</h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">${escapeHtml(msg.message)}</p>
            <div class="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
              <a href="mailto:${escapeHtml(msg.email)}" class="hover:text-brand">${escapeHtml(msg.email)}</a>
              <a href="tel:${escapeHtml(msg.phone)}" class="hover:text-brand">${escapeHtml(msg.phone)}</a>
            </div>
          </div>
          <div class="flex shrink-0 items-center gap-2">
            <form action="/admin/messages/${msg.id}/toggle-read" method="POST">
              <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">
              <button type="submit" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap">${msg.isRead ? 'Segna non letto' : 'Segna come letto'}</button>
            </form>
            <form action="/admin/messages/${msg.id}/delete" method="POST" data-confirm-delete>
              <input type="hidden" name="_csrf" value="${escapeHtml(params.csrfToken)}">
              <button type="submit" aria-label="Elimina messaggio di ${escapeHtml(msg.name)}" class="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap">Elimina</button>
            </form>
          </div>
        </div>
      </article>`
    )
    .join('');

  const content = `
  <div>
    <h1 class="text-xl font-bold text-slate-900">Richieste &amp; Preventivi Clienti</h1>
    <p class="mt-0.5 text-sm text-slate-500 tabular-nums">${params.unreadCount} messaggi non letti</p>
  </div>
  <div class="mt-6 space-y-4">
    ${cards || '<div class="rounded-xl border border-slate-200 bg-white p-12 text-center"><p class="text-sm text-slate-500">Nessun messaggio ricevuto al momento.</p></div>'}
  </div>`;

  return renderAdminShell({
    title: 'Messaggi Clienti',
    breadcrumb: 'Messaggi Clienti',
    activeNav: 'messages',
    adminName: params.adminName,
    unreadCount: params.unreadCount,
    csrfToken: params.csrfToken,
    flashSuccess: params.flashSuccess,
    assets: params.assets,
    content,
  });
}
