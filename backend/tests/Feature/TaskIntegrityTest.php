<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskIntegrityTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    private User $otherUser;

    protected function setUp(): void
    {
        parent::setUp();

        $this->owner = User::factory()->create();

        $this->otherUser = User::factory()->create();

        $this->actingAs($this->owner, 'web');
    }

    public function test_new_task_is_pending_by_default(): void
    {
        $response = $this->postJson('/api/tasks', [
            'title' => 'New pending task',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.completed', false)
            ->assertJsonPath('data.completed_at', null);

        $this->assertDatabaseHas('tasks', [
            'title' => 'New pending task',
            'completed' => false,
            'completed_at' => null,
            'user_id' => $this->owner->id,
        ]);
    }

    public function test_completed_task_has_completion_timestamp(): void
    {
        $response = $this->postJson('/api/tasks', [
            'title' => 'Already completed task',
            'completed' => true,
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.completed', true);

        $task = Task::findOrFail(
            $response->json('data.id')
        );

        $this->assertNotNull($task->completed_at);
    }

    public function test_reopening_task_clears_completion_timestamp(): void
    {
        $task = Task::factory()
            ->for($this->owner)
            ->create([
                'completed' => true,
                'completed_at' => now(),
            ]);

        $this->patchJson("/api/tasks/{$task->id}", [
            'completed' => false,
        ])
            ->assertOk()
            ->assertJsonPath('data.completed', false)
            ->assertJsonPath('data.completed_at', null);

        $task->refresh();

        $this->assertFalse($task->completed);

        $this->assertNull($task->completed_at);
    }

    public function test_editing_completed_task_preserves_timestamp(): void
    {
        $task = Task::factory()
            ->for($this->owner)
            ->create([
                'completed' => true,
                'completed_at' => now()->subDay(),
            ]);

        $originalTimestamp = $task->refresh()
            ->completed_at
            ->toDateTimeString();

        $this->patchJson("/api/tasks/{$task->id}", [
            'title' => 'Updated completed task',
        ])->assertOk();

        $task->refresh();

        $this->assertTrue($task->completed);

        $this->assertSame(
            $originalTimestamp,
            $task->completed_at->toDateTimeString()
        );
    }

    public function test_repeated_completion_preserves_timestamp(): void
    {
        $task = Task::factory()
            ->for($this->owner)
            ->create([
                'completed' => true,
                'completed_at' => now()->subDay(),
            ]);

        $originalTimestamp = $task->refresh()
            ->completed_at
            ->toDateTimeString();

        $this->patchJson("/api/tasks/{$task->id}", [
            'completed' => true,
        ])->assertOk();

        $this->assertSame(
            $originalTimestamp,
            $task->refresh()
                ->completed_at
                ->toDateTimeString()
        );
    }

    public function test_recompleted_task_gets_new_timestamp(): void
    {
        $this->freezeSecond();

        $task = Task::factory()
            ->for($this->owner)
            ->create([
                'completed' => true,
                'completed_at' => now(),
            ]);

        $originalTimestamp = $task->refresh()
            ->completed_at;

        $this->patchJson("/api/tasks/{$task->id}", [
            'completed' => false,
        ])->assertOk();

        $this->travel(2)->hours();

        $this->patchJson("/api/tasks/{$task->id}", [
            'completed' => true,
        ])->assertOk();

        $task->refresh();

        $this->assertTrue(
            $task->completed_at->greaterThan(
                $originalTimestamp
            )
        );

        $this->travelBack();
    }

    public function test_task_response_does_not_expose_owner_details(): void
    {
        $task = Task::factory()
            ->for($this->owner)
            ->create();

        $this->getJson("/api/tasks/{$task->id}")
            ->assertOk()
            ->assertJsonMissingPath('data.user_id')
            ->assertJsonMissingPath('data.user')
            ->assertJsonMissingPath('data.email')
            ->assertJsonMissingPath('data.password');
    }

    public function test_invalid_foreign_task_update_returns_not_found(): void
    {
        $task = Task::factory()
            ->for($this->otherUser)
            ->create([
                'title' => 'Private task',
            ]);

        $this->patchJson("/api/tasks/{$task->id}", [
            'title' => '',
        ])->assertNotFound();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'title' => 'Private task',
            'user_id' => $this->otherUser->id,
        ]);
    }

    public function test_other_user_cannot_complete_private_task(): void
    {
        $task = Task::factory()
            ->for($this->otherUser)
            ->create([
                'completed' => false,
                'completed_at' => null,
            ]);

        $this->patchJson("/api/tasks/{$task->id}", [
            'completed' => true,
        ])->assertNotFound();

        $task->refresh();

        $this->assertFalse($task->completed);

        $this->assertNull($task->completed_at);
    }

    public function test_updating_task_preserves_ownership(): void
    {
        $task = Task::factory()
            ->for($this->owner)
            ->create();

        $this->patchJson("/api/tasks/{$task->id}", [
            'title' => 'Updated task',
            'priority' => 'high',
            'description' => 'Updated description',
        ])->assertOk();

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'user_id' => $this->owner->id,
            'priority' => 'high',
        ]);
    }
}
