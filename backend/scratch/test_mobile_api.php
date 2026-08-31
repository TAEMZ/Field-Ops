<?php

require __DIR__ . '/../vendor/autoload.php';
$app = require_once __DIR__ . '/../bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;

$tech = User::where('role', 'technician')->first();

if (!$tech) {
    echo "No technician found!\n";
    exit(1);
}

echo "Technician found: {$tech->name} ({$tech->email})\n";

// Generate test sanctum token
$token = $tech->createToken('MobileTestToken')->plainTextToken;
echo "Token generated: " . substr($token, 0, 10) . "...\n";

// Test HTTP Client directly via Laravel Kernel
$request = Illuminate\Http\Request::create('/api/technician/jobs', 'GET');
$request->headers->set('Authorization', 'Bearer ' . $token);
$request->headers->set('Accept', 'application/json');

$response = $app->handle($request);
echo "GET /api/technician/jobs Status: " . $response->getStatusCode() . "\n";
echo "Response snippet: " . substr($response->getContent(), 0, 150) . "...\n\n";

$request2 = Illuminate\Http\Request::create('/api/technician/timesheets', 'GET');
$request2->headers->set('Authorization', 'Bearer ' . $token);
$request2->headers->set('Accept', 'application/json');

$response2 = $app->handle($request2);
echo "GET /api/technician/timesheets Status: " . $response2->getStatusCode() . "\n";
echo "Timesheet summary: " . substr($response2->getContent(), 0, 180) . "...\n";
