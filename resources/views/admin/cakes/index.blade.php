<x-layouts.admin title="Prodotti & Torte" breadcrumb="Prodotti & Torte">
    <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
            <h1 class="text-xl font-bold text-slate-900">Gestione Prodotti &amp; Torte</h1>
            <p class="mt-0.5 text-sm text-slate-500">Modifica prezzi, fotografie, descrizioni e metadati SEO del catalogo.</p>
        </div>
        <a href="{{ route('admin.cakes.create') }}" class="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover whitespace-nowrap shrink-0">
            + Aggiungi Prodotto
        </a>
    </div>

    <!-- Filter Bar -->
    <form method="GET" action="{{ route('admin.cakes.index') }}" class="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <label for="admin-cake-search" class="sr-only">Cerca prodotto</label>
        <input
            id="admin-cake-search"
            type="search"
            name="search"
            value="{{ request('search') }}"
            placeholder="Cerca per nome o descrizione..."
            class="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm sm:w-72 focus:border-brand focus:outline-none"
        >
        <label for="admin-cake-cat" class="sr-only">Filtra per categoria</label>
        <select id="admin-cake-cat" name="category" class="rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-brand focus:outline-none">
            <option value="">Tutte le categorie</option>
            @foreach($categories as $category)
                <option value="{{ $category->slug }}" @selected(request('category') === $category->slug)>{{ $category->name }}</option>
            @endforeach
        </select>
        <button type="submit" class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0">Filtra</button>
        @if(request()->hasAny(['search', 'category']))
            <a href="{{ route('admin.cakes.index') }}" class="text-sm font-medium text-slate-500 hover:text-slate-900">Ripristina</a>
        @endif
    </form>

    <!-- Data Grid -->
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
                <tbody class="divide-y divide-slate-100">
                    @forelse($cakes as $cake)
                        <tr class="hover:bg-slate-50/70">
                            <td class="px-5 py-3.5">
                                <div class="flex items-center gap-3.5">
                                    <img src="{{ $cake->image_url }}" alt="" class="h-12 w-12 rounded-lg object-cover bg-slate-100 shrink-0">
                                    <div class="min-w-0">
                                        <a href="{{ route('cakes.show', $cake->slug) }}" target="_blank" class="block font-semibold text-slate-900 hover:text-brand truncate max-w-xs">{{ $cake->cake_name }}</a>
                                        <p class="mt-0.5 text-xs text-slate-500 truncate max-w-xs">{{ $cake->servings ?: $cake->slug }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="px-4 py-3.5 text-xs text-slate-700">{{ $cake->category?->name ?? '—' }}</td>
                            <td class="px-4 py-3.5 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums">
                                {{ $cake->formatted_price }}
                                <span class="block font-sans text-xs font-normal text-slate-500">{{ $cake->unit }}</span>
                            </td>
                            <td class="px-4 py-3.5 text-xs">
                                <span class="font-medium {{ $cake->is_available ? 'text-emerald-700' : 'text-red-700' }}">
                                    {{ $cake->is_available ? 'Disponibile' : 'Nascosto' }}
                                </span>
                                @if($cake->is_featured)
                                    <span class="text-slate-400"> · </span>
                                    <span class="font-medium text-amber-700">In Evidenza</span>
                                @endif
                            </td>
                            <td class="px-5 py-3.5 text-right">
                                <div class="inline-flex items-center gap-2">
                                    <a href="{{ route('admin.cakes.edit', $cake->slug) }}" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap">Modifica</a>
                                    <form action="{{ route('admin.cakes.destroy', $cake->slug) }}" method="POST" data-confirm-delete>
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" aria-label="Elimina {{ $cake->cake_name }}" class="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 whitespace-nowrap">
                                            Elimina
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="5" class="px-5 py-12 text-center text-sm text-slate-500">
                                Nessun prodotto trovato. <a href="{{ route('admin.cakes.create') }}" class="font-semibold text-brand hover:underline">Aggiungi il primo prodotto</a>.
                            </td>
                        </tr>
                    @endforelse
                </tbody>
            </table>
        </div>
    </div>

    <div class="mt-6">
        {{ $cakes->links() }}
    </div>
</x-layouts.admin>
