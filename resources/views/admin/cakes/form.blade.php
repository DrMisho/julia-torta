<x-layouts.admin
    :title="$isEdit ? 'Modifica Prodotto' : 'Nuovo Prodotto'"
    :breadcrumb="$isEdit ? 'Prodotti / Modifica' : 'Prodotti / Nuovo'"
>
    <div class="max-w-4xl">
        <div class="flex items-center justify-between gap-4">
            <div>
                <h1 class="text-xl font-bold text-slate-900">{{ $isEdit ? 'Modifica: ' . $cake->cake_name : 'Aggiungi Nuovo Prodotto' }}</h1>
                <p class="mt-0.5 text-sm text-slate-500">Compila i dettagli del prodotto, carica una foto e ottimizza i testi SEO.</p>
            </div>
            <a href="{{ route('admin.cakes.index') }}" class="text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap">&larr; Elenco Prodotti</a>
        </div>

        <form
            action="{{ $isEdit ? route('admin.cakes.update', $cake->slug) : route('admin.cakes.store') }}"
            method="POST"
            enctype="multipart/form-data"
            class="mt-6 space-y-6"
        >
            @csrf
            @if($isEdit)
                @method('PUT')
            @endif

            <div class="grid gap-6 rounded-xl border border-slate-200 bg-white p-6 md:grid-cols-2">
                <div class="md:col-span-2">
                    <label for="cake_name" class="block text-sm font-medium text-slate-700">Nome del Prodotto *</label>
                    <input id="cake_name" name="cake_name" type="text" required value="{{ old('cake_name', $cake->cake_name) }}" placeholder="Es. Torta Reale 18 Anni con Corona" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
                    @error('cake_name')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                </div>

                <div>
                    <label for="category_id" class="block text-sm font-medium text-slate-700">Categoria *</label>
                    <select id="category_id" name="category_id" required class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
                        @foreach($categories as $category)
                            <option value="{{ $category->id }}" @selected((int) old('category_id', $cake->category_id) === $category->id)>{{ $category->name }}</option>
                        @endforeach
                    </select>
                    @error('category_id')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                </div>

                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label for="price" class="block text-sm font-medium text-slate-700">Prezzo (€) *</label>
                        <input id="price" name="price" type="number" step="0.50" min="1" required value="{{ old('price', $cake->price) }}" placeholder="45.00" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 font-mono text-sm tabular-nums focus:border-brand focus:outline-none">
                        @error('price')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                    </div>
                    <div>
                        <label for="unit" class="block text-sm font-medium text-slate-700">Unità *</label>
                        <input id="unit" name="unit" type="text" required value="{{ old('unit', $cake->unit ?: 'al kg') }}" placeholder="al kg" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
                        @error('unit')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                    </div>
                </div>

                <div>
                    <label for="servings" class="block text-sm font-medium text-slate-700">Porzioni / Formato</label>
                    <input id="servings" name="servings" type="text" value="{{ old('servings', $cake->servings) }}" placeholder="Es. 12 – 20 porzioni" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
                </div>

                <div>
                    <label for="allergens" class="block text-sm font-medium text-slate-700">Allergeni</label>
                    <input id="allergens" name="allergens" type="text" value="{{ old('allergens', $cake->allergens) }}" placeholder="Es. Glutine, Uova, Latte, Pistacchio" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">
                </div>

                <div class="md:col-span-2">
                    <label for="description" class="block text-sm font-medium text-slate-700">Descrizione Completa *</label>
                    <textarea id="description" name="description" rows="4" required class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none">{{ old('description', $cake->description) }}</textarea>
                    @error('description')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                </div>

                <!-- Photo Upload + Live Preview -->
                <div class="md:col-span-2">
                    <label for="thumbnail" class="block text-sm font-medium text-slate-700">Fotografia Prodotto (JPG, PNG, WebP · max 4MB)</label>
                    <div class="mt-2 flex flex-wrap items-center gap-5">
                        <img
                            id="cake-photo-preview"
                            src="{{ $cake->thumbnail ? $cake->image_url : asset('img/no-image.png') }}"
                            alt="Anteprima foto prodotto"
                            class="h-24 w-32 rounded-lg border border-slate-200 object-cover bg-slate-100"
                        >
                        <div class="flex-1 min-w-[220px]">
                            <input id="thumbnail" name="thumbnail" type="file" accept="image/jpeg,image/png,image/webp" data-preview-target="#cake-photo-preview" class="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-slate-800 hover:file:bg-slate-200">
                            @error('thumbnail')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                        </div>
                    </div>
                </div>

                <div class="flex items-center gap-6 md:col-span-2 border-t border-slate-100 pt-4">
                    <label class="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <input type="checkbox" name="is_available" value="1" @checked(old('is_available', $cake->is_available ?? true)) class="h-4 w-4 rounded border-slate-300 text-brand">
                        <span>Visibile e disponibile sul sito</span>
                    </label>
                    <label class="flex items-center gap-2 text-sm font-medium text-slate-700">
                        <input type="checkbox" name="is_featured" value="1" @checked(old('is_featured', $cake->is_featured ?? false)) class="h-4 w-4 rounded border-slate-300 text-brand">
                        <span>Mostra in evidenza in Homepage</span>
                    </label>
                </div>
            </div>

            <!-- SEO Section -->
            <div class="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                <div>
                    <h2 class="text-sm font-semibold text-slate-900">Ottimizzazione SEO (Google)</h2>
                    <p class="text-xs text-slate-500">Opzionale: personalizza il titolo e la descrizione mostrati nei risultati di ricerca.</p>
                </div>
                <div>
                    <label for="meta_title" class="block text-sm font-medium text-slate-700">Meta Title</label>
                    <input id="meta_title" name="meta_title" type="text" maxlength="120" value="{{ old('meta_title', $cake->meta_title) }}" placeholder="Es. Torta Personalizzata Milano | La Torta Di Julia" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">
                </div>
                <div>
                    <label for="meta_description" class="block text-sm font-medium text-slate-700">Meta Description</label>
                    <textarea id="meta_description" name="meta_description" rows="2" maxlength="255" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">{{ old('meta_description', $cake->meta_description) }}</textarea>
                </div>
            </div>

            <div class="flex items-center justify-end gap-3">
                <a href="{{ route('admin.cakes.index') }}" class="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Annulla</a>
                <button type="submit" class="rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">
                    {{ $isEdit ? 'Salva Modifiche' : 'Pubblica Prodotto' }}
                </button>
            </div>
        </form>
    </div>
</x-layouts.admin>
