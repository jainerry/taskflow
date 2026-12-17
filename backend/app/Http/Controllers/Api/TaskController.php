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
use Illuminate\Support\Facades\Gate;

class TaskController extends Controller
{
    /**
     * Retrieve the authenticated user's tasks.
     */
    public function index(
        Request $request
    ): AnonymousResourceCollection {
        Gate::authorize('viewAny', Task::class);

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
     * Retrieve an individual task.
     */
    public function show(Task $task): TaskResource
    {
        Gate::authorize('view', $task);

        return new TaskResource($task);
    }

    /**
     * Update an existing task.
     */
    public function update(
        UpdateTaskRequest $request,
        Task $task
    ): TaskResource {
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
    public function destroy(Task $task): Response
    {
        Gate::authorize('delete', $task);

        $task->delete();

        return response()->noContent();
    }
}