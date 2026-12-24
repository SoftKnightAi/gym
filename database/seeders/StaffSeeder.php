<?php

namespace Database\Seeders;

use App\Models\Coach;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class StaffSeeder extends Seeder
{
    /**
     * Seed the accounts that can open the staff console, and link the
     * Marcus Vale coach profile to its login.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@ironhaus.fit'],
            [
                'name' => 'Ironhaus Admin',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'role' => 'admin',
            ],
        );

        $marcus = User::updateOrCreate(
            ['email' => 'marcus@ironhaus.fit'],
            [
                'name' => 'Marcus Vale',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'role' => 'coach',
            ],
        );

        Coach::query()->where('slug', 'marcus-vale')->update(['user_id' => $marcus->id]);
    }
}
