<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Torte per Eventi e Cerimonie',
                'slug' => 'torte-eventi-cerimonie',
                'description' => 'Torte monumentali a più piani, 18esimi, matrimoni e ricevimenti rifiniti a mano con dettagli preziosi.',
                'image' => 'categories/torte-eventi-cerimonie.jpg',
                'sort_order' => 1,
            ],
            [
                'name' => 'Torte di Compleanno Personalizzate',
                'slug' => 'torte-compleanno-personalizzate',
                'description' => 'Creazioni su misura in pasta di zucchero, stile fumetto Pop-Art, Vintage Lambeth e torte tematiche artigianali.',
                'image' => 'categories/torte-compleanno-personalizzate.jpg',
                'sort_order' => 2,
            ],
            [
                'name' => 'Torte per Bambini & Nascita',
                'slug' => 'torte-bambini-nascita',
                'description' => 'Torte fiabesche per battesimi, baby shower e feste dei più piccoli, preparate con ingredienti genuini.',
                'image' => 'categories/torte-bambini-nascita.jpg',
                'sort_order' => 3,
            ],
            [
                'name' => 'Torte alla Frutta & Fresche',
                'slug' => 'torte-frutta-fresche',
                'description' => 'Cheesecake ai frutti di bosco e crostate di pasta frolla con crema pasticcera alla vaniglia e frutta fresca di stagione.',
                'image' => 'categories/torte-frutta-fresche.jpg',
                'sort_order' => 4,
            ],
            [
                'name' => 'Dolci Orientali & Baklava',
                'slug' => 'dolci-orientali-baklava',
                'description' => 'Autentica pasticceria mediorientale fatta a mano ogni giorno: baklava, mabroumeh, nidi di fillo e maamoul al pistacchio.',
                'image' => 'categories/dolci-orientali-baklava.jpg',
                'sort_order' => 5,
            ],
        ];

        $disk = Storage::disk('public');

        foreach ($categories as $category) {
            $sourcePath = database_path('seeders/images/' . $category['image']);
            if (File::exists($sourcePath) && $disk->missing($category['image'])) {
                $disk->put($category['image'], File::get($sourcePath));
            }

            Category::query()->updateOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }
    }
}
