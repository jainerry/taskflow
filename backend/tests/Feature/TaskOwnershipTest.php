<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskOwnershipTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_only_sees_own_tasks(): void
    {
        $user = User::factory()->create();

        $otherUser = User::factory()->create();

        $ownTask = Task::factory()
            ->for($user)
            ->create();

        $otherTask = Task::factory()
            ->for($otherUser)
            ->create();

        $this->actingAs($user, 'web')
            ->getJson('/api/tasks')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.id', $ownTask->id)
            ->assertJsonMissing([
                'id' => $otherTask->id,
            ]);
    }

    public function test_new_user_has_an_empty_task_list(): void
    {
        $user = User::factory()->create();

        Task::factory()
            ->count(3)
            ->for(User::factory())
            ->create();

        $this->actingAs($user, 'web')
            ->getJson('/api/tasks')
            ->assertOk()
            ->assertJsonCount(0, 'data');
    }

    public function test_created_task_belongs_to_authenticated_user(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user, 'web')
            ->postJson('/api/tasks', [
                'title' => 'Learn Laravel',
                'priority' => 'high',
            ])
            ->assertCreated();

        $this->assertDatabaseHas('tasks', [
            'title' => 'Learn Laravel',
            'user_id' => $user->id,
            'priority' => 'high',
        ]);
    }

    public function test_user_can_view_own_task(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()
            ->for($user)
            ->create();

        $this->actingAs($user, 'web')
            ->getJson("/api/tasks/{$task->id}")
            ->assertOk()
            ->assertJsonPath('data.id', $task->id);
    }

    public function test_user_can_update_own_task(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()
            ->for($user)
            ->create();

        $this->actingAs($user, 'web')
            ->patchJson("/api/tasks/{$task->id}", [
                'title' => 'Updated task',
            ])
            ->assertOk();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'title' => 'Updated task',
            'user_id' => $user->id,
        ]);
    }

    public function test_user_can_complete_own_task(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()
            ->for($user)
            ->create([
                'completed' => false,
                'completed_at' => null,
            ]);

        $this->actingAs($user, 'web')
            ->patchJson("/api/tasks/{$task->id}", [
                'completed' => true,
            ])
            ->assertOk();

        $task->refresh();

        $this->assertTrue($task->completed);

        $this->assertNotNull($task->completed_at);
    }

    public function test_user_can_delete_own_task(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()
            ->for($user)
            ->create();

        $this->actingAs($user, 'web')
            ->deleteJson("/api/tasks/{$task->id}")
            ->assertNoContent();

        $this->assertDatabaseMissing('tasks', [
            'id' => $task->id,
        ]);
    }

    public function test_user_cannot_supply_owner_when_creating_task(): void
    {
        $user = User::factory()->create();

        $otherUser = User::factory()->create();

        $this->actingAs($user, 'web')
            ->postJson('/api/tasks', [
                'title' => 'Invalid ownership',
                'user_id' => $otherUser->id,
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('user_id');

        $this->assertDatabaseCount('tasks', 0);
    }

    public function test_user_cannot_transfer_task_ownership(): void
    {
        $user = User::factory()->create();

        $otherUser = User::factory()->create();

        $task = Task::factory()
            ->for($user)
            ->create();

        $this->actingAs($user, 'web')
            ->patchJson("/api/tasks/{$task->id}", [
                'user_id' => $otherUser->id,
            ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('user_id');

        $this->assertSame(
            $user->id,
            $task->refresh()->user_id
        );
    }

    public function test_user_cannot_access_another_users_task(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()
            ->for(User::factory())
            ->create([
                'title' => 'Private task',
            ]);

        $this->actingAs($user, 'web');

        $this->getJson("/api/tasks/{$task->id}")
            ->assertNotFound();

        $this->patchJson("/api/tasks/{$task->id}", [
            'title' => 'Unauthorized change',
        ])->assertNotFound();

        $this->deleteJson("/api/tasks/{$task->id}")
            ->assertNotFound();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'title' => 'Private task',
        ]);
    }
}