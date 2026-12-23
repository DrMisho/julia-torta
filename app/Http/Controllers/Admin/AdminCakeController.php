<?php

declare(strict_types=1);

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\CakeRequest;
use App\Models\Cake;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\View\View;

class AdminCakeController extends Controller
{
    public function index(Request $request): View
    {
        $cakes = Cake::query()
            ->filter($request->only(['search', 'category', 'price']))
            ->orderBy('sort_order')
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return view('admin.cakes.index', [
            'cakes' => $cakes,
            'categories' => Category::query()->orderBy('sort_order')->orderBy('name')->get(),
        ]);
    }

    public function create(): View
    {
        return view('admin.cakes.form', [
            'cake' => new Cake(['unit' => 'al kg', 'is_available' => true, 'is_featured' => false]),
            'categories' => Category::query()->orderBy('sort_order')->orderBy('name')->get(),
            'isEdit' => false,
        ]);
    }

    public function store(CakeRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['slug'] = $this->generateUniqueSlug($data['cake_name']);
        $data['price'] = $data['price'] ?? 0;
        $data['unit'] = $data['unit'] ?? 'al kg';
        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_available'] = $request->boolean('is_available');

        if ($request->hasFile('thumbnail')) {
            $data['thumbnail'] = $request->file('thumbnail')->store('cakes', 'public');
        }

        Cake::create($data);

        return redirect()
            ->route('admin.cakes.index')
            ->with('success', 'Prodotto creato con successo.');
    }

    public function edit(Cake $cake): View
    {
        return view('admin.cakes.form', [
            'cake' => $cake,
            'categories' => Category::query()->orderBy('sort_order')->orderBy('name')->get(),
            'isEdit' => true,
        ]);
    }

    public function update(CakeRequest $request, Cake $cake): RedirectResponse
    {
        $data = $request->validated();
        $data['slug'] = $this->generateUniqueSlug($data['cake_name'], $cake->id);
        $data['price'] = $data['price'] ?? ($cake->price ?? 0);
        $data['unit'] = $data['unit'] ?? ($cake->unit ?: 'al kg');
        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_available'] = $request->boolean('is_available');

        if ($request->hasFile('thumbnail')) {
            if ($cake->thumbnail && ! str_starts_with($cake->thumbnail, 'assets/') && ! str_starts_with($cake->thumbnail, 'img/')) {
                Storage::disk('public')->delete($cake->thumbnail);
            }
            $data['thumbnail'] = $request->file('thumbnail')->store('cakes', 'public');
        }

        $cake->update($data);

        return redirect()
            ->route('admin.cakes.index')
            ->with('success', 'Prodotto aggiornato con successo.');
    }

    public function destroy(Cake $cake): RedirectResponse
    {
        if ($cake->thumbnail && ! str_starts_with($cake->thumbnail, 'assets/') && ! str_starts_with($cake->thumbnail, 'img/')) {
            Storage::disk('public')->delete($cake->thumbnail);
        }

        $cake->delete();

        return redirect()
            ->route('admin.cakes.index')
            ->with('success', 'Prodotto eliminato dal catalogo.');
    }

    private function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $counter = 2;

        while (
            Cake::query()
                ->where('slug', $slug)
                ->when($ignoreId !== null, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
