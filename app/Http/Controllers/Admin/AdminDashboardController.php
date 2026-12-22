<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Cake;
use App\Models\Category;
use App\Models\Contact;
use Illuminate\View\View;

class AdminDashboardController extends Controller
{
    public function index(): View
    {
        return view('admin.dashboard', [
            'stats' => [
                'total_cakes' => Cake::count(),
                'available_cakes' => Cake::where('is_available', true)->count(),
                'featured_cakes' => Cake::where('is_featured', true)->count(),
                'total_categories' => Category::count(),
                'unread_messages' => Contact::where('is_read', false)->count(),
                'total_messages' => Contact::count(),
            ],
            'recentCakes' => Cake::query()->latest()->take(6)->get(),
            'recentMessages' => Contact::query()->latest()->take(5)->get(),
            'categories' => Category::query()->withCount('cakes')->orderBy('sort_order')->get(),
        ]);
    }
}
