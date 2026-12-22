<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Models\Cake;
use App\Models\Category;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $cakes = Cake::query()
            ->where('is_available', true)
            ->orderByDesc('updated_at')
            ->get(['slug', 'updated_at']);

        $categories = Category::query()
            ->orderBy('sort_order')
            ->get(['slug', 'updated_at']);

        $content = view('seo.sitemap', [
            'cakes' => $cakes,
            'categories' => $categories,
        ])->render();

        return response($content, 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
        ]);
    }
}
