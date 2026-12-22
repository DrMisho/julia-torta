<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\CakeController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', [CakeController::class, 'index']);

Route::get('/cakes', [CakeController::class, 'menu'])->name('cakes');

Route::get('/cakes/{cake:slug}', [CakeController::class, 'show']);




Route::get('/admin', [AdminController::class, 'index'])->middleware('auth');

Route::get('/admin/login', [AdminController::class, 'login'])->name('login');

Route::post('/admin/login', [AdminController::class, 'authenticate']);

Route::get('/admin/add-cake', [AdminController::class, 'create'])->middleware('auth');

Route::post('/admin/add-cake', [AdminController::class, 'store'])->middleware('auth');

Route::get('/admin/edit-cake/{cake:slug}', [AdminController::class, 'edit'])->middleware('auth');

Route::post('/admin/edit-cake/{cake}', [AdminController::class, 'update'])->middleware('auth');

Route::delete('/admin/delete-cake/{cake:slug}', [AdminController::class, 'destroy'])->middleware('auth');

Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
