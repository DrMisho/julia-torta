<x-layout>

    <!-- Inizio Hero -->
    <div class="container-fluid bg-primary py-5 mb-5 hero-header">
        <div class="container py-5">
            <div class="row justify-content-start">
                <div class="col-lg-8 text-center text-lg-start">
                    <h1 class="font-secondary text-primary mb-4" style="text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);">Super Gustoso</h1>
                    <h1 class="display-1 text-uppercase text-white mb-4" style="text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);">La Torta Di Julia</h1>
                    <h1 class="text-uppercase text-white" style="text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);">La Migliore Torta D'Italia</h1>
                </div>
            </div>
        </div>
    </div>
    <!-- Fine Hero -->

    <!-- Inizio Chi Siamo -->
    <div class="container-fluid pt-5">
        <div class="container">
            <div class="section-title position-relative text-center mx-auto mb-5 pb-3" style="max-width: 600px;">
                <h2 id="about" class="text-primary font-secondary">Chi Siamo</h2>
                <h1 class="display-4 text-uppercase">La Torta Di Julia</h1>
            </div>
            <div class="row gx-5">
                <div class="col-lg-5 mb-5 mb-lg-0" style="min-height: 400px;">
                    <div class="position-relative h-100">
                        <img class="position-absolute w-100 h-100" src="img/about-1.jpg" style="object-fit: cover;">
                    </div>
                </div>
                <div class="col-lg-6 pb-5">
                    <h4 class="mb-4">Benvenuti a La Torta Di Julia, dove la passione incontra la tradizione in ogni dolce artigianale</h4>
                    <p class="mb-5">Dal 2008, creiamo torte e pasticcini eccezionali nel cuore di Crema. Utilizzando ricette familiari tradizionali e ingredienti naturali di prima qualità, creiamo dolci memorabili che portano gioia ad ogni celebrazione.</p>
                    <div class="row g-5">
                        <div class="col-sm-6">
                            <div class="d-flex align-items-center justify-content-center bg-primary border-inner mb-4" style="width: 90px; height: 90px;">
                                <i class="fa fa-heartbeat fa-2x text-white"></i>
                            </div>
                            <h4 class="text-uppercase">Ingredienti Naturali</h4>
                            <p class="mb-0">Utilizziamo solo ingredienti premium di origine locale per garantire che ogni boccone sia delizioso e genuino</p>
                        </div>
                        <div class="col-sm-6">
                            <div class="d-flex align-items-center justify-content-center bg-primary border-inner mb-4" style="width: 90px; height: 90px;">
                                <i class="fa fa-award fa-2x text-white"></i>
                            </div>
                            <h4 class="text-uppercase">Maestri Artigiani</h4>
                            <p class="mb-0">I nostri esperti pasticceri combinano tecniche tradizionali con sapori innovativi per creare dolci premiati</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Fine Chi Siamo -->

    <!-- Inizio Menu -->
    <div class="container-fluid about py-5">
        <div class="container">
            <div class="section-title position-relative text-center mx-auto mb-5 pb-3" style="max-width: 600px;">
                <h2 class="text-primary font-secondary" id="#menu">Menu e Prezzi</h2>
                <h1 class="display-4 text-uppercase">Esplora i Nostri Dolci</h1>
            </div>
            {{-- <x-select-price />
            <x-search /> --}}
            <div class="tab-class text-center">
                <x-category :categories="$categories" />
                <div class="row g-3">
                    @if(count($cakes) > 0)
                        @foreach ($cakes as $cake)
                            <x-menu :cake="$cake"/>
                        @endforeach
                    @else
                        <div>
                            <h1>
                                Nessun Dolce in questa Categoria
                            </h1>
                        </div>
                    @endif
                </div>
            </div>
        </div>
    </div>

    </div>

    <!-- Inizio Contatti -->
    <div class="container-fluid py-5">
        <div class="container">
            <div class="section-title position-relative text-center mx-auto mb-5 pb-3" style="max-width: 600px;">
                <h2 class="text-primary font-secondary" id="contact">Contattaci</h2>
                <h1 class="display-4 text-uppercase">Mettiti in Contatto</h1>
            </div>
            @if(session('success'))
                <div class="alert alert-success alert-dismissible fade show" role="alert">
                    {{ session('success') }}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            @endif
            <div class="row g-5">
                <div class="col-lg-6">
                    <div id="map" style="height: 600px; width: 100%; border-radius: 10px; z-index: 1;"></div>
                </div>
                <div class="col-lg-6">
                    <form action="{{ route('contact.store') }}" method="POST">
                        @csrf
                        <div class="row g-3">
                            <div class="col-md-6">
                                <input type="text" name="name" class="form-control bg-light border-0 px-4 @error('name') is-invalid @enderror"
                                    placeholder="Il Tuo Nome" style="height: 55px;" value="{{ old('name') }}">
                                @error('name')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                            <div class="col-md-6">
                                <input type="email" name="email" class="form-control bg-light border-0 px-4 @error('email') is-invalid @enderror"
                                    placeholder="La Tua Email" style="height: 55px;" value="{{ old('email') }}">
                                @error('email')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                            <div class="col-md-6">
                                <input type="tel" name="phone" class="form-control bg-light border-0 px-4 @error('phone') is-invalid @enderror"
                                    placeholder="Il Tuo Telefono" style="height: 55px;" value="{{ old('phone') }}">
                                @error('phone')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                            <div class="col-12">
                                <input type="text" name="subject" class="form-control bg-light border-0 px-4 @error('subject') is-invalid @enderror"
                                    placeholder="Oggetto" style="height: 55px;" value="{{ old('subject') }}">
                                @error('subject')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                            <div class="col-12">
                                <textarea name="message" class="form-control bg-light border-0 px-4 py-3 @error('message') is-invalid @enderror"
                                    rows="4" placeholder="Messaggio">{{ old('message') }}</textarea>
                                @error('message')
                                    <div class="invalid-feedback">{{ $message }}</div>
                                @enderror
                            </div>
                            <div class="col-12">
                                <button class="btn btn-primary w-100 py-3" type="submit">Invia Messaggio</button>
                            </div>
                        </div>
                    </form>
                    <div class="mt-5">
                        <div class="d-flex mb-3">
                            <i class="fa fa-map-marker-alt text-primary me-3" style="font-size: 24px;"></i>
                            <p class="mb-0">Viale Alcide De Gasperi, 7, 26013 Crema CR, Italia</p>
                        </div>
                        <div class="d-flex mb-3">
                            <i class="fa fa-phone-alt text-primary me-3" style="font-size: 24px;"></i>
                            <p class="mb-0">+39 380 691 6116</p>
                        </div>
                        <div class="d-flex">
                            <i class="fa fa-envelope text-primary me-3" style="font-size: 24px;"></i>
                            <p class="mb-0">Mishooo@hotmail.it</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Fine Contatti -->

</x-layout>
