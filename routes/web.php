<?php

declare(strict_types=1);

use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminCakeController;
use App\Http\Controllers\Admin\AdminCategoryController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminMessageController;
use App\Http\Controllers\CakeController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

// Public Storefront
Route::get('/', [CakeController::class, 'index'])->name('home');
Route::get('/cakes', [CakeController::class, 'menu'])->name('cakes.index');
Route::get('/cakes/{cake:slug}', [CakeController::class, 'show'])->name('cakes.show');
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('contact.store');

// Dynamic SEO Sitemap
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');

// Admin Authentication (Guest)
Route::prefix('admin')->name('admin.')->group(function (): void {
    Route::middleware('guest')->group(function (): void {
        Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('login');
        Route::post('/login', [AdminAuthController::class, 'authenticate'])
            ->middleware('throttle:8,1')
            ->name('login.submit');
    });

    // Protected Admin Workspace
    Route::middleware(['auth', 'admin'])->group(function (): void {
        Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');

        Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');

        // Products (Cakes) CRUD
        Route::get('/cakes', [AdminCakeController::class, 'index'])->name('cakes.index');
        Route::get('/cakes/create', [AdminCakeController::class, 'create'])->name('cakes.create');
        Route::post('/cakes', [AdminCakeController::class, 'store'])->name('cakes.store');
        Route::get('/cakes/{cake:slug}/edit', [AdminCakeController::class, 'edit'])->name('cakes.edit');
        Route::put('/cakes/{cake:slug}', [AdminCakeController::class, 'update'])->name('cakes.update');
        Route::delete('/cakes/{cake:slug}', [AdminCakeController::class, 'destroy'])->name('cakes.destroy');

        // Categories CRUD
        Route::get('/categories', [AdminCategoryController::class, 'index'])->name('categories.index');
        Route::post('/categories', [AdminCategoryController::class, 'store'])->name('categories.store');
        Route::put('/categories/{category:slug}', [AdminCategoryController::class, 'update'])->name('categories.update');
        Route::delete('/categories/{category:slug}', [AdminCategoryController::class, 'destroy'])->name('categories.destroy');

        // Customer Inquiries Inbox
        Route::get('/messages', [AdminMessageController::class, 'index'])->name('messages.index');
        Route::patch('/messages/{contact}/toggle-read', [AdminMessageController::class, 'toggleRead'])->name('messages.toggle-read');
        Route::delete('/messages/{contact}', [AdminMessageController::class, 'destroy'])->name('messages.destroy');
    });
});
