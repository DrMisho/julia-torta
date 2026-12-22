<x-layout>
    <div class="container-fluid py-5 bg-light">
        <div class="container">
            <div class="row gx-5">
                <div class="col-lg-5 mb-5 mb-lg-0" style="min-height: 400px;">
                    <div class="position-relative h-100 shadow rounded overflow-hidden">
                        <img class="position-absolute w-100 h-100" src="{{$cake->thumbnail ? asset('storage/' . $cake->thumbnail) : asset('/img/no-image.png')}}" style="object-fit: cover;">
                    </div>
                </div>
                <div class="col-lg-6 pb-5">
                    <h1 class="display-4 mb-4 text-primary">{{$cake->cake_name}}</h1>
                    <p class="lead text-muted mb-5">{{$cake->description}}</p>
                    <div class="bg-white shadow-sm rounded p-4 mb-4">
                        <h3 class="text-primary mb-0">Prezzo: €{{ number_format($cake->price, 2) }} al KG</h3>
                    </div>
                    @auth
                        <div class="mt-4">
                            <a href="/admin/edit-cake/{{$cake->slug}}" class="btn btn-primary me-2">
                                <i class="fa fa-edit me-2"></i>Modifica
                            </a>
                            <form action="/admin/delete-cake/{{$cake->slug}}" method="POST" class="d-inline">
                                @csrf
                                @method('DELETE')
                                <button type="submit" class="btn btn-danger">
                                    <i class="fa fa-trash me-2"></i>Elimina
                                </button>
                            </form>
                        </div>
                    @endauth
                </div>
            </div>
        </div>
    </div>
</x-layout>
