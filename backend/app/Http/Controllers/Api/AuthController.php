<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register a new user.
     */
    public function register(
        RegisterRequest $request
    ): JsonResponse {
        $user = User::create(
            $request->validated()
        );

        Auth::guard('web')->login($user);

        $request->session()->regenerate();

        return response()->json([
            'message' => 'Registration successful.',
            'data' => new UserResource($user),
        ], 201);
    }

    /**
     * Authenticate an existing user.
     */
    public function login(
        LoginRequest $request
    ): JsonResponse {
        $credentials = $request->validated();

        if (!Auth::guard('web')->attempt($credentials)) {
            throw ValidationException::withMessages([
                'email' => [
                    'The provided credentials are incorrect.',
                ],
            ]);
        }

        $request->session()->regenerate();

        return response()->json([
            'message' => 'Login successful.',
            'data' => new UserResource(
                $request->user('web')
            ),
        ], 200);
    }

    /**
     * Retrieve the authenticated user.
     */
    public function user(
        Request $request
    ): UserResource {
        return new UserResource(
            $request->user()
        );
    }

    /**
     * Log out the authenticated user.
     */
    public function logout(
        Request $request
    ): JsonResponse {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return response()->json([
            'message' => 'Logout successful.',
        ], 200);
    }
}