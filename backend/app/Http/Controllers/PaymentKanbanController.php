<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\ServiceJob;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PaymentKanbanController extends Controller
{
    /**
     * Display the Invoices & Payments Kanban Collections Board.
     */
    public function index(Request $request)
    {
        $user = Auth::user();
        $companyId = $user->company_id;

        $jobs = ServiceJob::where('company_id', $companyId)
            ->with(['customer', 'technician', 'jobParts.inventoryItem', 'transactions'])
            ->latest()
            ->get();

        $unpaidInvoices = [];
        $paidInvoices = [];
        $overdueInvoices = [];

        $totalUnpaidAmount = 0.0;
        $totalPaidAmount = 0.0;
        $totalOverdueAmount = 0.0;

        foreach ($jobs as $job) {
            $partsCost = (float) ($job->jobParts ? $job->jobParts->sum('total_price') : 0);
            $baseLaborCost = (float) ($job->estimated_cost ?: 300.00);
            $grandTotal = round($baseLaborCost + $partsCost, 2);

            // A job is only PAID when a real Transaction record with status='paid' exists for it.
            // Having a final_cost populated does NOT mean the customer has paid — it just means
            // the work order was completed and the invoice amount was calculated.
            $isPaid = $job->transactions->where('status', 'paid')->isNotEmpty();

            $completedDate = $job->completed_at ? Carbon::parse($job->completed_at) : ($job->updated_at ? Carbon::parse($job->updated_at) : Carbon::now());
            $daysSinceCompletion = (int) $completedDate->diffInDays(Carbon::now());
            $isOverdue = !$isPaid && $daysSinceCompletion > 14;

            $invoiceData = [
                'id' => $job->id,
                'job_number' => $job->job_number,
                'title' => $job->title,
                'status' => $job->status,
                'customer' => $job->customer ? [
                    'id' => $job->customer->id,
                    'name' => $job->customer->name,
                    'email' => $job->customer->email,
                    'phone' => $job->customer->phone,
                    'company' => $job->customer->company ?? null,
                ] : null,
                'technician' => $job->technician ? [
                    'id' => $job->technician->id,
                    'name' => $job->technician->name,
                ] : null,
                'labor_cost' => $baseLaborCost,
                'parts_cost' => $partsCost,
                'parts_count' => $job->jobParts ? $job->jobParts->count() : 0,
                'total_amount' => $grandTotal,
                'final_cost' => (float) ($job->final_cost ?: 0),
                'is_paid' => $isPaid,
                'days_old' => $daysSinceCompletion,
                'completed_at' => $job->completed_at ? $job->completed_at->format('M d, Y') : null,
                'created_at' => $job->created_at->format('M d, Y'),
                'invoice_url' => route('jobs.invoice', $job->id),
                'pay_url' => route('invoices.pay', $job->id),
            ];

            if ($isPaid) {
                $paidInvoices[] = $invoiceData;
                $totalPaidAmount += $grandTotal;
            } elseif ($isOverdue) {
                $overdueInvoices[] = $invoiceData;
                $totalOverdueAmount += $grandTotal;
            } else {
                $unpaidInvoices[] = $invoiceData;
                $totalUnpaidAmount += $grandTotal;
            }
        }

        $allCustomers = Customer::where('company_id', $companyId)->get(['id', 'name', 'email', 'phone']);

        return Inertia::render('Payments/Index', [
            'columns' => [
                'unpaid' => [
                    'title' => 'Pending / Unpaid',
                    'tag' => 'Awaiting Payment',
                    'count' => count($unpaidInvoices),
                    'total' => round($totalUnpaidAmount, 2),
                    'color' => '#F59E0B',
                    'items' => $unpaidInvoices,
                ],
                'paid' => [
                    'title' => 'Paid & Settled',
                    'tag' => 'Revenue Collected',
                    'count' => count($paidInvoices),
                    'total' => round($totalPaidAmount, 2),
                    'color' => '#10B981',
                    'items' => $paidInvoices,
                ],
                'overdue' => [
                    'title' => 'Past Due / Overdue',
                    'tag' => 'Needs Follow-Up (>14d)',
                    'count' => count($overdueInvoices),
                    'total' => round($totalOverdueAmount, 2),
                    'color' => '#EF4444',
                    'items' => $overdueInvoices,
                ],
            ],
            'summary' => [
                'total_receivable' => round($totalUnpaidAmount + $totalOverdueAmount, 2),
                'total_collected' => round($totalPaidAmount, 2),
                'total_invoices_count' => count($jobs),
            ],
            'customers' => $allCustomers,
            'companyCurrency' => $user->company?->currency ?: 'USD',
            'companyCurrencySymbol' => $user->company?->currency_symbol ?: '$',
        ]);
    }

    /**
     * Mark an Invoice as Paid manually (Cash / Wire / Cheque).
     */
    public function markPaid(Request $request, $id)
    {
        $user = Auth::user();
        $company = $user->company;
        $companyId = $company->id;
        $job = ServiceJob::where('company_id', $companyId)
            ->with(['jobParts'])
            ->findOrFail($id);

        $validated = $request->validate([
            'payment_method' => 'required|in:cash,bank_wire,cheque,chapa,pos_terminal',
            'notes' => 'nullable|string|max:500',
        ]);

        $partsCost = (float) ($job->jobParts ? $job->jobParts->sum('total_price') : 0);
        $baseLaborCost = (float) ($job->estimated_cost ?: 300.00);
        $grandTotal = round($baseLaborCost + $partsCost, 2);

        $txRef = 'MANUAL-INV-' . $job->job_number . '-' . time();
        $currencyCode = $company->currency ?: 'USD';

        $job->update([
            'status' => 'completed',
            'final_cost' => $grandTotal,
            'completed_at' => $job->completed_at ?: Carbon::now(),
        ]);

        Transaction::create([
            'company_id'     => $companyId,
            'user_id'        => Auth::id(),
            'service_job_id' => $job->id,
            'tx_ref'         => $txRef,
            'plan'           => 'invoice',
            'amount'         => $grandTotal,
            'currency'       => $currencyCode,
            'payment_method' => $validated['payment_method'],
            'status'         => 'paid',
        ]);

        $sym = $company->currency_symbol ?: '$';
        return back()->with('success', "Invoice for {$job->job_number} marked as Paid in Full ({$sym}{$grandTotal} {$currencyCode} via " . strtoupper(str_replace('_', ' ', $validated['payment_method'])) . ").");
    }
}
