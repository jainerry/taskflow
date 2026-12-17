<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_cannot_list_tasks(): void
    {
        $this->getJson('/api/tasks')
            ->assertUnauthorized();
    }

    public function test_guest_cannot_create_task(): void
    {
        $this->postJson('/api/tasks', [
            'title' => 'Unauthorized task',
            'priority' => 'medium',
        ])->assertUnauthorized();

        $this->assertDatabaseCount('tasks', 0);
    }

    public function test_guest_cannot_view_task(): void
    {
        $task = Task::factory()
            ->for(User::factory())
            ->create();

        $this->getJson("/api/tasks/{$task->id}")
            ->assertUnauthorized();
    }

    public function test_guest_cannot_update_task(): void
    {
        $task = Task::factory()
            ->for(User::factory())
            ->create([
                'title' => 'Original title',
            ]);

        $this->putJson("/api/tasks/{$task->id}", [
            'title' => 'Unauthorized update',
        ])->assertUnauthorized();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'title' => 'Original title',
        ]);
    }

    public function test_guest_cannot_complete_task(): void
    {
        $task = Task::factory()
            ->for(User::factory())
            ->create([
                'completed' => false,
                'completed_at' => null,
            ]);

        $this->patchJson("/api/tasks/{$task->id}", [
            'completed' => true,
        ])->assertUnauthorized();

        $this->assertFalse(
            $task->refresh()->completed
        );
    }

    public function test_guest_cannot_delete_task(): void
    {
        $task = Task::factory()
            ->for(User::factory())
            ->create();

        $this->deleteJson("/api/tasks/{$task->id}")
            ->assertUnauthorized();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
        ]);
    }

    public function test_authenticated_user_can_list_tasks(): void
    {
        $user = User::factory()->create();

        Task::factory()
            ->count(3)
            ->for($user)
            ->create();

        $this->actingAs($user, 'web')
            ->getJson('/api/tasks')
            ->assertOk()
            ->assertJsonCount(3, 'data');
    }
}