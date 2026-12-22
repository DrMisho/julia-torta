<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Cake;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\View\View;

class CakeController extends Controller
{
    public function index(Request $request): View
    {
        $categories = Category::query()
            ->withCount('cakes')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        $featuredCakes = Cake::query()
            ->where('is_available', true)
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->latest()
            ->take(9)
            ->get();

        $cakes = Cake::query()
            ->where('is_available', true)
            ->filter($request->only(['search', 'category', 'price']))
            ->orderBy('sort_order')
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return view('cakes.index', [
            'categories' => $categories,
            'featuredCakes' => $featuredCakes,
            'cakes' => $cakes,
            'branches' => config('store.branches'),
        ]);
    }

    public function menu(Request $request): View
    {
        $categories = Category::query()
            ->withCount('cakes')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        $cakes = Cake::query()
            ->where('is_available', true)
            ->filter($request->only(['search', 'category', 'price']))
            ->orderBy('sort_order')
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return view('cakes.menu', [
            'cakes' => $cakes,
            'categories' => $categories,
            'activeCategory' => $request->string('category')->toString(),
            'activePrice' => $request->string('price')->toString(),
            'searchTerm' => $request->string('search')->toString(),
        ]);
    }

    public function show(Cake $cake): View
    {
        $relatedCakes = Cake::query()
            ->where('category_id', $cake->category_id)
            ->where('id', '!=', $cake->id)
            ->where('is_available', true)
            ->orderBy('sort_order')
            ->take(3)
            ->get();

        return view('cakes.show', [
            'cake' => $cake,
            'relatedCakes' => $relatedCakes,
            'branches' => config('store.branches'),
        ]);
    }
}
