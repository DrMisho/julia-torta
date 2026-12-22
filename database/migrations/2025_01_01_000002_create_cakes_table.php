<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('cakes', function (Blueprint $table): void {
            $table->id();
            $table->string('cake_name')->unique();
            $table->string('slug')->unique();
            $table->foreignId('category_id')->constrained()->restrictOnDelete();
            $table->decimal('price', 8, 2);
            $table->string('unit', 40)->default('al kg');
            $table->string('servings', 80)->nullable();
            $table->string('thumbnail')->nullable();
            $table->text('description')->nullable();
            $table->string('allergens')->nullable();
            $table->boolean('is_featured')->default(false)->index();
            $table->boolean('is_available')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('meta_title', 120)->nullable();
            $table->string('meta_description', 255)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cakes');
    }
};
