<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property float $price
 * @property string $currency
 * @property string $billing_interval
 * @property int $trial_days
 * @property int|null $classes_per_week
 * @property int $pt_sessions_per_month
 * @property int $guest_passes_per_month
 * @property bool $priority_booking
 * @property array<int, string> $features
 * @property bool $featured
 * @property bool $is_active
 * @property int $sort_order
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable([
    'name',
    'slug',
    'price',
    'currency',
    'billing_interval',
    'trial_days',
    'classes_per_week',
    'pt_sessions_per_month',
    'guest_passes_per_month',
    'priority_booking',
    'features',
    'featured',
    'is_active',
    'sort_order',
])]
class Plan extends Model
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
            'trial_days' => 'integer',
            'classes_per_week' => 'integer',
            'pt_sessions_per_month' => 'integer',
            'guest_passes_per_month' => 'integer',
            'priority_booking' => 'boolean',
            'features' => 'array',
            'featured' => 'boolean',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    /**
     * The memberships sold under this plan.
     */
    public function memberships(): HasMany
    {
        return $this->hasMany(Membership::class);
    }
}
