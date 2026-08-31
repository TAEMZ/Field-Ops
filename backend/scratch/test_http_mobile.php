<?php

$postData = json_encode([
    'email' => 'marcus@apexservices.io',
    'password' => 'password123',
]);

$options = [
    'http' => [
        'method'  => 'POST',
        'header'  => "Content-Type: application/json\r\nAccept: application/json\r\n",
        'content' => $postData,
        'ignore_errors' => true,
    ],
];

$context = stream_context_create($options);
$response = file_get_contents('http://127.0.0.1:8000/api/login', false, $context);
$data = json_decode($response, true);

echo "Login status: " . ($data['status'] ?? 'unknown') . "\n";
echo "Technician Name: " . ($data['user']['name'] ?? 'N/A') . "\n";
$token = $data['token'] ?? null;

if ($token) {
    echo "Sanctum Token received: " . substr($token, 0, 15) . "...\n";

    // Test GET /api/technician/jobs
    $getOptions = [
        'http' => [
            'method' => 'GET',
            'header' => "Authorization: Bearer {$token}\r\nAccept: application/json\r\n",
            'ignore_errors' => true,
        ],
    ];
    $jobsRes = file_get_contents('http://127.0.0.1:8000/api/technician/jobs', false, stream_context_create($getOptions));
    $jobsData = json_decode($jobsRes, true);
    echo "Jobs found: " . ($jobsData['count'] ?? 0) . "\n";

    // Test GET /api/technician/timesheets
    $timesheetsRes = file_get_contents('http://127.0.0.1:8000/api/technician/timesheets', false, stream_context_create($getOptions));
    $timesheetData = json_decode($timesheetsRes, true);
    echo "Timesheets summary total earnings: $" . ($timesheetData['summary']['total_earned_pay'] ?? 0) . "\n";
}
