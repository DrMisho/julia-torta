@props([
    'title' => 'Pannello Admin',
    'breadcrumb' => 'Panoramica',
])
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>{{ $title }} – Admin | La Torta Di Julia</title>
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
    <div class="flex min-h-screen">
        <!-- Mobile Sidebar Backdrop -->
        <div data-admin-backdrop class="fixed inset-0 z-30 hidden bg-slate-900/50 lg:hidden"></div>

        <!-- Dedicated Admin Sidebar (256px) -->
        <aside data-admin-sidebar class="fixed inset-y-0 left-0 z-40 flex w-64 -translate-x-full flex-col bg-slate-900 text-slate-200 transition-transform duration-200 lg:static lg:translate-x-0">
            <div class="flex h-16 items-center gap-3 border-b border-slate-800 px-5">
                <img src="{{ asset('favicon.svg') }}" alt="" width="30" height="30" class="h-7.5 w-7.5 rounded-lg" aria-hidden="true">
                <div class="min-w-0">
                    <p class="truncate text-sm font-bold text-white">La Torta Di Julia</p>
                    <p class="truncate text-xs text-slate-400">Console Gestionale</p>
                </div>
            </div>

            <nav aria-label="Menu Amministrazione" class="flex-1 space-y-1 px-3 py-5 text-sm font-medium">
                <a href="{{ route('admin.dashboard') }}" class="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors {{ request()->routeIs('admin.dashboard') ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/60 hover:text-white' }}">
                    <span>Panoramica</span>
                </a>
                <a href="{{ route('admin.cakes.index') }}" class="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors {{ request()->routeIs('admin.cakes.*') ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/60 hover:text-white' }}">
                    <span>Prodotti &amp; Torte</span>
                </a>
                <a href="{{ route('admin.categories.index') }}" class="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors {{ request()->routeIs('admin.categories.*') ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/60 hover:text-white' }}">
                    <span>Categorie</span>
                </a>
                <a href="{{ route('admin.messages.index') }}" class="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors {{ request()->routeIs('admin.messages.*') ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/60 hover:text-white' }}">
                    <span>Messaggi Clienti</span>
                </a>
            </nav>

            <div class="border-t border-slate-800 p-4 space-y-2 text-xs">
                <a href="{{ route('home') }}" target="_blank" rel="noopener noreferrer" class="flex w-full items-center justify-center rounded-lg border border-slate-700 px-3 py-2 font-medium text-slate-200 transition-colors hover:bg-slate-800">
                    Apri Sito Pubblico
                </a>
                <form action="{{ route('admin.logout') }}" method="POST">
                    @csrf
                    <button type="submit" class="w-full rounded-lg px-3 py-2 text-center font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white">
                        Disconnetti ({{ auth()->user()?->name ?? 'Admin' }})
                    </button>
                </form>
            </div>
        </aside>

        <!-- Main Admin Content Viewport -->
        <div class="flex min-w-0 flex-1 flex-col">
            <header class="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
                <div class="flex items-center gap-3 min-w-0">
                    <button
                        type="button"
                        data-admin-sidebar-toggle
                        aria-expanded="false"
                        aria-label="Apri menu laterale"
                        class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
                    >
                        <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
                        </svg>
                    </button>
                    <p class="truncate text-sm text-slate-500">
                        <span>Admin</span>
                        <span aria-hidden="true" class="mx-2">/</span>
                        <span class="font-semibold text-slate-900">{{ $breadcrumb }}</span>
                    </p>
                </div>

                <div class="flex items-center gap-3 shrink-0">
                    <a href="{{ route('admin.cakes.create') }}" class="inline-flex items-center justify-center rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover whitespace-nowrap shrink-0">
                        + Nuova Torta
                    </a>
                </div>
            </header>

            <main class="flex-1 p-4 sm:p-6 lg:p-8">
                @if(session('success'))
                    <div role="status" class="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
                        {{ session('success') }}
                    </div>
                @endif
                @if(session('error'))
                    <div role="alert" class="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
                        {{ session('error') }}
                    </div>
                @endif

                {{ $slot }}
            </main>
        </div>
    </div>
</body>
</html>
