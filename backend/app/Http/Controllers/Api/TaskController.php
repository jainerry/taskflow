<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Models\Task;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

class TaskController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        $tasks = Task::query()
            ->orderByDesc('id')
            ->get();

        return TaskResource::collection($tasks);
    }

    public function store(
        StoreTaskRequest $request
    ): JsonResponse {
        $data = $request->validated();

        $task = new Task($data);

        $task->completed = $request->boolean('completed');

        $task->completed_at = $task->completed
            ? now()
            : null;

        $task->save();

        return (new TaskResource($task->refresh()))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Task $task): TaskResource
    {
        return new TaskResource($task);
    }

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

    public function destroy(Task $task): Response
    {
        $task->delete();

        return response()->noContent();
    }
}