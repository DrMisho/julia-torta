<x-layouts.storefront
    title="La Torta Di Julia – Torte Artigianali a Milano e Crema"
    description="Pasticceria artigianale a Milano (Via Padova 95) e Crema (Viale De Gasperi 7). Torte personalizzate per compleanni, 18esimi, cerimonie, crostate fresche e baklava al pistacchio."
>
    <!-- 1. Editorial Split Hero -->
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
                        <a href="{{ route('cakes.index') }}" class="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0">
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
                            <img
                                src="{{ asset('assets/aistudio/photo_2025-01-22_19-12-08_c609388c.jpg') }}"
                                alt="Torta Reale 18 Anni a tre piani con corona – La Torta Di Julia"
                                referrerpolicy="no-referrer"
                                class="h-full min-h-[340px] w-full object-cover lg:h-full"
                            >
                        </div>
                        <div class="col-span-5 grid grid-rows-2 gap-4">
                            <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
                                <img
                                    src="{{ asset('assets/aistudio/photo_2024-10-26_23-07-07_0a21b0c0.jpg') }}"
                                    alt="Cheesecake ai frutti di bosco freschi"
                                    referrerpolicy="no-referrer"
                                    class="h-full min-h-[160px] w-full object-cover"
                                >
                            </div>
                            <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
                                <img
                                    src="{{ asset('assets/aistudio/IMG-20250121-WA0006_ea0dc643.jpg') }}"
                                    alt="Vassoio Gran Selezione Baklava e Pistacchio"
                                    referrerpolicy="no-referrer"
                                    class="h-full min-h-[160px] w-full object-cover"
                                >
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Full-width 4-column craft & locations strip -->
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

    <!-- 2. Categories & Featured Products -->
    <section id="collezioni" class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                <p class="text-sm font-medium text-brand">Le Nostre Specialità</p>
                <h2 class="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Esplora per Categoria</h2>
            </div>
            <a href="{{ route('cakes.index') }}" class="text-sm font-semibold text-brand underline-offset-4 hover:underline whitespace-nowrap shrink-0">
                Vedi tutto il menu ({{ $cakes->total() }} creazioni)
            </a>
        </div>

        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            @foreach($categories as $category)
                <a href="{{ route('cakes.index', ['category' => $category->slug]) }}" class="group overflow-hidden rounded-xl border border-line bg-surface transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                    <div class="aspect-[4/3] overflow-hidden bg-surface-subtle">
                        <img
                            src="{{ $category->image_url }}"
                            alt="{{ $category->name }}"
                            loading="lazy"
                            referrerpolicy="no-referrer"
                            class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        >
                    </div>
                    <div class="p-4">
                        <h3 class="font-display text-lg font-bold leading-snug text-ink group-hover:text-brand">{{ $category->name }}</h3>
                        <p class="mt-1 text-xs text-ink-muted tabular-nums">{{ $category->cakes_count }} prodotti</p>
                    </div>
                </a>
            @endforeach
        </div>

        <!-- Featured Creations Grid -->
        <div class="mt-16 flex flex-col justify-between gap-4 border-t border-line pt-14 sm:flex-row sm:items-end">
            <div>
                <p class="text-sm font-medium text-brand">Selezione della Pasticceria</p>
                <h2 class="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">Le Creazioni più Richieste</h2>
            </div>
            <div class="flex flex-wrap items-center gap-1 rounded-lg bg-surface-subtle p-1">
                <a href="{{ route('cakes.index') }}" class="rounded-md bg-surface px-3 py-1.5 text-xs font-semibold text-ink shadow-xs whitespace-nowrap shrink-0">Tutte</a>
                @foreach($categories as $category)
                    <a href="{{ route('cakes.index', ['category' => $category->slug]) }}" class="rounded-md px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-ink whitespace-nowrap shrink-0">{{ str_replace(['Torte per ', 'Torte di ', 'Torte alla '], '', $category->name) }}</a>
                @endforeach
            </div>
        </div>

        <div class="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            @foreach($featuredCakes as $cake)
                <x-cake-card :cake="$cake" />
            @endforeach
        </div>

        <div class="mt-12 text-center">
            <a href="{{ route('cakes.index') }}" class="inline-flex items-center justify-center rounded-lg border border-ink bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white">
                Apri il Catalogo Completo &amp; Listino Prezzi
            </a>
        </div>
    </section>

    <!-- 3. Story & Two Branches (Milano & Crema) -->
    <section id="chi-siamo" class="border-y border-line bg-surface py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div class="grid items-center gap-12 lg:grid-cols-12">
                <div class="lg:col-span-6">
                    <div class="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
                        <img
                            src="{{ asset('assets/aistudio/photo_2024-10-26_23-07-02_225cb693.jpg') }}"
                            alt="La nostra pasticceria artigianale La Torta Di Julia"
                            loading="lazy"
                            referrerpolicy="no-referrer"
                            class="aspect-[4/3] w-full object-cover"
                        >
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
                        @foreach($branches as $branch)
                            <div class="rounded-xl border border-line bg-canvas p-5">
                                <p class="text-xs font-semibold text-brand">{{ $branch['label'] }}</p>
                                <p class="mt-1.5 text-sm font-semibold text-ink">{{ $branch['street'] }}</p>
                                <p class="text-sm text-ink-muted">{{ $branch['postal_code'] }} {{ $branch['city'] }} {{ $branch['region'] }}, {{ $branch['country'] }}</p>
                                <p class="mt-2 text-xs text-ink-muted">{{ $branch['hours'] }}</p>
                                <a href="{{ $branch['maps_url'] }}" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-xs font-semibold text-brand underline-offset-4 hover:underline">
                                    Apri su Google Maps
                                </a>
                            </div>
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. Custom Order & Contact Section -->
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
                        <dd class="mt-1 text-ink-muted"><a href="tel:{{ config('store.phone_href') }}" class="hover:text-brand">{{ config('store.phone') }}</a></dd>
                    </div>
                    <div>
                        <dt class="font-semibold text-ink">Email</dt>
                        <dd class="mt-1 text-ink-muted"><a href="mailto:{{ config('store.email') }}" class="hover:text-brand">{{ config('store.email') }}</a></dd>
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
                    @if(session('success'))
                        <div role="status" class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm font-medium text-emerald-900">
                            {{ session('success') }}
                        </div>
                    @endif

                    <form action="{{ route('contact.store') }}" method="POST" class="space-y-5">
                        @csrf
                        <div class="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label for="contact-name" class="block text-sm font-medium text-ink">Nome e Cognome</label>
                                <input id="contact-name" name="name" type="text" required value="{{ old('name') }}" placeholder="Es. Chiara Rossi" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                                @error('name')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                            </div>
                            <div>
                                <label for="contact-email" class="block text-sm font-medium text-ink">Email</label>
                                <input id="contact-email" name="email" type="email" required value="{{ old('email') }}" placeholder="nome@esempio.it" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                                @error('email')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                            </div>
                        </div>

                        <div class="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label for="contact-phone" class="block text-sm font-medium text-ink">Telefono</label>
                                <input id="contact-phone" name="phone" type="tel" required value="{{ old('phone') }}" placeholder="+39 380 000 0000" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                                @error('phone')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                            </div>
                            <div>
                                <label for="contact-branch" class="block text-sm font-medium text-ink">Sede di Ritiro Preferita</label>
                                <select id="contact-branch" name="branch" required class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                                    <option value="milano" @selected(old('branch') === 'milano')>Milano – Via Padova, 95</option>
                                    <option value="crema" @selected(old('branch') === 'crema')>Crema – Viale Alcide De Gasperi, 7</option>
                                </select>
                                @error('branch')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                            </div>
                        </div>

                        <div>
                            <label for="contact-subject" class="block text-sm font-medium text-ink">Occasione o Prodotto</label>
                            <input id="contact-subject" name="subject" type="text" required value="{{ old('subject', request('prodotto')) }}" placeholder="Es. Torta di compleanno per 25 persone" class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">
                            @error('subject')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                        </div>

                        <div>
                            <label for="contact-message" class="block text-sm font-medium text-ink">Dettagli della Richiesta</label>
                            <textarea id="contact-message" name="message" rows="4" required placeholder="Indica data dell'evento, numero di porzioni, gusti desiderati o personalizzazioni..." class="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none">{{ old('message') }}</textarea>
                            @error('message')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                        </div>

                        <button type="submit" class="w-full rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                            Invia Richiesta alla Pasticceria
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
</x-layouts.storefront>
