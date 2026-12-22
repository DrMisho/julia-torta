<x-layouts.storefront
    title="Menu e Prezzi Torte Artigianali | La Torta Di Julia Milano & Crema"
    description="Scopri il menu completo e i prezzi di La Torta Di Julia: torte personalizzate, 18esimi, torte bambini, cheesecake, crostate e baklava al pistacchio."
>
    <section class="border-b border-line bg-surface py-12">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" class="text-xs text-ink-muted">
                <a href="{{ route('home') }}" class="hover:text-ink">Home</a>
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

                <!-- Functional Search & Price Filter Form -->
                <form action="{{ route('cakes.index') }}" method="GET" class="flex flex-wrap items-center gap-3">
                    @if($activeCategory)
                        <input type="hidden" name="category" value="{{ $activeCategory }}">
                    @endif
                    <label for="menu-search" class="sr-only">Cerca una torta o dolce</label>
                    <input
                        id="menu-search"
                        type="search"
                        name="search"
                        value="{{ $searchTerm }}"
                        placeholder="Cerca torta, pistacchio, frutta..."
                        class="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink sm:w-64 focus:border-brand focus:bg-surface focus:outline-none"
                    >
                    <label for="menu-price" class="sr-only">Fascia di prezzo</label>
                    <select id="menu-price" name="price" class="rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                        <option value="">Tutti i prezzi</option>
                        <option value="under_35" @selected($activePrice === 'under_35')>Fino a €35</option>
                        <option value="35_60" @selected($activePrice === '35_60')>€35 – €60</option>
                        <option value="over_60" @selected($activePrice === 'over_60')>Oltre €60</option>
                    </select>
                    <button type="submit" class="rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0">
                        Filtra
                    </button>
                    @if($searchTerm || $activeCategory || $activePrice)
                        <a href="{{ route('cakes.index') }}" class="text-sm font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline whitespace-nowrap shrink-0">
                            Ripristina
                        </a>
                    @endif
                </form>
            </div>

            <!-- Interactive Category Tabs -->
            <div class="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-surface-subtle p-1.5">
                <a
                    href="{{ route('cakes.index', array_filter(['search' => $searchTerm, 'price' => $activePrice])) }}"
                    class="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 {{ !$activeCategory ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink' }}"
                >
                    Tutte le Categorie
                </a>
                @foreach($categories as $category)
                    @php
                        $isActive = $activeCategory === $category->slug || (string) $activeCategory === (string) $category->id;
                    @endphp
                    <a
                        href="{{ route('cakes.index', array_filter(['category' => $category->slug, 'search' => $searchTerm, 'price' => $activePrice])) }}"
                        class="rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 {{ $isActive ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink' }}"
                    >
                        {{ $category->name }} ({{ $category->cakes_count }})
                    </a>
                @endforeach
            </div>
        </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        @if($cakes->count() > 0)
            <p class="mb-6 text-sm text-ink-muted tabular-nums">
                Mostrati {{ $cakes->count() }} di {{ $cakes->total() }} prodotti
            </p>
            <div class="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                @foreach($cakes as $cake)
                    <x-cake-card :cake="$cake" />
                @endforeach
            </div>
            <div class="mt-12">
                {{ $cakes->links() }}
            </div>
        @else
            <div class="rounded-2xl border border-line bg-surface px-6 py-16 text-center">
                <h2 class="font-display text-2xl font-bold text-ink">Nessun dolce trovato</h2>
                <p class="mt-2 text-sm text-ink-muted">Prova a rimuovere i filtri o esplora tutte le categorie disponibili.</p>
                <a href="{{ route('cakes.index') }}" class="mt-6 inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">
                    Mostra tutto il catalogo
                </a>
            </div>
        @endif
    </section>
</x-layouts.storefront>
