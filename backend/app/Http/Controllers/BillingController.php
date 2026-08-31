<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Services\ChapaService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;

class BillingController extends Controller
{
    protected ChapaService $chapa;

    public function __construct(ChapaService $chapa)
    {
        $this->chapa = $chapa;
    }

    /**
     * Display Subscription Plans and Billing History.
     */
    public function index()
    {
        $user = Auth::user();
        $company = $user->company;

        $transactions = Transaction::where('company_id', $company->id)
            ->latest()
            ->get();

        $plans = [
            [
                'id' => 'starter',
                'name' => 'Starter Plan',
                'price' => 1500,
                'currency' => 'ETB',
                'period' => 'month',
                'description' => 'Ideal for solo trade contractors & independent service pros.',
                'features' => [
                    'Up to 3 Field Technicians',
                    '50 Active Jobs / Month',
                    'Flutter Mobile App Access',
                    'Standard Proof of Work Photos',
                    'Email Support',
                ],
                'recommended' => false,
            ],
            [
                'id' => 'pro',
                'name' => 'Pro Growth Plan',
                'price' => 3500,
                'currency' => 'ETB',
                'period' => 'month',
                'description' => 'Built for growing plumbing, HVAC, and electrical contracting teams.',
                'features' => [
                    'Up to 15 Field Technicians',
                    'Unlimited Service Work Orders',
                    'Flutter App + Customer Signature Pad',
                    'GPS Navigation & Time Tracking',
                    'Chapa & Invoice Integrations',
                    'Priority 24/7 Phone Support',
                ],
                'recommended' => true,
            ],
            [
                'id' => 'enterprise',
                'name' => 'Enterprise Fleet',
                'price' => 7500,
                'currency' => 'ETB',
                'period' => 'month',
                'description' => 'Full operations suite for commercial trade companies and fleets.',
                'features' => [
                    'Unlimited Field Technicians',
                    'Custom Multi-Branch Dispatching',
                    'Dedicated Account Manager',
                    'Custom API Webhooks & ERP Sync',
                    'SLA Guarantee 99.9%',
                ],
                'recommended' => false,
            ],
        ];

        return Inertia::render('Billing/Index', [
            'currentPlan' => $company->plan ?? 'starter',
            'company' => $company,
            'plans' => $plans,
            'transactions' => $transactions,
        ]);
    }

    /**
     * Initiate Chapa Payment for chosen plan.
     */
    public function subscribe(Request $request)
    {
        $request->validate([
            'plan' => 'required|in:starter,pro,enterprise',
        ]);

        $user = Auth::user();
        $company = $user->company;

        $planPrices = [
            'starter' => 1500,
            'pro' => 3500,
            'enterprise' => 7500,
        ];

        $amount = $planPrices[$request->plan];
        $txRef = 'tx-fieldops-' . Str::random(12);

        // Record pending transaction
        $transaction = Transaction::create([
            'company_id' => $company->id,
            'user_id' => $user->id,
            'tx_ref' => $txRef,
            'plan' => $request->plan,
            'amount' => $amount,
            'currency' => 'ETB',
            'status' => 'pending',
        ]);

        $nameParts = explode(' ', $user->name, 2);
        $firstName = $nameParts[0];
        $lastName = $nameParts[1] ?? 'User';

        $result = $this->chapa->initializePayment([
            'amount' => $amount,
            'currency' => 'ETB',
            'email' => $user->email,
            'first_name' => $firstName,
            'last_name' => $lastName,
            'tx_ref' => $txRef,
            'plan' => $request->plan,
            'company_name' => $company->name,
            'return_url' => route('billing.callback', ['tx_ref' => $txRef]),
        ]);

        if ($result['status'] === 'success') {
            return Inertia::location($result['checkout_url']);
        }

        $transaction->update(['status' => 'failed']);

        return back()->with('error', $result['message'] ?? 'Could not initialize Chapa payment.');
    }

    /**
     * Handle return redirect after Chapa checkout.
     */
    public function callback(Request $request)
    {
        $txRef = $request->query('tx_ref');

        if (!$txRef) {
            return redirect()->route('billing.index')->with('error', 'Missing transaction reference.');
        }

        $transaction = Transaction::where('tx_ref', $txRef)->firstOrFail();

        $verify = $this->chapa->verifyPayment($txRef);

        if ($verify['status'] === 'success') {
            $transaction->update([
                'status' => 'success',
                'payment_method' => $verify['data']['method'] ?? 'chapa',
                'chapa_reference' => $verify['data']['reference'] ?? null,
            ]);

            // Upgrade company subscription plan
            $transaction->company->update([
                'plan' => $transaction->plan,
            ]);

            return redirect()->route('billing.index')->with('success', 'Payment successful! Your company plan is now upgraded to ' . ucfirst($transaction->plan) . '.');
        }

        $transaction->update(['status' => 'failed']);

        return redirect()->route('billing.index')->with('error', 'Payment verification failed. Please try again.');
    }
}
