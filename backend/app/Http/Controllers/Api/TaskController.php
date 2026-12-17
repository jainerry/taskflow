<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

class TaskController extends Controller
{
    /**
     * Retrieve the authenticated user's tasks.
     */
    public function index(
        Request $request
    ): AnonymousResourceCollection {
        $tasks = $request->user()
            ->tasks()
            ->orderByDesc('id')
            ->get();

        return TaskResource::collection($tasks);
    }

    /**
     * Create a task for the authenticated user.
     */
    public function store(
        StoreTaskRequest $request
    ): JsonResponse {
        $data = $request->validated();

        $task = new Task($data);

        $task->completed = $request->boolean('completed');

        $task->completed_at = $task->completed
            ? now()
            : null;

        $request->user()
            ->tasks()
            ->save($task);

        return (new TaskResource($task->refresh()))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Retrieve a task belonging to the authenticated user.
     */
    public function show(
        Request $request,
        Task $task
    ): TaskResource {
        $this->ensureOwner($request, $task);

        return new TaskResource($task);
    }

    /**
     * Update an existing task.
     */
    public function update(
        UpdateTaskRequest $request,
        Task $task
    ): TaskResource {
        $this->ensureOwner($request, $task);

        $data = $request->validated();

        if (array_key_exists('completed', $data)) {
            $completed = $request->boolean('completed');

            $task->completed_at = $completed
                ? ($task->completed_at ?? now())
                : null;
        }

        $task->fill($data);

        $task->save();

        return new TaskResource($task->refresh());
    }

    /**
     * Delete an existing task.
     */
    public function destroy(
        Request $request,
        Task $task
    ): Response {
        $this->ensureOwner($request, $task);

        $task->delete();

        return response()->noContent();
    }

    /**
     * Verify that the authenticated user owns the task.
     */
    private function ensureOwner(
        Request $request,
        Task $task
    ): void {
        abort_unless(
            (int) $task->user_id === (int) $request->user()->id,
            404
        );
    }
}