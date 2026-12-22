@props([
    'title' => 'La Torta Di Julia – Torte Artigianali a Milano e Crema',
    'description' => 'Pasticceria artigianale a Milano (Via Padova 95) e Crema (Viale De Gasperi 7). Torte personalizzate, torte 18 anni, crostate fresche e dolci orientali al pistacchio.',
    'image' => null,
    'type' => 'website',
    'cake' => null,
])
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <x-seo-meta
        :title="$title"
        :description="$description"
        :image="$image"
        :type="$type"
        :cake="$cake"
    />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-canvas text-ink antialiased selection:bg-brand/15 selection:text-brand">
    <!-- Top Bar Contract: 3 clean zones (Brand Wordmark, 4-5 Single-Line Nav Links, 1 Primary CTA) -->
    <header class="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
        <div class="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            <a href="{{ route('home') }}" class="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                <img src="{{ asset('favicon.svg') }}" alt="" width="34" height="34" class="h-8.5 w-8.5 rounded-lg" aria-hidden="true">
                <span class="font-display text-2xl font-bold tracking-tight text-ink">La Torta Di Julia</span>
            </a>

            <nav aria-label="Navigazione principale" class="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted">
                <a href="{{ route('home') }}" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink {{ request()->routeIs('home') ? 'text-ink underline underline-offset-8 decoration-brand decoration-2' : '' }}">Home</a>
                <a href="{{ route('cakes.index') }}" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink {{ request()->routeIs('cakes.*') ? 'text-ink underline underline-offset-8 decoration-brand decoration-2' : '' }}">Collezioni</a>
                <a href="{{ route('home') }}#chi-siamo" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink">Chi Siamo</a>
                <a href="{{ route('home') }}#sedi" class="whitespace-nowrap shrink-0 transition-colors hover:text-ink">Le Sedi</a>
            </nav>

            <div class="flex items-center gap-3 shrink-0">
                <a href="{{ route('home') }}#contatti" class="hidden sm:inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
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
                <a href="{{ route('home') }}" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Home</a>
                <a href="{{ route('cakes.index') }}" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Collezioni &amp; Prezzi</a>
                <a href="{{ route('home') }}#chi-siamo" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Chi Siamo</a>
                <a href="{{ route('home') }}#sedi" class="rounded-lg px-3 py-2.5 text-ink hover:bg-surface-subtle">Le Sedi (Milano &amp; Crema)</a>
                <a href="{{ route('home') }}#contatti" class="mt-2 inline-flex items-center justify-center rounded-lg bg-brand px-4 py-3 text-center font-semibold text-white hover:bg-brand-hover">Ordina Su Misura</a>
            </nav>
        </div>
    </header>

    <main>
        {{ $slot }}
    </main>

    <!-- Editorial Storefront Footer with Both Branches -->
    <footer class="mt-24 border-t border-line bg-ink text-stone-300">
        <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                <div class="space-y-4">
                    <a href="{{ route('home') }}" class="inline-flex items-center gap-3">
                        <img src="{{ asset('favicon.svg') }}" alt="" width="34" height="34" class="h-8.5 w-8.5 rounded-lg" aria-hidden="true">
                        <span class="font-display text-2xl font-bold text-white">La Torta Di Julia</span>
                    </a>
                    <p class="text-sm leading-relaxed text-stone-400">
                        Alta pasticceria artigianale dal 2008. Torte personalizzate per cerimonie e compleanni, crostate di frutta fresca e dolci orientali al pistacchio.
                    </p>
                    <div class="flex items-center gap-4 pt-1 text-sm">
                        <a href="{{ config('store.socials.instagram') }}" target="_blank" rel="noopener noreferrer" class="text-stone-300 underline-offset-4 hover:text-white hover:underline">Instagram</a>
                        <span aria-hidden="true" class="text-stone-600">·</span>
                        <a href="{{ config('store.socials.tiktok') }}" target="_blank" rel="noopener noreferrer" class="text-stone-300 underline-offset-4 hover:text-white hover:underline">TikTok</a>
                        <span aria-hidden="true" class="text-stone-600">·</span>
                        <a href="{{ config('store.socials.facebook') }}" target="_blank" rel="noopener noreferrer" class="text-stone-300 underline-offset-4 hover:text-white hover:underline">Facebook</a>
                    </div>
                </div>

                @foreach(config('store.branches', []) as $branch)
                    <div class="space-y-3">
                        <h3 class="text-sm font-semibold tracking-wide text-white">{{ $branch['label'] }}</h3>
                        <address class="not-italic text-sm leading-relaxed text-stone-400">
                            {{ $branch['street'] }}<br>
                            {{ $branch['postal_code'] }} {{ $branch['city'] }} {{ $branch['region'] }}, {{ $branch['country'] }}
                        </address>
                        <p class="text-xs text-stone-400">{{ $branch['hours'] }}</p>
                        <a href="{{ $branch['maps_url'] }}" target="_blank" rel="noopener noreferrer" class="inline-block text-sm font-medium text-stone-200 underline underline-offset-4 hover:text-white">
                            Indicazioni su Google Maps
                        </a>
                    </div>
                @endforeach

                <div class="space-y-3">
                    <h3 class="text-sm font-semibold tracking-wide text-white">Contatti &amp; Link</h3>
                    <div class="space-y-1.5 text-sm text-stone-400">
                        <p><a href="tel:{{ config('store.phone_href') }}" class="hover:text-white">{{ config('store.phone') }}</a></p>
                        <p><a href="mailto:{{ config('store.email') }}" class="hover:text-white">{{ config('store.email') }}</a></p>
                    </div>
                    <ul class="space-y-2 pt-3 text-sm">
                        <li><a href="{{ route('cakes.index') }}" class="text-stone-400 hover:text-white">Catalogo Completo</a></li>
                        <li><a href="{{ route('sitemap') }}" class="text-stone-400 hover:text-white">Mappa del Sito (SEO)</a></li>
                        <li><a href="{{ route('admin.dashboard') }}" class="text-stone-400 hover:text-white">Area Riservata Admin</a></li>
                    </ul>
                </div>
            </div>

            <div class="mt-12 flex flex-col items-center justify-between gap-4 border-t border-stone-800 pt-8 text-xs text-stone-500 sm:flex-row">
                <p>&copy; {{ date('Y') }} La Torta Di Julia. Tutti i diritti riservati.</p>
                <p>Milano · Crema — Pasticceria Artigianale</p>
            </div>
        </div>
    </footer>
</body>
</html>
