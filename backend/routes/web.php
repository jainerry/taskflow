<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::prefix('api')->group(function () {

    Route::middleware('guest')->group(function () {

        Route::post('/register', [
            AuthController::class,
            'register',
        ])->middleware('throttle:5,1');

        Route::post('/login', [
            AuthController::class,
            'login',
        ])->middleware('throttle:5,1');

    });

    Route::post('/logout', [
        AuthController::class,
        'logout',
    ])->middleware('auth:web');

});