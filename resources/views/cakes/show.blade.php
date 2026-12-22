<x-layouts.storefront
    :title="$cake->meta_title ?: ($cake->cake_name . ' | La Torta Di Julia')"
    :description="$cake->meta_description ?: Str::limit($cake->description, 155)"
    :image="$cake->image_url"
    type="product"
    :cake="$cake"
>
    <section class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" class="text-xs text-ink-muted">
            <a href="{{ route('home') }}" class="hover:text-ink">Home</a>
            <span aria-hidden="true" class="mx-2">/</span>
            <a href="{{ route('cakes.index') }}" class="hover:text-ink">Collezioni</a>
            @if($cake->category)
                <span aria-hidden="true" class="mx-2">/</span>
                <a href="{{ route('cakes.index', ['category' => $cake->category->slug]) }}" class="hover:text-ink">{{ $cake->category->name }}</a>
            @endif
            <span aria-hidden="true" class="mx-2">/</span>
            <span class="text-ink">{{ $cake->cake_name }}</span>
        </nav>

        <!-- Contiguous Product Detail Module -->
        <div class="mt-8 grid items-start gap-10 lg:grid-cols-12">
            <div class="lg:col-span-6 lg:sticky lg:top-24">
                <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
                    <img
                        src="{{ $cake->image_url }}"
                        alt="{{ $cake->cake_name }}"
                        referrerpolicy="no-referrer"
                        class="max-h-[560px] w-full object-contain bg-surface-subtle"
                    >
                </div>
            </div>

            <div class="lg:col-span-6">
                <div class="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                    <div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                        <span>{{ $cake->category?->name ?? 'Pasticceria Artigianale' }}</span>
                        <span aria-hidden="true">·</span>
                        <span>{{ $cake->is_available ? 'Disponibile su ordinazione' : 'Temporaneamente non disponibile' }}</span>
                    </div>

                    <h1 class="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                        {{ $cake->cake_name }}
                    </h1>

                    <div class="mt-5 flex items-baseline gap-2 border-y border-line py-4">
                        <span class="text-3xl font-bold text-ink tabular-nums">{{ $cake->formatted_price }}</span>
                        <span class="text-sm text-ink-muted">{{ $cake->unit }}</span>
                    </div>

                    <p class="mt-5 text-base leading-relaxed text-ink-muted">
                        {{ $cake->description }}
                    </p>

                    <dl class="mt-6 grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-2">
                        @if($cake->servings)
                            <div>
                                <dt class="font-semibold text-ink">Porzioni / Formato</dt>
                                <dd class="mt-1 text-ink-muted">{{ $cake->servings }}</dd>
                            </div>
                        @endif
                        @if($cake->allergens)
                            <div>
                                <dt class="font-semibold text-ink">Allergeni</dt>
                                <dd class="mt-1 text-ink-muted">{{ $cake->allergens }}</dd>
                            </div>
                        @endif
                        <div class="sm:col-span-2">
                            <dt class="font-semibold text-ink">Ritiro in Pasticceria</dt>
                            <dd class="mt-1 space-y-0.5 text-ink-muted">
                                <p>Milano — Via Padova, 95, 20127 Milano MI</p>
                                <p>Crema — Viale Alcide De Gasperi, 7, 26013 Crema CR</p>
                            </dd>
                        </div>
                    </dl>

                    <div class="mt-8 flex flex-wrap gap-3">
                        <a
                            href="{{ route('home', ['prodotto' => 'Ordine: ' . $cake->cake_name]) }}#contatti"
                            class="flex-1 inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap"
                        >
                            Richiedi Questa Creazione
                        </a>
                        <a
                            href="tel:{{ config('store.phone_href') }}"
                            class="inline-flex items-center justify-center rounded-lg border border-line bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle whitespace-nowrap"
                        >
                            Chiama {{ config('store.phone') }}
                        </a>
                    </div>

                    @auth
                        @if(auth()->user()->is_admin)
                            <div class="mt-6 flex items-center gap-3 border-t border-line pt-5 text-xs">
                                <span class="text-ink-muted">Gestione rapida:</span>
                                <a href="{{ route('admin.cakes.edit', $cake->slug) }}" class="font-semibold text-brand hover:underline">Modifica nel Pannello Admin</a>
                            </div>
                        @endif
                    @endauth
                </div>
            </div>
        </div>

        @if($relatedCakes->isNotEmpty())
            <div class="mt-20 border-t border-line pt-14">
                <h2 class="font-display text-3xl font-bold text-ink">Altre creazioni in questa categoria</h2>
                <div class="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    @foreach($relatedCakes as $related)
                        <x-cake-card :cake="$related" />
                    @endforeach
                </div>
            </div>
        @endif
    </section>
</x-layouts.storefront>
