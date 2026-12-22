<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Cake extends Model
{
    use HasFactory;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'cake_name',
        'slug',
        'category_id',
        'price',
        'unit',
        'servings',
        'thumbnail',
        'description',
        'allergens',
        'is_featured',
        'is_available',
        'sort_order',
        'meta_title',
        'meta_description',
    ];

    /**
     * @var list<string>
     */
    protected $with = ['category'];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'is_featured' => 'boolean',
            'is_available' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * @param  Builder<Cake>  $query
     * @param  array<string, mixed>  $filters
     */
    public function scopeFilter(Builder $query, array $filters): void
    {
        $query->when(
            filled($filters['search'] ?? null),
            fn (Builder $q) => $q->where(function (Builder $sub) use ($filters): void {
                $term = '%' . trim((string) $filters['search']) . '%';
                $sub->where('cake_name', 'like', $term)
                    ->orWhere('description', 'like', $term)
                    ->orWhere('allergens', 'like', $term);
            })
        );

        $query->when(
            filled($filters['category'] ?? null),
            function (Builder $q) use ($filters): void {
                $cat = $filters['category'];
                if (is_numeric($cat)) {
                    $q->where('category_id', (int) $cat);
                } else {
                    $q->whereHas('category', fn (Builder $cq) => $cq->where('slug', (string) $cat));
                }
            }
        );

        $query->when(
            filled($filters['price'] ?? null),
            function (Builder $q) use ($filters): void {
                match ((string) $filters['price']) {
                    'under_35' => $q->where('price', '<=', 35),
                    '35_60' => $q->whereBetween('price', [35, 60]),
                    'over_60' => $q->where('price', '>', 60),
                    default => null,
                };
            }
        );
    }

    /**
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * @return Attribute<string, never>
     */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(function (): string {
            if (! $this->thumbnail) {
                return asset('img/no-image.png');
            }

            if (str_starts_with($this->thumbnail, 'http://') || str_starts_with($this->thumbnail, 'https://') || str_starts_with($this->thumbnail, '/')) {
                return $this->thumbnail;
            }

            if (str_starts_with($this->thumbnail, 'assets/') || str_starts_with($this->thumbnail, 'img/')) {
                return asset($this->thumbnail);
            }

            return asset('storage/' . $this->thumbnail);
        });
    }

    /**
     * @return Attribute<string, never>
     */
    protected function formattedPrice(): Attribute
    {
        return Attribute::get(
            fn (): string => '€' . number_format((float) $this->price, 2, ',', '.')
        );
    }
}
