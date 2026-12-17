<?php

namespace App\Policies;

use App\Models\Task;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class TaskPolicy
{
    /**
     * Determine whether the user can list tasks.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can view a task.
     */
    public function view(
        User $user,
        Task $task
    ): Response {
        return $this->checkOwnership($user, $task);
    }

    /**
     * Determine whether the user can create tasks.
     */
    public function create(User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can update a task.
     */
    public function update(
        User $user,
        Task $task
    ): Response {
        return $this->checkOwnership($user, $task);
    }

    /**
     * Determine whether the user can delete a task.
     */
    public function delete(
        User $user,
        Task $task
    ): Response {
        return $this->checkOwnership($user, $task);
    }

    /**
     * Verify task ownership.
     */
    private function checkOwnership(
        User $user,
        Task $task
    ): Response {
        return (int) $user->id === (int) $task->user_id
            ? Response::allow()
            : Response::denyAsNotFound();
    }
}