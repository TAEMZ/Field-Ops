<?php

namespace App\Http\Controllers;

use App\Models\InventoryItem;
use App\Models\JobPart;
use App\Models\ServiceJob;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        $companyId = Auth::user()->company_id;

        $items = InventoryItem::where('company_id', $companyId)
            ->withCount('jobParts')
            ->latest()
            ->get();

        $activeJobs = ServiceJob::where('company_id', $companyId)
            ->whereIn('status', ['scheduled', 'en_route', 'in_progress'])
            ->select('id', 'job_number', 'title')
            ->get();

        return Inertia::render('Inventory/Index', [
            'items' => $items,
            'activeJobs' => $activeJobs,
            'stats' => [
                'total_items' => $items->count(),
                'low_stock_count' => $items->filter(fn($i) => $i->stock_quantity <= $i->min_threshold)->count(),
                'total_valuation' => $items->sum(fn($i) => $i->stock_quantity * $i->unit_cost),
            ]
        ]);
    }

    public function store(Request $request)
    {
        $companyId = Auth::user()->company_id;

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'sku' => 'nullable|string|max:100',
            'category' => 'required|string|max:100',
            'stock_quantity' => 'required|integer|min:0',
            'min_threshold' => 'required|integer|min:1',
            'unit_cost' => 'required|numeric|min:0',
            'unit_price' => 'required|numeric|min:0',
        ]);

        InventoryItem::create([
            'company_id' => $companyId,
            'name' => $validated['name'],
            'sku' => $validated['sku'] ?: ('SKU-' . rand(1000, 9999)),
            'category' => $validated['category'],
            'stock_quantity' => $validated['stock_quantity'],
            'min_threshold' => $validated['min_threshold'],
            'unit_cost' => $validated['unit_cost'],
            'unit_price' => $validated['unit_price'],
        ]);

        return back()->with('success', 'Inventory item added to truck catalog!');
    }

    public function updateStock(Request $request, $id)
    {
        $companyId = Auth::user()->company_id;
        $item = InventoryItem::where('company_id', $companyId)->findOrFail($id);

        $validated = $request->validate([
            'adjustment' => 'required|integer',
        ]);

        $newStock = max(0, $item->stock_quantity + $validated['adjustment']);
        $item->update(['stock_quantity' => $newStock]);

        return back();
    }

    public function assignToJob(Request $request)
    {
        $companyId = Auth::user()->company_id;

        $validated = $request->validate([
            'service_job_id' => 'required|exists:service_jobs,id',
            'inventory_item_id' => 'required|exists:inventory_items,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $item = InventoryItem::where('company_id', $companyId)->findOrFail($validated['inventory_item_id']);
        $job = ServiceJob::where('company_id', $companyId)->findOrFail($validated['service_job_id']);

        if ($item->stock_quantity < $validated['quantity']) {
            return back()->with('error', 'Insufficient stock! Only ' . $item->stock_quantity . ' units available.');
        }

        // Deduct inventory
        $item->decrement('stock_quantity', $validated['quantity']);

        // Record job part
        JobPart::create([
            'service_job_id' => $job->id,
            'inventory_item_id' => $item->id,
            'quantity' => $validated['quantity'],
            'unit_price' => $item->unit_price,
            'total' => $validated['quantity'] * $item->unit_price,
        ]);

        return back()->with('success', $validated['quantity'] . 'x ' . $item->name . ' assigned to work order ' . $job->job_number);
    }
}
