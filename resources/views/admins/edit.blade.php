<x-layout>

    <div class="container col-md-8 col-lg-6 col-xl-4 mt-10 align-items-center text-center">
        <form action="/admin/edit-cake/{{$cake->id}}" method="POST" enctype="multipart/form-data">
            @csrf

            <div class="form-group py-10 px-10">
                <label for="cake_name">
                    Cake Name: 
                </label>
                <input class="form-control" type="text" name="cake_name" id="cake_name" value="{{ $cake->cake_name }}" placeholder="Cake Name" required> 
            </div>

            <div>
                <label for="price">
                    Price: 
                </label>
                <input class="form-control" type="text" name="price" id="price" value="{{ $cake->price }}" placeholder="price" required> 
            </div>

            <label class="form-label" for="thumbnail">Cake Photo</label>
            <img src="{{$cake->thumbnail ? asset('storage/' . $cake->thumbnail) : asset('/img/no-image.png')}}" alt="">
            <input class="img-fluid" type="file" class="form-control" name="thumbnail"/>
            <div>
                <label for="category">
                    Category: 
                </label>
                <select class="form-control" name="category" id="category">
                    @foreach($categories as $category)
                        <option value="{{ $category->name }}">{{ $category->name }}</option>
                    @endforeach
                </select>
            </div>

            <div>
                <label for="description">
                    description: 
                </label>
                <textarea class="form-control" value="{{$cake->description}}" type="text" name="description" id="description" placeholder="description"> 
                    {{$cake->description}}
                </textarea>
            </div>

            <button class="form-control" type="submit">Edit Cake</button>
        </form>
    </div>

</x-layout>