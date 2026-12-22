<div class="text-center about py-2">
    <p>Price Between: </p>
    <form action="{{ route('cakes', request()->only('price', 'search', 'category')) }}" method="GET">
        <input type="radio" name="price" value="less than 50$">
        <label for="html">Less than 50$</label><br>
        <input type="radio" name="price" value="50$ - 100$">
        <label for="css">50$ - 100$</label><br>
        <input type="radio" name="price" value="greater than 100$">
        <label for="javascript">Greater than 100$</label><br><br>
          <input type="submit" value="Filter" class="btn btn-primary mb-4">
          <input name="search" type="hidden" value="{{ request()->input('search') }}">
        <input name="category" type="hidden" value="{{ request()->input('category') }}">
    </form> 
</div>