<?php

use App\Http\Controllers\Api\ApiAuthController;
use App\Http\Controllers\Api\TechnicianJobController;
use Illuminate\Support\Facades\Route;

// Public Mobile API Endpoints
Route::get('/health', function () {
    return response()->json([
        'status' => 'online',
        'service' => 'TradeGrid Mobile API',
        'version' => '1.0.0',
        'timestamp' => now()->toIso8601String(),
    ]);
});

Route::post('/login', [ApiAuthController::class, 'login']);

// Protected Mobile Endpoints (Requires Bearer Sanctum Token)
Route::middleware('auth:sanctum')->group(function () {
    // User Profile & Device Tokens
    Route::get('/user', [ApiAuthController::class, 'user']);
    Route::post('/user/fcm-token', [ApiAuthController::class, 'updateFcmToken']);
    Route::post('/logout', [ApiAuthController::class, 'logout']);

    // Technician Jobs & Field Execution
    Route::get('/technician/jobs', [TechnicianJobController::class, 'index']);
    Route::get('/technician/jobs/{id}', [TechnicianJobController::class, 'show']);
    Route::patch('/technician/jobs/{id}/status', [TechnicianJobController::class, 'updateStatus']);
    Route::post('/technician/jobs/{id}/attachments', [TechnicianJobController::class, 'uploadAttachment']);
    Route::post('/technician/jobs/{id}/time-log', [TechnicianJobController::class, 'logTime']);

    // Van Stock & Parts Billing (100% Protected Wages)
    Route::get('/technician/inventory', [TechnicianJobController::class, 'getInventory']);
    Route::post('/technician/jobs/{id}/parts', [TechnicianJobController::class, 'addPart']);
    Route::delete('/technician/jobs/{id}/parts/{partId}', [TechnicianJobController::class, 'removePart']);

    // Timesheets & Wage Earnings Breakdown
    Route::get('/technician/timesheets', [TechnicianJobController::class, 'getTimesheets']);

    // Live GPS Location Tracking
    Route::post('/technician/location', [TechnicianJobController::class, 'updateLocation']);
});
