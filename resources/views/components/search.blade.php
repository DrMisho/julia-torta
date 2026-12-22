<div class="container">
  <br/>
<div class="row justify-content-center">
  <div class="col-12 col-md-10 col-lg-8">
      <form class="" method="GET" action="{{ route('cakes', request()->only('price', 'search', 'category')) }}">
          <div class="card-body row no-gutters align-items-center">
              <!--end of col-->
              <div class="col">
                  <input name="search" class="form-control form-control-lg form-control-borderless" type="search" placeholder="Search for keywords">
                  <input name="price" type="hidden" value="{{ request()->input('price') }}">
                  <input name="category" type="hidden" value="{{ request()->input('category') }}">
              </div>
              <!--end of col-->
              <div class="col-auto">
                  <button class="btn btn-lg active card card-sm" type="submit">Search</button>
              </div>
              <!--end of col-->
          </div>
      </form>
  </div>
  <!--end of col-->
  </div>
</div>