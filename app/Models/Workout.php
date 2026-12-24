<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $user_id
 * @property int|null $class_booking_id
 * @property string $title
 * @property Carbon $performed_at
 * @property int $duration_minutes
 * @property int|null $calories_burned
 * @property float|null $volume_kg
 * @property float|null $max_weight_kg
 * @property string|null $notes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'user_id',
    'class_booking_id',
    'title',
    'performed_at',
    'duration_minutes',
    'calories_burned',
    'volume_kg',
    'max_weight_kg',
    'notes',
])]
class Workout extends Model
{
    use HasFactory;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'performed_at' => 'datetime',
            'duration_minutes' => 'integer',
            'calories_burned' => 'integer',
            'volume_kg' => 'decimal:2',
            'max_weight_kg' => 'decimal:2',
        ];
    }

    /**
     * The member who trained.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * The class booking this workout came from, when it was a class.
     */
    public function booking(): BelongsTo
    {
        return $this->belongsTo(ClassBooking::class);
    }
}
