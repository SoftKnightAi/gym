<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('plans', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->decimal('price', 8, 2);
            $table->char('currency', 3)->default('USD');
            $table->enum('billing_interval', ['month', 'year'])->default('month');
            $table->unsignedSmallInteger('trial_days')->default(0);
            $table->unsignedTinyInteger('classes_per_week')->nullable()->comment('Null means unlimited.');
            $table->unsignedTinyInteger('pt_sessions_per_month')->default(0);
            $table->unsignedTinyInteger('guest_passes_per_month')->default(0);
            $table->boolean('priority_booking')->default(false);
            $table->json('features');
            $table->boolean('featured')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedTinyInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index(['is_active', 'sort_order']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('plans');
    }
};
