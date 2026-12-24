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
 * @property string $name
 * @property string $slug
 * @property string $title
 * @property string|null $bio
 * @property string|null $avatar_path
 * @property int|null $user_id
 * @property int $sort_order
 * @property bool $is_published
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'slug', 'title', 'bio', 'avatar_path', 'user_id', 'sort_order', 'is_published'])]
class Coach extends Model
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
            'sort_order' => 'integer',
            'is_published' => 'boolean',
        ];
    }

    /**
     * The staff account behind this coach profile, when there is one.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * The classes this coach is credited with teaching.
     */
    public function classes(): HasMany
    {
        return $this->hasMany(GymClass::class, 'coach_id');
    }

    /**
     * The sessions this coach is scheduled to teach.
     */
    public function sessions(): HasMany
    {
        return $this->hasMany(ClassSession::class, 'coach_id');
    }
}
