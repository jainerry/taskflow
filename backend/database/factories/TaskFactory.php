<?php

namespace Database\Factories;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Task>
 */
class TaskFactory extends Factory
{
    protected $model = Task::class;

    public function definition(): array
    {
        $completed = fake()->boolean(40);

        return [
            'user_id' => User::factory(),

            'title' => fake()->sentence(5),

            'description' => fake()->paragraph(),

            'completed' => $completed,

            'priority' => fake()->randomElement([
                'low',
                'medium',
                'high',
            ]),

            'due_date' => fake()->dateTimeBetween(
                '-7 days',
                '+30 days'
            ),

            'completed_at' => $completed
                ? now()
                : null,
        ];
    }

    /**
     * Generate a completed task.
     */
    public function completed(): static
    {
        return $this->state(fn () => [
            'completed' => true,
            'completed_at' => now(),
        ]);
    }

    /**
     * Generate a pending task.
     */
    public function pending(): static
    {
        return $this->state(fn () => [
            'completed' => false,
            'completed_at' => null,
        ]);
    }
}
