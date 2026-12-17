<?php

namespace App\Console\Commands;

use App\Models\Task;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use RuntimeException;
use Throwable;

class AssignTaskOwner extends Command
{
    /**
     * The name and signature of the console command.
     */
    protected $signature = 'tasks:assign-owner
                            {email : Email of the task owner}
                            {--dry-run : Preview changes without saving}';

    /**
     * The console command description.
     */
    protected $description =
        'Assign unowned tasks to an existing user';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $email = trim((string) $this->argument('email'));

        $dryRun = $this->option('dry-run');

        // Validate the email address.
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $this->error('Please provide a valid email address.');

            return self::FAILURE;
        }

        // Find the intended owner.
        $user = User::where('email', $email)->first();

        if (!$user) {
            $this->error("User not found: {$email}");

            return self::FAILURE;
        }

        // Collect only currently unassigned tasks.
        $taskIds = Task::whereNull('user_id')
            ->orderBy('id')
            ->pluck('id');

        $taskCount = $taskIds->count();

        // Display the assignment summary.
        $this->newLine();

        $this->info('Task Ownership Assignment');

        $this->table(
            ['Property', 'Value'],
            [
                ['User ID', $user->id],
                ['Name', $user->name],
                ['Email', $user->email],
                ['Unassigned tasks', $taskCount],
                ['Mode', $dryRun ? 'Dry Run' : 'Live'],
            ]
        );

        // Stop when there are no tasks to assign.
        if ($taskCount === 0) {
            $this->info('No unassigned tasks found.');

            return self::SUCCESS;
        }

        // Preview without modifying the database.
        if ($dryRun) {
            $this->warn('Dry run completed.');

            $this->line('No database changes were made.');

            return self::SUCCESS;
        }

        // Ask for confirmation.
        if (!$this->confirm(
            "Assign {$taskCount} tasks to {$user->email}?",
            false
        )) {
            $this->warn('Task assignment cancelled.');

            return self::SUCCESS;
        }

        try {
            $assignedCount = DB::transaction(
                function () use ($user, $taskIds, $taskCount) {
                    // Verify that the selected user still exists.
                    User::whereKey($user->id)
                        ->where('email', $user->email)
                        ->lockForUpdate()
                        ->firstOrFail();

                    // Update only the tasks reviewed earlier.
                    $updated = DB::table('tasks')
                        ->whereIn('id', $taskIds)
                        ->whereNull('user_id')
                        ->update([
                            'user_id' => $user->id,
                        ]);

                    if ($updated !== $taskCount) {
                        throw new RuntimeException(
                            'Task ownership changed. Run the preview again.'
                        );
                    }

                    return $updated;
                }
            );

            $this->newLine();

            $this->info(
                "Successfully assigned {$assignedCount} tasks."
            );

            $this->line("Owner: {$user->email}");

            return self::SUCCESS;
        } catch (Throwable $exception) {
            report($exception);

            $this->error('Task assignment failed.');

            $this->line($exception->getMessage());

            return self::FAILURE;
        }
    }
}