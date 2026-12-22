<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>Accesso Amministrazione – La Torta Di Julia</title>
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12 text-slate-900 antialiased">
    <div class="w-full max-w-md">
        <div class="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div class="flex items-center gap-3">
                <img src="{{ asset('favicon.svg') }}" alt="" width="38" height="38" class="h-9.5 w-9.5 rounded-lg" aria-hidden="true">
                <div>
                    <h1 class="font-display text-2xl font-bold leading-none text-slate-900">La Torta Di Julia</h1>
                    <p class="mt-1 text-xs text-slate-500">Accesso Pannello di Controllo</p>
                </div>
            </div>

            @if($errors->any())
                <div role="alert" class="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {{ $errors->first() }}
                </div>
            @endif

            <form method="POST" action="{{ route('admin.login.submit') }}" class="mt-6 space-y-5">
                @csrf
                <div>
                    <label for="admin-email" class="block text-sm font-medium text-slate-700">Indirizzo Email</label>
                    <input
                        id="admin-email"
                        name="email"
                        type="email"
                        required
                        autocomplete="email"
                        value="{{ old('email') }}"
                        placeholder="admin@latortadijulia.it"
                        class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand focus:outline-none"
                    >
                </div>

                <div>
                    <label for="admin-password" class="block text-sm font-medium text-slate-700">Password</label>
                    <input
                        id="admin-password"
                        name="password"
                        type="password"
                        required
                        autocomplete="current-password"
                        placeholder="Inserisci la tua password"
                        class="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand focus:outline-none"
                    >
                </div>

                <label class="flex items-center gap-2 text-sm text-slate-600">
                    <input type="checkbox" name="remember" value="1" class="h-4 w-4 rounded border-slate-300 text-brand">
                    <span>Mantieni sessione attiva</span>
                </label>

                <button type="submit" class="w-full rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">
                    Accedi alla Console
                </button>
            </form>

            <div class="mt-6 border-t border-slate-200 pt-5 text-center">
                <a href="{{ route('home') }}" class="text-xs font-medium text-slate-500 hover:text-slate-900">
                    &larr; Torna al sito pubblico
                </a>
            </div>
        </div>
    </div>
</body>
</html>
