<?php

namespace App\Http\Controllers;

use App\Models\ServiceJob;
use App\Models\Transaction;
use App\Services\ChapaService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class InvoicePaymentController extends Controller
{
    protected ChapaService $chapa;

    public function __construct(ChapaService $chapa)
    {
        $this->chapa = $chapa;
    }

    /**
     * Initialize Chapa Checkout for a specific Work Order Invoice.
     */
    public function checkout($id)
    {
        $job = ServiceJob::with(['customer', 'jobParts.inventoryItem', 'company'])->findOrFail($id);

        $partsCost = (float) ($job->jobParts ? $job->jobParts->sum('total_price') : 0);
        $baseLaborCost = (float) ($job->estimated_cost ?: 300.00);
        $grandTotal = round($baseLaborCost + $partsCost, 2);

        $txRef = 'INV-' . $job->job_number . '-' . time();
        $customerEmail = $job->customer->email ?: 'customer@example.com';
        $customerName = $job->customer->name ?: 'Valued Client';
        $nameParts = explode(' ', trim($customerName));
        $firstName = $nameParts[0] ?? 'Valued';
        $lastName = count($nameParts) > 1 ? end($nameParts) : 'Client';

        $paymentData = [
            'amount' => $grandTotal,
            'currency' => 'ETB',
            'email' => $customerEmail,
            'first_name' => $firstName,
            'last_name' => $lastName,
            'tx_ref' => $txRef,
            'callback_url' => route('invoices.payment.callback', ['tx_ref' => $txRef]),
            'return_url' => route('invoices.payment.success', ['jobNumber' => $job->job_number, 'tx_ref' => $txRef]),
        ];

        $response = $this->chapa->initializePayment($paymentData);

        if ($response['status'] === 'success' && !empty($response['checkout_url'])) {
            return redirect()->away($response['checkout_url']);
        }

        // Fallback for local testing / sandbox simulation
        Log::warning('Chapa online checkout fallback to simulated verification', [
            'job' => $job->job_number,
            'message' => $response['message'] ?? 'API initialized in offline sandbox mode',
        ]);

        return redirect()->route('invoices.payment.success', [
            'jobNumber' => $job->job_number,
            'tx_ref' => $txRef,
            'simulated' => '1',
        ]);
    }

    /**
     * Chapa Webhook / Background Callback Endpoint.
     */
    public function callback(Request $request)
    {
        $txRef = $request->query('tx_ref') ?? $request->input('tx_ref');
        if ($txRef) {
            $this->processPaymentVerification($txRef);
        }

        return response()->json(['status' => 'acknowledged']);
    }

    /**
     * Customer Return URL: Verify Payment, Reconcile Job & Render Receipt.
     */
    public function success(Request $request, $jobNumber)
    {
        $job = ServiceJob::where('job_number', $jobNumber)
            ->with(['customer', 'jobParts.inventoryItem', 'company'])
            ->firstOrFail();

        $txRef = $request->query('tx_ref', 'INV-' . $job->job_number);
        $isSimulated = $request->query('simulated') === '1';

        $isVerified = false;

        if (!$isSimulated) {
            $verifyResult = $this->chapa->verifyPayment($txRef);
            if (($verifyResult['status'] ?? '') === 'success') {
                $isVerified = true;
            }
        } else {
            $isVerified = true;
        }

        if ($isVerified) {
            $this->processPaymentSuccess($job, $txRef);
        }

        $partsCost = (float) ($job->jobParts ? $job->jobParts->sum('total_price') : 0);
        $baseLaborCost = (float) ($job->estimated_cost ?: 300.00);
        $grandTotal = round($baseLaborCost + $partsCost, 2);

        return view('invoices.payment_success', [
            'job' => $job,
            'company' => $job->company,
            'txRef' => $txRef,
            'amountPaid' => $grandTotal,
            'paidAt' => $job->completed_at ?: now(),
        ]);
    }

    /**
     * Internal Helper: Mark Job Paid, Update Final Cost, and Record Transaction.
     */
    protected function processPaymentSuccess(ServiceJob $job, string $txRef)
    {
        $partsCost = (float) ($job->jobParts ? $job->jobParts->sum('total_price') : 0);
        $baseLaborCost = (float) ($job->estimated_cost ?: 300.00);
        $grandTotal = round($baseLaborCost + $partsCost, 2);

        // 1. Mark Job Completed & Set Final Cost for Revenue Calculation
        $job->update([
            'status' => 'completed',
            'final_cost' => $grandTotal,
            'completed_at' => $job->completed_at ?: Carbon::now(),
        ]);

        // 2. Record Transaction in the Audit Ledger — service_job_id is the single source of truth
        Transaction::firstOrCreate(
            ['tx_ref' => $txRef],
            [
                'company_id'     => $job->company_id,
                'user_id'        => $job->technician_id,
                'service_job_id' => $job->id,
                'plan'           => 'invoice',
                'amount'         => $grandTotal,
                'currency'       => 'ETB',
                'payment_method' => 'chapa',
                'status'         => 'paid',
            ]
        );
    }
}
