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
        Schema::create('workouts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('class_booking_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title');
            $table->dateTime('performed_at');
            $table->unsignedSmallInteger('duration_minutes');
            $table->unsignedSmallInteger('calories_burned')->nullable();
            $table->decimal('volume_kg', 10, 2)->nullable()->comment('Total lifted volume, used for strength sessions.');
            $table->decimal('max_weight_kg', 7, 2)->nullable()->comment('Heaviest single lift, used for personal records.');
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'performed_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('workouts');
    }
};
