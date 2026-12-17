<?php

namespace App\Http\Requests;

use App\Models\Task;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Gate;

class StoreTaskRequest extends FormRequest
{
    /**
     * Determine whether the user can create tasks.
     */
    public function authorize(): bool
    {
        return Gate::allows('create', Task::class);
    }

    /**
     * Get the validation rules.
     */
    public function rules(): array
    {
        return [
            'user_id' => ['missing'],

            'title' => [
                'required',
                'string',
                'max:255',
            ],

            'description' => [
                'nullable',
                'string',
                'max:10000',
            ],

            'completed' => [
                'sometimes',
                'boolean',
            ],

            'priority' => [
                'sometimes',
                'in:low,medium,high',
            ],

            'due_date' => [
                'nullable',
                'date_format:Y-m-d',
            ],
        ];
    }
}