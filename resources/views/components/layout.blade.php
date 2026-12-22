<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">

    <!-- SEO Meta Tags -->
    <title>La Torta Di Julia - Le Migliori Torte Artigianali a Crema</title>
    <meta name="description" content="Scopri le deliziose torte artigianali di La Torta Di Julia a Crema. Torte personalizzate per ogni occasione: matrimoni, compleanni, eventi speciali. Ordina la tua torta oggi!">
    <meta name="keywords" content="torta, torte, La Torta Di Julia, pasticceria Crema, torte artigianali, torte personalizzate, torte matrimonio, torte compleanno, dolci Crema">

    <!-- Open Graph Meta Tags per Social Media -->
    <meta property="og:title" content="La Torta Di Julia - Torte Artigianali a Crema">
    <meta property="og:description" content="Torte artigianali personalizzate per ogni occasione. Specialità della pasticceria La Torta Di Julia a Crema.">
    <meta property="og:image" content="{{ asset('img/logo.jpg') }}">
    <meta property="og:url" content="{{ url('/') }}">
    <meta property="og:type" content="website">

    <!-- Meta Tags Aggiuntivi -->
    <meta name="author" content="La Torta Di Julia">
    <meta name="robots" content="index, follow">
    <meta name="geo.region" content="IT-CR">
    <meta name="geo.placename" content="Crema">
    <link rel="canonical" href="{{ url()->current() }}">

    <!-- Google Web Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&family=Oswald:wght@500;600;700&family=Pacifico&display=swap" rel="stylesheet">

    <!-- Icon Font Stylesheet -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css" rel="stylesheet">

    {{-- <base href="{{ url("") }}/" /> --}}

     <!-- Customized Bootstrap Stylesheet -->
     <link href="{{ asset("css/bootstrap.min.css") }}" rel="stylesheet">

     <!-- Template Stylesheet -->
     <link href="{{ asset("css/style.css") }}" rel="stylesheet">

     <style>
         #map {
             min-height: 400px;
             position: relative;
             background: #f8f9fa;
         }
         .leaflet-container {
             height: 400px;
             width: 100%;
             max-width: 100%;
             max-height: 100%;
         }
     </style>

     <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
     <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>

