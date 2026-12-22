<x-layout>

    <div class="container col-md-8 col-lg-6 col-xl-4 mt-10 align-items-center text-center">
        <form action="/admin/add-cake" method="POST" enctype="multipart/form-data">
            @csrf

            <div class="form-group py-10 px-10">
                <label for="cake_name">
                    Cake Name: 
                </label>
                <input class="form-control" type="text" name="cake_name" id="cake_name" placeholder="Cake Name" required> 
            </div>

            <div>
                <label for="price">
                    Price: 
                </label>
                <input class="form-control" type="text" name="price" id="price" placeholder="price" required> 
            </div>

            <label class="form-label" for="thumbnail">Cake Photo</label>
            <input type="file" class="form-control" name="thumbnail"/>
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
                <textarea class="form-control" type="text" name="description" id="description" placeholder="description" required> 
                </textarea>
            </div>

            <button class="form-control" type="submit">Add Cake</button>
        </form>
    </div>

</x-layout>