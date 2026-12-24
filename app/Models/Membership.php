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
 * @property int $user_id
 * @property int $plan_id
 * @property string $status
 * @property float $price
 * @property string $currency
 * @property Carbon $starts_on
 * @property Carbon|null $renews_on
 * @property Carbon|null $ends_on
 * @property bool $auto_renew
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['user_id', 'plan_id', 'status', 'price', 'currency', 'starts_on', 'renews_on', 'ends_on', 'auto_renew'])]
class Membership extends Model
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
            'price' => 'decimal:2',
            'starts_on' => 'date',
            'renews_on' => 'date',
            'ends_on' => 'date',
            'auto_renew' => 'boolean',
        ];
    }

    /**
     * The member this subscription belongs to.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * The plan the membership is billed under.
     */
    public function plan(): BelongsTo
    {
        return $this->belongsTo(Plan::class);
    }

    /**
     * The payments collected for this membership.
     */
    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }
}
