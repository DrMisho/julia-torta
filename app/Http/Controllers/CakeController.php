<?php

namespace App\Http\Controllers;

use App\Models\Cake;
use App\Models\Category;
use Illuminate\Http\Request;

class CakeController extends Controller
{
    public function index()
    {
        return view('cakes.index', [
            'cakes' => Cake::latest()->filter(
                request(['search', 'category', 'price'])
            )->paginate(10)->withQueryString(),
            'categories' => Category::all()
        ]);
    }
    public function menu()
    {
        /* if(request('price'))
        {
            if(request('price') === "greater than 100$")
            {
                $cakes = Cake::where('price', '>', 100)->paginate(6);
            }
            elseif(request('price') === "50$ - 100$")
            {
                $cakes = Cake::where('price', '>=', 50)->Where('price', '<=', 100)->paginate(6);
            }
            elseif(request('price') === "less than 50$")
            {
                $cakes = Cake::where('price', '<=', 50)->paginate(6);
            }
        }
        else
        {
            $cakes = Cake::latest()->paginate(10);
        }

        return view('cakes.menu', [
            'cakes' => $cakes,
            'categories' => Category::all()
        ]); */


        return view('cakes.menu', [
            'cakes' => Cake::latest()->filter(
                request(['search', 'category', 'price'])
            )->paginate(10)->withQueryString(),
            'categories' => Category::all()
        ]);

    }
    public function show($slug)
    {
        return view('cakes.show',[
            'cake' => Cake::where('slug', '=', $slug)->first()
        ]);
    }


}
