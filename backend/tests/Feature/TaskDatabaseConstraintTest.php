<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Database\Seeders\TaskSeeder;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskDatabaseConstraintTest extends TestCase
{
    use RefreshDatabase;

    public function test_factory_automatically_assigns_owner(): void
    {
        $task = Task::factory()->create();

        $this->assertNotNull($task->user_id);

        $this->assertInstanceOf(
            User::class,
            $task->user
        );
    }

    public function test_factory_accepts_existing_owner(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()
            ->for($user)
            ->create();

        $this->assertSame(
            $user->id,
            $task->user_id
        );

        $this->assertDatabaseCount('users', 1);
    }

    public function test_task_cannot_have_null_owner(): void
    {
        $this->expectException(QueryException::class);

        $this->expectExceptionMessage(
            'NOT NULL constraint failed: tasks.user_id'
        );

        Task::factory()->create([
            'user_id' => null,
        ]);
    }

    public function test_task_cannot_have_nonexistent_owner(): void
    {
        $this->expectException(QueryException::class);

        $this->expectExceptionMessage(
            'FOREIGN KEY constraint failed'
        );

        Task::factory()->create([
            'user_id' => 999999,
        ]);
    }

    public function test_user_with_tasks_cannot_be_deleted(): void
    {
        $user = User::factory()->create();

        Task::factory()
            ->for($user)
            ->create();

        $this->expectException(QueryException::class);

        $this->expectExceptionMessage(
            'FOREIGN KEY constraint failed'
        );

        $user->delete();
    }

    public function test_pending_factory_state(): void
    {
        $task = Task::factory()
            ->pending()
            ->create();

        $this->assertFalse($task->completed);

        $this->assertNull($task->completed_at);
    }

    public function test_completed_factory_state(): void
    {
        $task = Task::factory()
            ->completed()
            ->create();

        $this->assertTrue($task->completed);

        $this->assertNotNull($task->completed_at);
    }

    public function test_seeder_creates_tasks_for_one_owner(): void
    {
        $this->seed(TaskSeeder::class);

        $this->assertDatabaseCount('users', 1);

        $this->assertDatabaseCount('tasks', 20);

        $user = User::where(
            'email',
            'test@example.com'
        )->firstOrFail();

        $this->assertSame(
            20,
            $user->tasks()->count()
        );

        $this->assertSame(
            12,
            $user->tasks()
                ->where('completed', false)
                ->count()
        );

        $this->assertSame(
            8,
            $user->tasks()
                ->where('completed', true)
                ->count()
        );
    }

    public function test_seeder_does_not_duplicate_tasks(): void
    {
        $this->seed(TaskSeeder::class);

        $this->seed(TaskSeeder::class);

        $this->assertDatabaseCount('users', 1);

        $this->assertDatabaseCount('tasks', 20);
    }
}
