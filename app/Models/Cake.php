<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cake extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $with = ['category'];

    public function scopeFilter($query, array $filters)
    {

        $query->when($filters['search'] ?? false, fn($query, $search) =>
            $query->where(fn($query) =>
                $query->where('cake_name', 'like', '%' . $search . '%')
                    ->orWhere('description', 'like', '%' . $search . '%')
            )
        );

        $query->when($filters['category'] ?? false, fn($query, $category) =>
            $query->where('category_id', '=', $category)
            
        );

        $query->when($filters['price'] ?? false , function($query, $price) {
            if($price === "greater than 100$")
            {
                $query->where('price', '>', 100);
            }
            elseif($price === "50$ - 100$")
            {
                $query->where('price', '>=', 50)->Where('price', '<=', 100);
            }
            elseif($price === "less than 50$")
            {
                $query->where('price', '<=', 50);
            }
        });
        
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}
