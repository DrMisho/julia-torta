<?php

namespace App\Http\Controllers;

use App\Models\Cake;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    public function index()
    {
        return view('admins.index', [
            'cakes' => Cake::paginate(10)
        ]);
    }

    public function create()
    {
        return view('admins.create',[
            'categories' => Category::all()
        ]);
    }

    public function store()
    {
        $attributes = request()->validate([
            'cake_name' => 'required',
            'price' => 'required',
            'description' => 'required'
        ]);

        $attributes['category_id'] = Category::where('name', '=', request('category'))->first()->id;
        $attributes['slug'] = Str::slug(request('cake_name'), '-');

        if(request()->hasFile('thumbnail'))
        {
            $attributes['thumbnail'] = request()->file('thumbnail')->store('thumbnail', 'public');
        }


        Cake::create($attributes);

        return redirect('/admin');
    }

    public function login() 
    {
        return view('admins.login');
    }

    public function authenticate()
    {
        $attributes = request()->validate([
            'email' => 'required|exists:users,email|email',
            'password' => 'required'
        ]);

        if(auth()->attempt($attributes))
        {
            request()->session()->regenerate();

            return redirect('/admin');
        }
    }
    public function edit($slug)
    {
        return view('admins.edit',[
            'cake' => Cake::where('slug', '=', $slug)->first(),
            'categories' => Category::all()
        ]);

    }
    public function update(Cake $cake)
    {
        $attributes = request()->validate([
            'cake_name' => 'required',
            'price' => 'required',
            'description' => 'required'
        ]);

        $attributes['category_id'] = Category::where('name', '=', request('category'))->first()->id;
        $attributes['slug'] = Str::slug(request('cake_name'), '-');

        if(request()->hasFile('thumbnail'))
        {
            $attributes['thumbnail'] = request()->file('thumbnail')->store('thumbnail', 'public');
        }
        
        
        $cake->update($attributes);

        return redirect('/admin');

    }

    public function destroy(Cake $cake)
    {
        $cake->delete();
        return redirect('/admin');
    }
}
