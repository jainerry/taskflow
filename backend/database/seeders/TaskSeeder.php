<?php

namespace Database\Seeders;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class TaskSeeder extends Seeder
{
    public function run(): void
    {
        if (! app()->environment(['local', 'testing'])) {
            throw new RuntimeException(
                'TaskSeeder is restricted to local and testing environments.'
            );
        }

        $user = User::where(
            'email',
            'test@example.com'
        )->first();

        if (! $user) {
            $user = User::factory()->create([
                'name' => 'Test User',
                'email' => 'test@example.com',
            ]);
        }

        if ($user->tasks()->exists()) {
            $this->command?->info(
                'Demo user already has tasks. Seeding skipped.'
            );

            return;
        }

        Task::factory()
            ->for($user)
            ->pending()
            ->count(12)
            ->create();

        Task::factory()
            ->for($user)
            ->completed()
            ->count(8)
            ->create();

        $this->command?->info(
            'Successfully created 20 demo tasks.'
        );
    }
}
