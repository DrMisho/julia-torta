@props([
    'title' => 'La Torta Di Julia – Torte Artigianali a Milano e Crema',
    'description' => 'Pasticceria artigianale a Milano (Via Padova 95) e Crema (Viale De Gasperi 7). Torte personalizzate per compleanni, 18esimi, cerimonie, crostate fresche e baklava al pistacchio.',
    'keywords' => 'torte artigianali Milano, pasticceria Crema, torte personalizzate Milano, torta 18 anni, torta compleanno su misura, baklava pistacchio Milano, dolci orientali Crema, La Torta Di Julia, cake design Lombardia',
    'image' => null,
    'type' => 'website',
    'cake' => null,
    'canonical' => null,
])

@php
    $ogImage = $image ?: asset('assets/aistudio/photo_2025-01-22_19-12-08_c609388c.jpg');
    $canonicalUrl = $canonical ?: url()->current();
    $branches = config('store.branches', []);

    $bakerySchema = [
        '@context' => 'https://schema.org',
        '@type' => 'Bakery',
        'name' => config('store.name', 'La Torta Di Julia'),
        'url' => url('/'),
        'logo' => asset('favicon.svg'),
        'image' => $ogImage,
        'description' => $description,
        'telephone' => config('store.phone', '+39 380 691 6116'),
        'email' => config('store.email', 'Mishooo@hotmail.it'),
        'servesCuisine' => ['Pasticceria Italiana', 'Cake Design', 'Dolci Orientali'],
        'priceRange' => '€€',
        'sameAs' => array_values(config('store.socials', [])),
        'department' => collect($branches)->map(fn (array $b): array => [
            '@type' => 'Bakery',
            'name' => 'La Torta Di Julia – ' . $b['city'],
            'telephone' => config('store.phone', '+39 380 691 6116'),
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => $b['street'],
                'addressLocality' => $b['city'],
                'addressRegion' => $b['region'],
                'postalCode' => $b['postal_code'],
                'addressCountry' => 'IT',
            ],
            'geo' => [
                '@type' => 'GeoCoordinates',
                'latitude' => $b['lat'],
                'longitude' => $b['lng'],
            ],
            'openingHours' => 'Tu-Su 08:30-20:00',
        ])->values()->all(),
    ];

    $productSchema = null;
    if ($cake) {
        $productSchema = [
            '@context' => 'https://schema.org',
            '@type' => 'Product',
            'name' => $cake->cake_name,
            'image' => [$cake->image_url],
            'description' => $cake->description,
            'category' => $cake->category?->name ?? 'Torte Artigianali',
            'brand' => [
                '@type' => 'Brand',
                'name' => 'La Torta Di Julia',
            ],
            'offers' => [
                '@type' => 'Offer',
                'url' => route('cakes.show', $cake->slug),
                'priceCurrency' => 'EUR',
                'price' => number_format((float) $cake->price, 2, '.', ''),
                'availability' => $cake->is_available
                    ? 'https://schema.org/InStock'
                    : 'https://schema.org/OutOfStock',
                'seller' => [
                    '@type' => 'Bakery',
                    'name' => 'La Torta Di Julia',
                ],
            ],
        ];
    }
@endphp

<title>{{ $title }}</title>
<meta name="description" content="{{ $description }}">
<meta name="keywords" content="{{ $keywords }}">
<meta name="author" content="La Torta Di Julia">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="geo.region" content="IT-25">
<meta name="geo.placename" content="Milano, Crema">
<link rel="canonical" href="{{ $canonicalUrl }}">

<!-- Custom Brand Icon & Favicon -->
<link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
<link rel="alternate icon" href="{{ asset('favicon.ico') }}">
<link rel="apple-touch-icon" href="{{ asset('favicon.svg') }}">
<meta name="theme-color" content="#8C2D46">

<!-- OpenGraph -->
<meta property="og:locale" content="it_IT">
<meta property="og:type" content="{{ $type }}">
<meta property="og:site_name" content="La Torta Di Julia">
<meta property="og:title" content="{{ $title }}">
<meta property="og:description" content="{{ $description }}">
<meta property="og:url" content="{{ $canonicalUrl }}">
<meta property="og:image" content="{{ $ogImage }}">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{{ $title }}">
<meta name="twitter:description" content="{{ $description }}">
<meta name="twitter:image" content="{{ $ogImage }}">

<!-- Schema.org Structured Data (JSON-LD) -->
<script type="application/ld+json">{!! json_encode($bakerySchema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>
@if($productSchema)
<script type="application/ld+json">{!! json_encode($productSchema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>
@endif
