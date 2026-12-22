<x-layout>
    <div class="container-fluid about py-5">
        <div class="container container-fluid">
            <h1 class="text-center">
                <a href="/admin/add-cake">
                    Add Cake
                </a>
            </h1>
            <div class="row g-3">
                @if(count($cakes) > 0)
                    @foreach ($cakes as $cake)
                        <x-menu :cake="$cake" />
                    @endforeach
                @else
                    <h1>
                        there is no cakes
                    </h1>
                @endif
            </div>
        </div>
    </div>
</x-layout>