<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\InventoryItem;
use App\Models\JobPart;
use App\Models\ServiceJob;
use App\Models\TimeLog;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class JobController extends Controller
{
    public function index(Request $request)
    {
        $companyId = Auth::user()->company_id;
        $user = Auth::user();

        $query = ServiceJob::where('company_id', $companyId)
            ->with(['customer', 'technician']);

        // Field technicians default to their own assigned jobs
        if ($user->role === 'technician') {
            $query->where('technician_id', $user->id);
        }

        // Filter by Status
        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        // Filter by Technician
        if ($request->filled('technician_id') && $request->technician_id !== 'all') {
            $query->where('technician_id', $request->technician_id);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('job_number', 'like', "%{$search}%")
                  ->orWhere('title', 'like', "%{$search}%")
                  ->orWhereHas('customer', function ($cq) use ($search) {
                      $cq->where('name', 'like', "%{$search}%")
                         ->orWhere('address', 'like', "%{$search}%");
                  });
            });
        }

        $jobs = $query->latest()->paginate(10)->withQueryString();

        $technicians = User::where('company_id', $companyId)
            ->where('role', 'technician')
            ->select('id', 'name', 'specialty')
            ->get();

        $customers = Customer::where('company_id', $companyId)->select('id', 'name', 'address')->get();

        return Inertia::render('Jobs/Index', [
            'jobs' => $jobs,
            'technicians' => $technicians,
            'customers' => $customers,
            'activeServiceCategories' => $user->company->getActiveServiceCategories(),
            'filters' => $request->only(['search', 'status', 'technician_id']),
        ]);
    }

    public function show($id)
    {
        $companyId = Auth::user()->company_id;

        $job = ServiceJob::where('company_id', $companyId)
            ->with(['customer', 'technician', 'attachments', 'timeLogs.technician', 'jobParts.inventoryItem'])
            ->findOrFail($id);

        $technicians = User::where('company_id', $companyId)
            ->where('role', 'technician')
            ->select('id', 'name', 'specialty')
            ->get();

        $availableInventory = InventoryItem::where('company_id', $companyId)
            ->where('stock_quantity', '>', 0)
            ->get();

        return Inertia::render('Jobs/Show', [
            'job' => $job,
            'technicians' => $technicians,
            'availableInventory' => $availableInventory,
        ]);
    }

    public function store(Request $request)
    {
        $user = Auth::user();
        $company = $user->company;

        if (!$company->canCreateJob()) {
            $limits = $company->getPlanLimits();
            return back()->with('error', 'You have reached your monthly limit of ' . $limits['max_jobs_per_month'] . ' jobs on your ' . $limits['name'] . '. Please upgrade to Pro on the Billing page for unlimited work orders.');
        }

        $companyId = $company->id;

        $validated = $request->validate([
            'customer_id' => 'required|exists:customers,id',
            'technician_id' => 'nullable|exists:users,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'priority' => 'required|in:low,medium,high,urgent',
            'scheduled_at' => 'required|date',
            'estimated_cost' => 'required|numeric|min:0',
            'customer_notes' => 'nullable|string',
        ]);

        $jobCount = ServiceJob::where('company_id', $companyId)->count() + 1;
        $jobNumber = 'JOB-' . date('Y') . '-' . str_pad($jobCount, 3, '0', STR_PAD_LEFT);

        $job = ServiceJob::create([
            'company_id' => $companyId,
            'customer_id' => $validated['customer_id'],
            'technician_id' => $validated['technician_id'] ?? null,
            'job_number' => $jobNumber,
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'priority' => $validated['priority'],
            'status' => 'scheduled',
            'scheduled_at' => $validated['scheduled_at'],
            'estimated_cost' => $validated['estimated_cost'],
            'customer_notes' => $validated['customer_notes'] ?? null,
        ]);

        return redirect()->route('jobs.show', $job->id)->with('success', 'Job created and dispatched successfully!');
    }

    public function updateStatus(Request $request, $id)
    {
        $companyId = Auth::user()->company_id;
        $job = ServiceJob::where('company_id', $companyId)->findOrFail($id);

        $validated = $request->validate([
            'status' => 'required|in:scheduled,en_route,in_progress,completed,cancelled',
            'technician_id' => 'nullable|exists:users,id',
            'final_cost' => 'nullable|numeric|min:0',
        ]);

        $updateData = ['status' => $validated['status']];

        if ($request->has('technician_id')) {
            $updateData['technician_id'] = $validated['technician_id'] ?: null;
        }

        $technicianId = $validated['technician_id'] ?? $job->technician_id ?? Auth::id();

        // 1. AUTOMATED TRAVEL LOGGING
        if ($validated['status'] === 'en_route') {
            if ($technicianId) {
                $openTravel = TimeLog::where('service_job_id', $job->id)
                    ->where('technician_id', $technicianId)
                    ->where('type', 'travel')
                    ->whereNull('ended_at')
                    ->first();
                if (!$openTravel) {
                    TimeLog::create([
                        'service_job_id' => $job->id,
                        'technician_id' => $technicianId,
                        'type' => 'travel',
                        'started_at' => now(),
                    ]);
                }
            }
        } 
        // 2. AUTOMATED ON-SITE LABOR LOGGING
        elseif ($validated['status'] === 'in_progress') {
            if (!$job->started_at) {
                $updateData['started_at'] = now();
            }
            if ($technicianId) {
                // Close open travel log
                $openTravel = TimeLog::where('service_job_id', $job->id)
                    ->where('technician_id', $technicianId)
                    ->where('type', 'travel')
                    ->whereNull('ended_at')
                    ->first();
                if ($openTravel) {
                    $mins = max(1, Carbon::parse($openTravel->started_at)->diffInMinutes(now()));
                    $openTravel->update([
                        'ended_at' => now(),
                        'duration_minutes' => $mins,
                    ]);
                }

                // Start work labor log
                $openWork = TimeLog::where('service_job_id', $job->id)
                    ->where('technician_id', $technicianId)
                    ->where('type', 'work')
                    ->whereNull('ended_at')
                    ->first();
                if (!$openWork) {
                    TimeLog::create([
                        'service_job_id' => $job->id,
                        'technician_id' => $technicianId,
                        'type' => 'work',
                        'started_at' => now(),
                    ]);
                }
            }
        } 
        // 3. AUTOMATED COMPLETION & LOG CLOSING
        elseif ($validated['status'] === 'completed') {
            $updateData['completed_at'] = now();

            // Close all active logs for this job
            $openLogs = TimeLog::where('service_job_id', $job->id)
                ->whereNull('ended_at')
                ->get();
            foreach ($openLogs as $openLog) {
                $mins = max(1, Carbon::parse($openLog->started_at)->diffInMinutes(now()));
                $openLog->update([
                    'ended_at' => now(),
                    'duration_minutes' => $mins,
                ]);
            }

            // Calculate final cost (base estimate + parts used)
            if ($request->filled('final_cost')) {
                $updateData['final_cost'] = $validated['final_cost'];
            } else {
                $partsCost = JobPart::where('service_job_id', $job->id)->get()->sum('total_price');
                $updateData['final_cost'] = ($job->estimated_cost ?: 0) + $partsCost;
            }
        }

        $job->update($updateData);

        return back()->with('success', 'Job status updated to ' . ucfirst(str_replace('_', ' ', $validated['status'])));
    }

    public function addPart(Request $request, $id)
    {
        $companyId = Auth::user()->company_id;
        $job = ServiceJob::where('company_id', $companyId)->findOrFail($id);

        $validated = $request->validate([
            'inventory_item_id' => 'required|exists:inventory_items,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $item = InventoryItem::where('company_id', $companyId)->findOrFail($validated['inventory_item_id']);

        if ($item->stock_quantity < $validated['quantity']) {
            return back()->with('error', 'Insufficient van/warehouse stock! Only ' . $item->stock_quantity . ' units available.');
        }

        // Deduct inventory stock
        $item->decrement('stock_quantity', $validated['quantity']);

        // Attach to customer work order invoice
        $unitPrice = (float) $item->unit_price;
        $totalPrice = round($unitPrice * $validated['quantity'], 2);

        JobPart::create([
            'service_job_id' => $job->id,
            'inventory_item_id' => $item->id,
            'quantity' => $validated['quantity'],
            'unit_price' => $unitPrice,
            'total' => $totalPrice,
        ]);

        $job->increment('estimated_cost', $totalPrice);

        return back()->with('success', "Added {$validated['quantity']}x {$item->name} to work order. Stock deducted from inventory.");
    }

    public function removePart(Request $request, $id, $partId)
    {
        $companyId = Auth::user()->company_id;
        $job = ServiceJob::where('company_id', $companyId)->findOrFail($id);
        $jobPart = JobPart::where('service_job_id', $job->id)->findOrFail($partId);

        // Restore stock
        $item = InventoryItem::where('company_id', $companyId)->find($jobPart->inventory_item_id);
        if ($item) {
            $item->increment('stock_quantity', $jobPart->quantity);
        }

        $deductCost = $jobPart->total_price;
        $jobPart->delete();
        $job->decrement('estimated_cost', min($job->estimated_cost, $deductCost));

        return back()->with('success', 'Part removed from job and returned to inventory stock.');
    }

    /**
     * Render Printable / Downloadable PDF Invoice for a Job.
     */
    public function invoice($id)
    {
        $company = Auth::user()->company;

        $job = ServiceJob::where('company_id', $company->id)
            ->with(['customer', 'technician', 'jobParts.inventoryItem'])
            ->findOrFail($id);

        if ($job->status !== 'completed') {
            return back()->with('error', 'Invoices can only be generated after the work order has been marked as completed.');
        }

        return view('invoices.show', compact('job', 'company'));
    }
}
