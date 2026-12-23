<?php

declare(strict_types=1);

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CakeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return (bool) $this->user()?->is_admin;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $cake = $this->route('cake');
        $cakeId = is_object($cake) ? $cake->id : null;

        return [
            'cake_name' => [
                'required',
                'string',
                'min:2',
                'max:160',
                Rule::unique('cakes', 'cake_name')->ignore($cakeId),
            ],
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'price' => ['nullable', 'numeric', 'min:0', 'max:9999.99'],
            'unit' => ['nullable', 'string', 'max:40'],
            'servings' => ['nullable', 'string', 'max:80'],
            'description' => ['required', 'string', 'min:10', 'max:2000'],
            'allergens' => ['nullable', 'string', 'max:255'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'is_featured' => ['sometimes', 'boolean'],
            'is_available' => ['sometimes', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'meta_title' => ['nullable', 'string', 'max:120'],
            'meta_description' => ['nullable', 'string', 'max:255'],
        ];
    }
}
