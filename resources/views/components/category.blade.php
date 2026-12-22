@props(['categories'])
<ul class="nav nav-pills d-inline-flex justify-content-center bg-dark text-uppercase border-inner p-4 mb-5">
    <li class="nav-item">
        <a class="nav-link text-white"  href="/cakes">All</a>
    </li>
    @foreach ($categories as $category)
    <li class="nav-item">
        <a class="nav-link text-white"  href="{{ route('cakes', request()->merge(['category' => $category->id])->only('price', 'search', 'category')) }}">{{$category->name}}</a>
    </li>
    @endforeach
</ul>