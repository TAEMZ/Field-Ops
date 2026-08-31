<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Estimate;
use App\Models\EstimateItem;
use App\Models\ServiceJob;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class EstimateController extends Controller
{
    public function index(Request $request)
    {
        $companyId = Auth::user()->company_id;

        $estimates = Estimate::where('company_id', $companyId)
            ->with(['customer:id,name,email,phone', 'serviceJob:id,job_number,status'])
            ->latest()
            ->get();

        $customers = Customer::where('company_id', $companyId)
            ->select('id', 'name', 'address', 'email')
            ->get();

        return Inertia::render('Quotes/Index', [
            'estimates' => $estimates,
            'customers' => $customers,
            'stats' => [
                'total_quotes' => $estimates->count(),
                'approved_value' => $estimates->where('status', 'approved')->sum('total'),
                'pending_value' => $estimates->whereIn('status', ['draft', 'sent'])->sum('total'),
            ]
        ]);
    }

    public function show($id)
    {
        $companyId = Auth::user()->company_id;

        $estimate = Estimate::where('company_id', $companyId)
            ->with(['customer', 'items', 'serviceJob'])
            ->findOrFail($id);

        $technicians = User::where('company_id', $companyId)
            ->where('role', 'technician')
            ->select('id', 'name', 'specialty')
            ->get();

        return Inertia::render('Quotes/Show', [
            'estimate' => $estimate,
            'technicians' => $technicians,
        ]);
    }

    public function store(Request $request)
    {
        $companyId = Auth::user()->company_id;

        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'valid_until' => 'nullable|date',
            'tax_rate' => 'nullable|numeric|min:0',
            'client_notes' => 'nullable|string',
            'items' => 'required|array|min:1',
            'items.*.description' => 'required|string',
            'items.*.quantity' => 'required|numeric|min:0.1',
            'items.*.unit_price' => 'required|numeric|min:0',
        ]);

        DB::transaction(function () use ($companyId, $validated) {
            $subtotal = 0;
            foreach ($validated['items'] as $item) {
                $subtotal += ($item['quantity'] * $item['unit_price']);
            }

            $taxRate = $validated['tax_rate'] ?? 0;
            $taxAmount = ($subtotal * $taxRate) / 100;
            $total = $subtotal + $taxAmount;

            $estimate = Estimate::create([
                'company_id' => $companyId,
                'customer_id' => $validated['customer_id'],
                'estimate_number' => 'EST-' . strtoupper(Str::random(6)),
                'title' => $validated['title'],
                'description' => $validated['description'] ?? null,
                'status' => 'draft',
                'subtotal' => $subtotal,
                'tax_rate' => $taxRate,
                'tax_amount' => $taxAmount,
                'total' => $total,
                'valid_until' => $validated['valid_until'] ?? now()->addDays(30),
                'client_notes' => $validated['client_notes'] ?? null,
            ]);

            foreach ($validated['items'] as $item) {
                EstimateItem::create([
                    'estimate_id' => $estimate->id,
                    'description' => $item['description'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'total' => $item['quantity'] * $item['unit_price'],
                ]);
            }
        });

        return redirect()->route('quotes.index')->with('success', 'Quote estimate created successfully!');
    }

    public function updateStatus(Request $request, $id)
    {
        $companyId = Auth::user()->company_id;
        $estimate = Estimate::where('company_id', $companyId)->findOrFail($id);

        $validated = $request->validate([
            'status' => 'required|in:draft,sent,approved,declined',
        ]);

        $estimate->update(['status' => $validated['status']]);

        return back()->with('success', 'Quote status updated to ' . ucfirst($validated['status']));
    }

    public function convertToJob(Request $request, $id)
    {
        $user = Auth::user();
        $company = $user->company;

        if (!$company->canCreateJob()) {
            return back()->with('error', 'Monthly job limit reached on your active plan. Upgrade to Pro for unlimited work orders.');
        }

        $estimate = Estimate::where('company_id', $company->id)->with('customer')->findOrFail($id);

        $job = DB::transaction(function () use ($company, $estimate, $request) {
            $job = ServiceJob::create([
                'company_id' => $company->id,
                'customer_id' => $estimate->customer_id,
                'technician_id' => $request->technician_id ?? null,
                'job_number' => 'JOB-' . strtoupper(Str::random(6)),
                'title' => $estimate->title,
                'description' => $estimate->description ?? ('Converted from Quote ' . $estimate->estimate_number),
                'priority' => 'medium',
                'status' => 'scheduled',
                'scheduled_at' => $request->scheduled_at ?? now()->addDay()->setHour(9)->setMinute(0),
                'estimated_cost' => $estimate->total,
                'customer_notes' => $estimate->client_notes,
            ]);

            $estimate->update([
                'status' => 'converted',
                'service_job_id' => $job->id,
            ]);

            return $job;
        });

        return redirect()->route('jobs.show', $job->id)->with('success', 'Quote successfully converted to live dispatched work order ' . $job->job_number);
    }
}
