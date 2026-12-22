<x-layouts.admin title="Categorie" breadcrumb="Categorie">
    <div class="grid gap-8 lg:grid-cols-12">
        <!-- Create Category Form -->
        <section class="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 h-fit">
            <h1 class="text-base font-bold text-slate-900">Nuova Categoria</h1>
            <p class="mt-1 text-xs text-slate-500">Organizza le torte e i dolci del menu in sezioni chiare.</p>

            <form action="{{ route('admin.categories.store') }}" method="POST" enctype="multipart/form-data" class="mt-5 space-y-4">
                @csrf
                <div>
                    <label for="cat-name" class="block text-sm font-medium text-slate-700">Nome Categoria *</label>
                    <input id="cat-name" name="name" type="text" required value="{{ old('name') }}" placeholder="Es. Torte Matrimoniali" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">
                    @error('name')<p class="mt-1 text-xs text-red-700">{{ $message }}</p>@enderror
                </div>
                <div>
                    <label for="cat-desc" class="block text-sm font-medium text-slate-700">Descrizione</label>
                    <textarea id="cat-desc" name="description" rows="3" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">{{ old('description') }}</textarea>
                </div>
                <div>
                    <label for="cat-order" class="block text-sm font-medium text-slate-700">Ordine di visualizzazione</label>
                    <input id="cat-order" name="sort_order" type="number" min="0" value="{{ old('sort_order', 0) }}" class="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 font-mono text-sm tabular-nums focus:border-brand focus:outline-none">
                </div>
                <div>
                    <label for="cat-image" class="block text-sm font-medium text-slate-700">Immagine Copertina</label>
                    <input id="cat-image" name="image" type="file" accept="image/jpeg,image/png,image/webp" class="mt-1.5 block w-full text-xs text-slate-600">
                </div>
                <button type="submit" class="w-full rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover">
                    Crea Categoria
                </button>
            </form>
        </section>

        <!-- Existing Categories Table -->
        <section class="rounded-xl border border-slate-200 bg-white lg:col-span-8">
            <div class="border-b border-slate-200 px-6 py-4">
                <h2 class="text-base font-bold text-slate-900">Categorie Esistenti ({{ $categories->count() }})</h2>
            </div>
            <div class="divide-y divide-slate-100">
                @forelse($categories as $category)
                    <div class="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                        <div class="flex items-center gap-4 min-w-0">
                            <img src="{{ $category->image_url }}" alt="" class="h-14 w-16 rounded-lg object-cover bg-slate-100 shrink-0">
                            <div class="min-w-0">
                                <p class="font-semibold text-slate-900">{{ $category->name }}</p>
                                <p class="mt-0.5 text-xs text-slate-500 line-clamp-1">{{ $category->description ?: 'Nessuna descrizione' }}</p>
                                <p class="mt-1 font-mono text-xs text-slate-500 tabular-nums">{{ $category->cakes_count }} prodotti · Ordine {{ $category->sort_order }}</p>
                            </div>
                        </div>

                        <div class="flex items-center gap-2 shrink-0">
                            <a href="{{ route('admin.cakes.index', ['category' => $category->slug]) }}" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap">Vedi Prodotti</a>
                            <form action="{{ route('admin.categories.destroy', $category->slug) }}" method="POST" data-confirm-delete>
                                @csrf
                                @method('DELETE')
                                <button type="submit" aria-label="Elimina categoria {{ $category->name }}" class="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap">
                                    Elimina
                                </button>
                            </form>
                        </div>
                    </div>
                @empty
                    <p class="p-8 text-center text-sm text-slate-500">Nessuna categoria configurata.</p>
                @endforelse
            </div>
        </section>
    </div>
</x-layouts.admin>