</head>
<body>
    <!-- Topbar Start -->
    <div class="container-fluid px-0 d-none d-lg-block">
        <div class="row gx-0">
            <div class="col-lg-4 text-center bg-secondary py-3">
                <div class="d-inline-flex align-items-center justify-content-center">
                    <i class="bi bi-envelope fs-1 text-primary me-3"></i>
                    <div class="text-start">
                        <h6 class="text-uppercase mb-1">Scrivici</h6>
                        <span>Mishooo@hotmail.it</span>
                    </div>
                </div>
            </div>
            <div class="col-lg-4 text-center bg-primary border-inner py-3">
                <div class="d-inline-flex align-items-center justify-content-center">
                    <a href="/" class="navbar-brand">
                        <h1 class="m-0 text-uppercase text-white"><i class="fa fa-birthday-cake fs-1 text-dark me-3"></i>La Torta Di Julia</h1>
                    </a>
                </div>
            </div>
            <div class="col-lg-4 text-center bg-secondary py-3">
                <div class="d-inline-flex align-items-center justify-content-center">
                    <i class="bi bi-phone-vibrate fs-1 text-primary me-3"></i>
                    <div class="text-start">
                        <h6 class="text-uppercase mb-1">Chiamaci</h6>
                        <span>+39 380 691 6116</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Topbar End -->

    <!-- Navbar Start -->
    <nav class="navbar navbar-expand-lg bg-dark navbar-dark shadow-sm py-3 py-lg-0 px-3 px-lg-0">
        <a href="/" class="navbar-brand d-block d-lg-none">
            <h1 class="m-0 text-uppercase text-white"><i class="fa fa-birthday-cake fs-1 text-primary me-3"></i>La Torta Di Julia</h1>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarCollapse">
            <div class="navbar-nav ms-auto mx-lg-auto py-0">
                <a href="/" class="nav-item nav-link">Home</a>
                <a href="/cakes" class="nav-item nav-link">Menu e Prezzi</a>
                <a href="/#contact" class="nav-item nav-link">Contattaci</a>
            </div>
        </div>
    </nav>
    <!-- Navbar End -->

    {{ $slot }}

    <!-- Footer Start -->
    <div class="container-fluid bg-img text-secondary" style="margin-top: 90px">
        <div class="container">
            <div class="row gx-5">
                <div class="col-lg-4 col-md-6 mb-lg-n5">
                    <div class="d-flex flex-column align-items-center justify-content-center text-center h-100 bg-primary border-inner p-4">
                        <a href="/" class="navbar-brand">
                            <h1 class="m-0 text-uppercase text-white"><i class="fa fa-birthday-cake fs-1 text-dark me-3"></i>La Torta Di Julia</h1>
                        </a>

                    </div>
                </div>
                <div class="col-lg-8 col-md-6">
                    <div class="row gx-5">
                        <div class="col-lg-4 col-md-12 pt-5 mb-5">
                            <h4 class="text-primary text-uppercase mb-4">Contattaci</h4>
                            <div class="d-flex mb-2">
                                <i class="bi bi-geo-alt text-primary me-2"></i>
                                <p class="mb-0">Viale Alcide De Gasperi, 7, 26013 Crema CR, Italia</p>
                            </div>
                            <div class="d-flex mb-2">
                                <i class="bi bi-envelope-open text-primary me-2"></i>
                                <p class="mb-0">Mishooo@hotmail.it</p>
                            </div>
                            <div class="d-flex mb-2">
                                <i class="bi bi-telephone text-primary me-2"></i>
                                <p class="mb-0">+39 380 691 6116</p>
                            </div>
                            <div class="d-flex mt-4">
                                <a class="btn btn-lg btn-primary btn-lg-square border-inner rounded-0 me-2" href="https://www.facebook.com/profile.php?id=100064403393986" target="_blank"><i class="fab fa-facebook-f fw-normal"></i></a>
                                <a class="btn btn-lg btn-primary btn-lg-square border-inner rounded-0 me-2" href="https://www.tiktok.com/@la.torta.di.julia" target="_blank"><i class="fab fa-tiktok fw-normal"></i></a>
                                <a class="btn btn-lg btn-primary btn-lg-square border-inner rounded-0 me-2" href="https://www.instagram.com/la.torta.di.julia" target="_blank"><i class="fab fa-instagram fw-normal"></i></a>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-12 pt-0 pt-lg-5 mb-5">
                            <h4 class="text-primary text-uppercase mb-4">Link Rapidi</h4>
                            <div class="d-flex flex-column justify-content-start">
                                <a class="text-secondary mb-2" href="#"><i class="bi bi-arrow-right text-primary me-2"></i>Home</a>
                                <a class="text-secondary mb-2" href="/#about"><i class="bi bi-arrow-right text-primary me-2"></i>Chi Siamo</a>
                                <a class="text-secondary" href="/#contact"><i class="bi bi-arrow-right text-primary me-2"></i>Contattaci</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="container-fluid text-secondary py-4" style="background: #111111;">
        <div class="container text-center">
            <p class="mb-0">&copy; <a class="text-white border-bottom" href="/">La Torta Di Julia</a>. Tutti i diritti riservati.

            <span style="display:none;">Designed by <a class="text-white border-bottom " href="https://htmlcodex.com"><span class="">HTML Codex</span></a><br>
            <br>
            </span>
        </br>
            Programmato da Mustafa Misho
        </p>
        </div>
    </div>
    <!-- Footer End -->



    <!-- JavaScript Libraries -->
    <script>
        // التأكد من تحميل الصفحة بالكامل
        window.onload = function() {
            try {
                // إنشاء الخريطة
                var map = L.map('map', {
                    center: [45.3591316, 9.6387859],
                    zoom: 13,
                    scrollWheelZoom: false // إضافة هذا الخيار
                });
                map.on('click', function() {
                    map.scrollWheelZoom.enable();
                });
                map.on('mouseout', function() {
                    map.scrollWheelZoom.disable();
                });
                // إضافة طبقة الخريطة
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors'
                }).addTo(map);

                // إضافة العلامة
                var marker = L.marker([45.3591316, 9.6387859]).addTo(map);
                marker.bindPopup("<b>La Torta Di Julia</b><br>Viale Alcide De Gasperi").openPopup();

                // إعادة تحديث حجم الخريطة
                setTimeout(function() {
                    map.invalidateSize();
                }, 500);
            } catch (e) {
                console.error("Error initializing map:", e);
            }
        };
    </script>
<script src="https://code.jquery.com/jquery-3.4.1.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
