<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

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