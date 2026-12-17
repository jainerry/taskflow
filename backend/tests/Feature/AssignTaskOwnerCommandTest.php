<?php

namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class AssignTaskOwnerCommandTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Reproduce the legacy schema that existed
     * before mandatory task ownership.
     */
    protected function setUp(): void
    {
        parent::setUp();

        if (
            DB::connection()->getDriverName() !== 'sqlite'
            || DB::connection()->getDatabaseName() !== ':memory:'
        ) {
            throw new \RuntimeException(
                'Legacy ownership tests require in-memory SQLite.'
            );
        }

        Schema::table('tasks', function (Blueprint $table) {
            $table->unsignedBigInteger('user_id')
                ->nullable()
                ->change();
        });
    }

    public function test_it_rejects_an_invalid_email(): void
    {
        $this->artisan('tasks:assign-owner', [
            'email' => 'invalid-email',
        ])->assertFailed();
    }

    public function test_it_rejects_a_missing_user(): void
    {
        $this->artisan('tasks:assign-owner', [
            'email' => 'missing@example.com',
        ])->assertFailed();
    }

    public function test_dry_run_does_not_modify_tasks(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()->create([
            'user_id' => null,
        ]);

        $this->artisan('tasks:assign-owner', [
            'email' => $user->email,
            '--dry-run' => true,
        ])->assertSuccessful();

        $this->assertNull($task->refresh()->user_id);
    }

    public function test_it_assigns_unowned_tasks(): void
    {
        $user = User::factory()->create();

        Task::factory()->count(3)->create([
            'user_id' => null,
        ]);

        $this->artisan('tasks:assign-owner', [
            'email' => $user->email,
        ])
            ->expectsConfirmation(
                "Assign 3 tasks to {$user->email}?",
                'yes'
            )
            ->assertSuccessful();

        $this->assertSame(3, $user->tasks()->count());

        $this->assertSame(
            0,
            Task::whereNull('user_id')->count()
        );
    }

    public function test_it_preserves_existing_ownership(): void
    {
        $user = User::factory()->create();

        $otherUser = User::factory()->create();

        $ownedTask = Task::factory()->create([
            'user_id' => $otherUser->id,
        ]);

        $unownedTask = Task::factory()->create([
            'user_id' => null,
        ]);

        $this->artisan('tasks:assign-owner', [
            'email' => $user->email,
        ])
            ->expectsConfirmation(
                "Assign 1 tasks to {$user->email}?",
                'yes'
            )
            ->assertSuccessful();

        $this->assertSame(
            $otherUser->id,
            $ownedTask->refresh()->user_id
        );

        $this->assertSame(
            $user->id,
            $unownedTask->refresh()->user_id
        );
    }

    public function test_assignment_can_be_cancelled(): void
    {
        $user = User::factory()->create();

        $task = Task::factory()->create([
            'user_id' => null,
        ]);

        $this->artisan('tasks:assign-owner', [
            'email' => $user->email,
        ])
            ->expectsConfirmation(
                "Assign 1 tasks to {$user->email}?",
                'no'
            )
            ->assertSuccessful();

        $this->assertNull($task->refresh()->user_id);
    }

    public function test_repeated_execution_is_safe(): void
    {
        $user = User::factory()->create();

        Task::factory()->create([
            'user_id' => $user->id,
        ]);

        $this->artisan('tasks:assign-owner', [
            'email' => $user->email,
        ])
            ->expectsOutput('No unassigned tasks found.')
            ->assertSuccessful();

        $this->assertSame(1, $user->tasks()->count());
    }
}
