<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Torte per Eventi e Cerimonie',
                'slug' => 'torte-eventi-cerimonie',
                'description' => 'Torte monumentali a più piani, 18esimi, matrimoni e ricevimenti rifiniti a mano con dettagli preziosi.',
                'image' => 'assets/aistudio/photo_2025-01-22_19-12-08_c609388c.jpg',
                'sort_order' => 1,
            ],
            [
                'name' => 'Torte di Compleanno Personalizzate',
                'slug' => 'torte-compleanno-personalizzate',
                'description' => 'Creazioni su misura in pasta di zucchero, stile fumetto Pop-Art, Vintage Lambeth e torte tematiche artigianali.',
                'image' => 'assets/aistudio/photo_2024-10-26_23-07-03_c7a64c41.jpg',
                'sort_order' => 2,
            ],
            [
                'name' => 'Torte per Bambini & Nascita',
                'slug' => 'torte-bambini-nascita',
                'description' => 'Torte fiabesche per battesimi, baby shower e feste dei più piccoli, preparate con ingredienti genuini.',
                'image' => 'assets/aistudio/IMG-20250121-WA0005_69a85c66.jpg',
                'sort_order' => 3,
            ],
            [
                'name' => 'Torte alla Frutta & Fresche',
                'slug' => 'torte-frutta-fresche',
                'description' => 'Cheesecake ai frutti di bosco e crostate di pasta frolla con crema pasticcera alla vaniglia e frutta fresca di stagione.',
                'image' => 'assets/aistudio/photo_2024-10-26_23-07-07_0a21b0c0.jpg',
                'sort_order' => 4,
            ],
            [
                'name' => 'Dolci Orientali & Baklava',
                'slug' => 'dolci-orientali-baklava',
                'description' => 'Autentica pasticceria mediorientale fatta a mano ogni giorno: baklava, mabroumeh, nidi di fillo e maamoul al pistacchio.',
                'image' => 'assets/aistudio/IMG-20250121-WA0006_ea0dc643.jpg',
                'sort_order' => 5,
            ],
        ];

        foreach ($categories as $category) {
            Category::query()->updateOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }
    }
}
