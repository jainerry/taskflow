<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Gate;

class UpdateTaskRequest extends FormRequest
{
    /**
     * Determine whether the user can update the task.
     */
    public function authorize(): bool
    {
        Gate::authorize(
            'update',
            $this->route('task')
        );

        return true;
    }

    /**
     * Get the validation rules.
     */
    public function rules(): array
    {
        return [
            'user_id' => ['missing'],

            'title' => [
                'sometimes',
                'required',
                'string',
                'max:255',
            ],

            'description' => [
                'sometimes',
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
                'sometimes',
                'nullable',
                'date_format:Y-m-d',
            ],
        ];
    }
}