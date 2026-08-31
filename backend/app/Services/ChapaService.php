<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class ChapaService
{
    protected string $secretKey;
    protected string $publicKey;
    protected string $baseUrl;

    public function __construct()
    {
        $this->secretKey = config('services.chapa.secret_key', env('CHAPA_SECRET_KEY'));
        $this->publicKey = config('services.chapa.public_key', env('CHAPA_PUBLIC_KEY'));
        $this->baseUrl = config('services.chapa.base_url', env('CHAPA_BASE_URL', 'https://api.chapa.co/v1'));
    }

    /**
     * Initialize payment transaction with Chapa.
     * Returns the hosted checkout URL.
     */
    public function initializePayment(array $data): array
    {
        $response = Http::withoutVerifying()->withHeaders([
            'Authorization' => 'Bearer ' . $this->secretKey,
            'Content-Type' => 'application/json',
        ])->post($this->baseUrl . '/transaction/initialize', [
            'amount' => (string) $data['amount'],
            'currency' => $data['currency'] ?? 'ETB',
            'email' => $data['email'],
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'] ?? 'User',
            'tx_ref' => $data['tx_ref'],
            'callback_url' => $data['callback_url'] ?? null,
            'return_url' => $data['return_url'],
            'customization' => [
                'title' => 'FieldOps', // Chapa enforces max 16 chars
                'description' => 'SaaS Plan',
            ],
        ]);

        if ($response->successful()) {
            return [
                'status' => 'success',
                'data' => $response->json('data'),
                'checkout_url' => $response->json('data.checkout_url'),
            ];
        }

        Log::error('Chapa Payment Initialization Failed', [
            'status' => $response->status(),
            'response' => $response->json(),
        ]);

        return [
            'status' => 'error',
            'message' => $response->json('message') ?? 'Failed to initialize transaction with Chapa.',
        ];
    }

    /**
     * Verify payment status using tx_ref.
     */
    public function verifyPayment(string $txRef): array
    {
        $response = Http::withoutVerifying()->withHeaders([
            'Authorization' => 'Bearer ' . $this->secretKey,
        ])->get($this->baseUrl . '/transaction/verify/' . $txRef);

        if ($response->successful() && $response->json('status') === 'success') {
            return [
                'status' => 'success',
                'data' => $response->json('data'),
            ];
        }

        return [
            'status' => 'error',
            'message' => $response->json('message') ?? 'Payment verification failed.',
        ];
    }
}
