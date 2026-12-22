<x-layouts.admin title="Panoramica" breadcrumb="Panoramica">
    <!-- KPI Grid (Single Elevation, Tabular Numerals) -->
    <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div class="rounded-xl border border-slate-200 bg-white p-5">
            <p class="text-xs font-medium text-slate-500">Prodotti in Catalogo</p>
            <p class="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">{{ $stats['total_cakes'] }}</p>
            <p class="mt-1 text-xs text-slate-500 tabular-nums">{{ $stats['available_cakes'] }} disponibili online</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-white p-5">
            <p class="text-xs font-medium text-slate-500">Categorie Attive</p>
            <p class="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">{{ $stats['total_categories'] }}</p>
            <p class="mt-1 text-xs text-slate-500">Organizzazione menu</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-white p-5">
            <p class="text-xs font-medium text-slate-500">In Evidenza in Home</p>
            <p class="mt-2 font-mono text-3xl font-semibold text-slate-900 tabular-nums">{{ $stats['featured_cakes'] }}</p>
            <p class="mt-1 text-xs text-slate-500">Vetrina principale</p>
        </div>
        <div class="rounded-xl border border-slate-200 bg-white p-5">
            <p class="text-xs font-medium text-slate-500">Richieste Non Lette</p>
            <p class="mt-2 font-mono text-3xl font-semibold text-brand tabular-nums">{{ $stats['unread_messages'] }}</p>
            <p class="mt-1 text-xs text-slate-500 tabular-nums">{{ $stats['total_messages'] }} messaggi totali</p>
        </div>
    </div>

    <div class="mt-8 grid gap-6 lg:grid-cols-12">
        <!-- Recent Products Table -->
        <section class="rounded-xl border border-slate-200 bg-white lg:col-span-7">
            <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <h2 class="text-sm font-semibold text-slate-900">Prodotti Recenti</h2>
                <a href="{{ route('admin.cakes.index') }}" class="text-xs font-semibold text-brand hover:underline">Gestisci tutti</a>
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
                    <tbody class="divide-y divide-slate-100">
                        @forelse($recentCakes as $cake)
                            <tr class="hover:bg-slate-50/70">
                                <td class="px-5 py-3">
                                    <div class="flex items-center gap-3">
                                        <img src="{{ $cake->image_url }}" alt="" class="h-10 w-10 rounded-lg object-cover bg-slate-100 shrink-0">
                                        <span class="font-medium text-slate-900 truncate max-w-[200px]">{{ $cake->cake_name }}</span>
                                    </div>
                                </td>
                                <td class="px-4 py-3 text-xs text-slate-600">{{ $cake->category?->name ?? '—' }}</td>
                                <td class="px-4 py-3 text-right font-mono text-xs font-medium text-slate-900 tabular-nums">{{ $cake->formatted_price }}</td>
                                <td class="px-5 py-3 text-right">
                                    <a href="{{ route('admin.cakes.edit', $cake->slug) }}" class="text-xs font-semibold text-brand hover:underline">Modifica</a>
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="4" class="px-5 py-8 text-center text-sm text-slate-500">Nessun prodotto presente.</td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>

        <!-- Categories Breakdown & Latest Messages -->
        <div class="space-y-6 lg:col-span-5">
            <section class="rounded-xl border border-slate-200 bg-white">
                <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <h2 class="text-sm font-semibold text-slate-900">Distribuzione Categorie</h2>
                    <a href="{{ route('admin.categories.index') }}" class="text-xs font-semibold text-brand hover:underline">Gestisci</a>
                </div>
                <ul class="divide-y divide-slate-100 px-5">
                    @foreach($categories as $category)
                        <li class="flex items-center justify-between py-3 text-sm">
                            <span class="text-slate-700">{{ $category->name }}</span>
                            <span class="font-mono text-xs font-semibold text-slate-900 tabular-nums">{{ $category->cakes_count }}</span>
                        </li>
                    @endforeach
                </ul>
            </section>

            <section class="rounded-xl border border-slate-200 bg-white">
                <div class="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <h2 class="text-sm font-semibold text-slate-900">Ultime Richieste Clienti</h2>
                    <a href="{{ route('admin.messages.index') }}" class="text-xs font-semibold text-brand hover:underline">Apri posta</a>
                </div>
                <div class="divide-y divide-slate-100">
                    @forelse($recentMessages as $msg)
                        <div class="px-5 py-3.5">
                            <div class="flex items-center justify-between gap-2 text-xs">
                                <span class="font-semibold text-slate-900">{{ $msg->name }}</span>
                                <span class="text-slate-500">{{ ucfirst($msg->branch) }} · {{ $msg->is_read ? 'Letto' : 'Nuovo' }}</span>
                            </div>
                            <p class="mt-1 truncate text-xs text-slate-600">{{ $msg->subject }}</p>
                        </div>
                    @empty
                        <p class="px-5 py-6 text-center text-sm text-slate-500">Nessun messaggio ricevuto.</p>
                    @endforelse
                </div>
            </section>
        </div>
    </div>
</x-layouts.admin>
