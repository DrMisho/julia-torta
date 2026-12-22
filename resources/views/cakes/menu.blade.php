<x-layout>
    <!-- Page Header Start -->
    <div class="container-fluid bg-dark bg-img p-5 mb-5">
        <div class="row">
            <div class="col-12 text-center">
                <h1 class="display-4 text-uppercase text-white">Menu & Prezzi</h1>
                <a href="">Home</a>
                <i class="far fa-square text-primary px-2"></i>
                <a href="">Menu & Prezzi</a>
            </div>
        </div>
    </div>
    <!-- Page Header End -->
    <div class="container-fluid about py-5">
        <div class="container">
            <div class="section-title position-relative text-center mx-auto mb-5 pb-3" style="max-width: 600px;">
                <h2 class="text-primary font-secondary">Menu & Prezzi</h2>
                <h1 class="display-4 text-uppercase">Esplora le Nostre Torte</h1>
            </div>
            {{-- <x-select-price /> --}}
            <x-search />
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
                                Nessuna Torta in questa Categoria
                            </h1>
                        </div>
                    @endif
                </div>
            </div>
        </div>
    </div>
</x-layout>
