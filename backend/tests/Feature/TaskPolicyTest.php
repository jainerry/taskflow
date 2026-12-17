<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use App\Policies\TaskPolicy;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Gate;
use Tests\TestCase;

class TaskPolicyTest extends TestCase
{
    use RefreshDatabase;

    private User $owner;

    private User $otherUser;

    private Task $task;

    protected function setUp(): void
    {
        parent::setUp();

        $this->owner = User::factory()->create();

        $this->otherUser = User::factory()->create();

        $this->task = Task::factory()
            ->for($this->owner)
            ->create();
    }

    public function test_task_policy_is_registered(): void
    {
        $this->assertInstanceOf(
            TaskPolicy::class,
            Gate::getPolicyFor(Task::class)
        );
    }

    public function test_authenticated_user_can_list_tasks(): void
    {
        $this->assertTrue(
            Gate::forUser($this->owner)
                ->allows('viewAny', Task::class)
        );
    }

    public function test_authenticated_user_can_create_tasks(): void
    {
        $this->assertTrue(
            Gate::forUser($this->owner)
                ->allows('create', Task::class)
        );
    }

    public function test_owner_can_view_task(): void
    {
        $this->assertTrue(
            Gate::forUser($this->owner)
                ->allows('view', $this->task)
        );
    }

    public function test_owner_can_update_task(): void
    {
        $this->assertTrue(
            Gate::forUser($this->owner)
                ->allows('update', $this->task)
        );
    }

    public function test_owner_can_delete_task(): void
    {
        $this->assertTrue(
            Gate::forUser($this->owner)
                ->allows('delete', $this->task)
        );
    }

    public function test_other_user_cannot_view_task(): void
    {
        $response = Gate::forUser($this->otherUser)
            ->inspect('view', $this->task);

        $this->assertTrue($response->denied());

        $this->assertSame(404, $response->status());
    }

    public function test_other_user_cannot_update_task(): void
    {
        $response = Gate::forUser($this->otherUser)
            ->inspect('update', $this->task);

        $this->assertTrue($response->denied());

        $this->assertSame(404, $response->status());
    }

    public function test_other_user_cannot_delete_task(): void
    {
        $response = Gate::forUser($this->otherUser)
            ->inspect('delete', $this->task);

        $this->assertTrue($response->denied());

        $this->assertSame(404, $response->status());
    }
}
