<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = (string) env('ADMIN_EMAIL', 'admin@latortadijulia.it');
        $password = (string) env('ADMIN_PASSWORD', '');

        if ($password === '') {
            if (app()->isProduction()) {
                throw new \RuntimeException('ADMIN_PASSWORD must be configured in .env before seeding production.');
            }
            $password = 'ChangeMe!2026';
            $this->command?->warn("ADMIN_PASSWORD not set in .env — seeded local admin ({$email}) with temporary dev password. Update ADMIN_PASSWORD in .env immediately.");
        }

        User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => (string) env('ADMIN_NAME', 'Julia Admin'),
                'password' => Hash::make($password),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );
    }
}
