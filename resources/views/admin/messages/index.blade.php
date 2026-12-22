<x-layouts.admin title="Messaggi Clienti" breadcrumb="Messaggi Clienti">
    <div class="flex items-center justify-between gap-4">
        <div>
            <h1 class="text-xl font-bold text-slate-900">Richieste &amp; Preventivi Clienti</h1>
            <p class="mt-0.5 text-sm text-slate-500 tabular-nums">{{ $unreadCount }} messaggi non letti</p>
        </div>
    </div>

    <div class="mt-6 space-y-4">
        @forelse($messages as $msg)
            <article class="rounded-xl border {{ $msg->is_read ? 'border-slate-200 bg-white' : 'border-brand/30 bg-white shadow-xs' }} p-5">
                <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                        <div class="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span class="font-semibold text-slate-900">{{ $msg->name }}</span>
                            <span aria-hidden="true">·</span>
                            <span>Sede {{ ucfirst($msg->branch) }}</span>
                            <span aria-hidden="true">·</span>
                            <span class="{{ $msg->is_read ? 'text-slate-500' : 'font-semibold text-brand' }}">
                                {{ $msg->is_read ? 'Letto' : 'Nuova richiesta' }}
                            </span>
                            <span aria-hidden="true">·</span>
                            <time class="tabular-nums">{{ $msg->created_at?->format('d/m/Y H:i') }}</time>
                        </div>
                        <h2 class="mt-2 text-base font-semibold text-slate-900">{{ $msg->subject }}</h2>
                        <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ $msg->message }}</p>
                        <div class="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                            <a href="mailto:{{ $msg->email }}" class="hover:text-brand">{{ $msg->email }}</a>
                            <a href="tel:{{ $msg->phone }}" class="hover:text-brand">{{ $msg->phone }}</a>
                        </div>
                    </div>

                    <div class="flex items-center gap-2 shrink-0">
                        <form action="{{ route('admin.messages.toggle-read', $msg) }}" method="POST">
                            @csrf
                            @method('PATCH')
                            <button type="submit" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap">
                                {{ $msg->is_read ? 'Segna non letto' : 'Segna come letto' }}
                            </button>
                        </form>
                        <form action="{{ route('admin.messages.destroy', $msg) }}" method="POST" data-confirm-delete>
                            @csrf
                            @method('DELETE')
                            <button type="submit" aria-label="Elimina messaggio di {{ $msg->name }}" class="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 whitespace-nowrap">
                                Elimina
                            </button>
                        </form>
                    </div>
                </div>
            </article>
        @empty
            <div class="rounded-xl border border-slate-200 bg-white p-12 text-center">
                <p class="text-sm text-slate-500">Nessun messaggio ricevuto al momento.</p>
            </div>
        @endforelse
    </div>

    <div class="mt-6">
        {{ $messages->links() }}
    </div>
</x-layouts.admin>
