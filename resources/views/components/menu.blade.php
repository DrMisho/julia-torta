@props(['cake'])
<div class="col-lg-6 mb-4">
    <div class="d-flex h-100 justify-content-center shadow-sm rounded overflow-hidden flex-column flex-md-row">
        <div class="flex-shrink-0" style="width: 100%; max-width: 400px;">
            <img class="img-fluid w-100" src="{{$cake->thumbnail ? asset('storage/' . $cake->thumbnail) : asset('/img/no-image.png')}}" alt="" style="height: 200px; object-fit: cover;">
            <h4 class="bg-dark text-primary p-2 m-0 text-center">$ {{ $cake->price }} </h4>
        </div>
        <div class="d-flex flex-column justify-content-center text-start bg-secondary border-inner px-3 px-md-5 py-3">
            <a href="/cakes/{{$cake->slug}}" class="text-decoration-none">
                <h5 class="text-uppercase fw-bold mb-2 text-dark hover-primary">{{$cake->cake_name}}</h5>
            </a>
            <a href="{{ route('cakes', request()->merge(['category' => $cake->category->id])->only('price', 'search', 'category')) }}" class="text-decoration-none">
                <p class="text-uppercase mb-2 text-primary">{{$cake->category->name}}</p>
            </a>
            <span class="text-muted">{{$cake->description}}</span>
        </div>
    </div>
</div>
