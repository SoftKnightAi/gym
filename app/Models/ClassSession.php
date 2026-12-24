<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $class_id
 * @property int|null $coach_id
 * @property Carbon $starts_at
 * @property Carbon $ends_at
 * @property int $capacity
 * @property string|null $location
 * @property string $status
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['class_id', 'coach_id', 'starts_at', 'ends_at', 'capacity', 'location', 'status'])]
class ClassSession extends Model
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
            'starts_at' => 'datetime',
            'ends_at' => 'datetime',
            'capacity' => 'integer',
        ];
    }

    /**
     * The class this session is an occurrence of.
     */
    public function gymClass(): BelongsTo
    {
        return $this->belongsTo(GymClass::class, 'class_id');
    }

    /**
     * The coach teaching this session.
     */
    public function coach(): BelongsTo
    {
        return $this->belongsTo(Coach::class);
    }

    /**
     * Every booking made for this session.
     */
    public function bookings(): HasMany
    {
        return $this->hasMany(ClassBooking::class);
    }

    /**
     * The members holding a seat right now.
     */
    public function confirmedBookings(): HasMany
    {
        return $this->bookings()->whereIn('status', ['booked', 'attended']);
    }

    /**
     * The members waiting for a seat to open.
     */
    public function waitlist(): HasMany
    {
        return $this->bookings()->where('status', 'waitlisted')->orderBy('waitlist_position');
    }

    /**
     * The doors check-ins recorded against this session.
     */
    public function checkIns(): HasMany
    {
        return $this->hasMany(CheckIn::class);
    }

    /**
     * The seats still available, ignoring the waitlist.
     */
    public function spotsLeft(): int
    {
        return max(0, $this->capacity - $this->confirmedBookings()->count());
    }
}
