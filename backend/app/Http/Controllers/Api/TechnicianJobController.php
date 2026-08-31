<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InventoryItem;
use App\Models\JobAttachment;
use App\Models\JobPart;
use App\Models\ServiceJob;
use App\Models\TimeLog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TechnicianJobController extends Controller
{
    /**
     * Get list of jobs assigned to the authenticated technician.
     */
    public function index(Request $request)
    {
        $technician = $request->user();

        $query = ServiceJob::where('technician_id', $technician->id)
            ->with(['customer', 'attachments', 'parts.inventoryItem']);

        if ($request->status === 'active') {
            $query->whereIn('status', ['scheduled', 'en_route', 'in_progress']);
        } elseif ($request->status === 'completed') {
            $query->where('status', 'completed');
        }

        $jobs = $query->orderBy('scheduled_at', 'asc')->get();

        return response()->json([
            'status' => 'success',
            'count' => $jobs->count(),
            'jobs' => $jobs,
        ]);
    }

    /**
     * Get single job detail for technician.
     */
    public function show(Request $request, $id)
    {
        $technician = $request->user();

        $job = ServiceJob::where('technician_id', $technician->id)
            ->with(['customer', 'attachments', 'timeLogs', 'parts.inventoryItem'])
            ->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'job' => $job,
        ]);
    }

    /**
     * Update job status from mobile app.
     * scheduled -> en_route -> in_progress -> completed
     */
    public function updateStatus(Request $request, $id)
    {
        $technician = $request->user();

        $job = ServiceJob::where('technician_id', $technician->id)->findOrFail($id);

        $validated = $request->validate([
            'status' => 'required|in:scheduled,en_route,in_progress,completed,cancelled',
            'technician_notes' => 'nullable|string',
            'final_cost' => 'nullable|numeric|min:0',
        ]);

        $updateData = [
            'status' => $validated['status'],
        ];

        if ($request->filled('technician_notes')) {
            $updateData['technician_notes'] = $validated['technician_notes'];
        }

        if ($validated['status'] === 'in_progress' && !$job->started_at) {
            $updateData['started_at'] = now();
            $technician->update(['status' => 'on_job']);
        }

        if ($validated['status'] === 'completed') {
            $updateData['completed_at'] = now();
            $partsTotal = $job->parts()->sum('total');
            $updateData['final_cost'] = $validated['final_cost'] ?? (($job->estimated_cost ?: 0) + $partsTotal);
            $technician->update(['status' => 'available']);
        }

        $job->update($updateData);

        return response()->json([
            'status' => 'success',
            'message' => 'Job status updated to ' . $validated['status'],
            'job' => $job->fresh(['customer', 'attachments', 'parts.inventoryItem']),
        ]);
    }

    /**
     * Upload before/after photo or customer signature.
     */
    public function uploadAttachment(Request $request, $id)
    {
        $technician = $request->user();

        $job = ServiceJob::where('technician_id', $technician->id)->findOrFail($id);

        $request->validate([
            'type' => 'required|in:before_photo,after_photo,customer_signature,invoice_receipt',
            'file' => 'required|image|max:10240',
            'caption' => 'nullable|string|max:255',
        ]);

        $path = $request->file('file')->store('job-attachments/' . $job->id, 'public');

        $attachment = JobAttachment::create([
            'service_job_id' => $job->id,
            'uploaded_by_user_id' => $technician->id,
            'type' => $request->type,
            'file_path' => Storage::url($path),
            'caption' => $request->caption,
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Attachment uploaded successfully',
            'attachment' => $attachment,
        ], 201);
    }

    /**
     * Start / Stop live travel and work stopwatch timers.
     */
    public function logTime(Request $request, $id)
    {
        $technician = $request->user();

        $job = ServiceJob::where('technician_id', $technician->id)->findOrFail($id);

        $request->validate([
            'type' => 'required|in:travel,work',
            'action' => 'required|in:start,stop',
        ]);

        if ($request->action === 'start') {
            // Close any existing unclosed timer of same type
            TimeLog::where('service_job_id', $job->id)
                ->where('technician_id', $technician->id)
                ->where('type', $request->type)
                ->whereNull('ended_at')
                ->update(['ended_at' => now()]);

            $log = TimeLog::create([
                'service_job_id' => $job->id,
                'technician_id' => $technician->id,
                'type' => $request->type,
                'started_at' => now(),
            ]);

            return response()->json([
                'status' => 'success',
                'message' => 'Timer started for ' . $request->type,
                'time_log' => $log,
            ]);
        } else {
            $activeLog = TimeLog::where('service_job_id', $job->id)
                ->where('technician_id', $technician->id)
                ->where('type', $request->type)
                ->whereNull('ended_at')
                ->latest()
                ->first();

            if ($activeLog) {
                $endedAt = now();
                $minutes = $activeLog->started_at->diffInMinutes($endedAt);
                $activeLog->update([
                    'ended_at' => $endedAt,
                    'duration_minutes' => max(1, $minutes),
                ]);

                return response()->json([
                    'status' => 'success',
                    'message' => 'Timer stopped. Duration: ' . $activeLog->duration_minutes . ' minutes',
                    'time_log' => $activeLog,
                ]);
            }

            return response()->json([
                'status' => 'error',
                'message' => 'No active timer found for ' . $request->type,
            ], 404);
        }
    }

    /**
     * Get van stock / inventory items for the technician's company.
     */
    public function getInventory(Request $request)
    {
        $technician = $request->user();
        $items = InventoryItem::where('company_id', $technician->company_id)
            ->where('quantity', '>', 0)
            ->orderBy('name', 'asc')
            ->get();

        return response()->json([
            'status' => 'success',
            'inventory' => $items,
        ]);
    }

    /**
     * Add part/material to work order (Billed to customer invoice, 100% protected from wages).
     */
    public function addPart(Request $request, $id)
    {
        $technician = $request->user();
        $job = ServiceJob::where('technician_id', $technician->id)->findOrFail($id);

        $validated = $request->validate([
            'inventory_item_id' => 'required|exists:inventory_items,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $item = InventoryItem::where('company_id', $technician->company_id)
            ->findOrFail($validated['inventory_item_id']);

        $totalPrice = $item->unit_price * $validated['quantity'];

        $part = JobPart::create([
            'service_job_id' => $job->id,
            'inventory_item_id' => $item->id,
            'quantity' => $validated['quantity'],
            'unit_price' => $item->unit_price,
            'total' => $totalPrice,
        ]);

        // Decrement van inventory
        $item->decrement('stock_quantity', min($item->stock_quantity, (int) $validated['quantity']));

        return response()->json([
            'status' => 'success',
            'message' => 'Part added to work order invoice',
            'part' => $part->load('inventoryItem'),
            'job_parts' => $job->parts()->with('inventoryItem')->get(),
        ], 201);
    }

    /**
     * Remove part from work order.
     */
    public function removePart(Request $request, $id, $partId)
    {
        $technician = $request->user();
        $job = ServiceJob::where('technician_id', $technician->id)->findOrFail($id);

        $part = JobPart::where('service_job_id', $job->id)->findOrFail($partId);
        
        // Restore inventory
        if ($part->inventoryItem) {
            $part->inventoryItem->increment('stock_quantity', (int) $part->quantity);
        }

        $part->delete();

        return response()->json([
            'status' => 'success',
            'message' => 'Part removed from invoice',
            'job_parts' => $job->parts()->with('inventoryItem')->get(),
        ]);
    }

    /**
     * Get technician timesheets and wage earnings.
     * Strictly isolates only this technician's data.
     */
    public function getTimesheets(Request $request)
    {
        $technician = $request->user();

        $logs = TimeLog::where('technician_id', $technician->id)
            ->with(['serviceJob:id,job_number,title'])
            ->orderBy('started_at', 'desc')
            ->get();

        $hourlyRate = (float) ($technician->hourly_rate ?: 35.00);
        $travelRate = (float) ($technician->travel_rate ?: 20.00);

        $totalWorkMinutes = 0;
        $totalTravelMinutes = 0;

        foreach ($logs as $log) {
            if ($log->ended_at) {
                $duration = (float) ($log->duration_minutes ?: 0);
                if ($duration <= 0 && $log->started_at) {
                    $duration = max(1, $log->started_at->diffInMinutes($log->ended_at));
                }

                if ($log->type === 'work') {
                    $totalWorkMinutes += $duration;
                } else {
                    $totalTravelMinutes += $duration;
                }
            }
        }

        $workHours = round($totalWorkMinutes / 60, 2);
        $travelHours = round($totalTravelMinutes / 60, 2);

        $workPay = round($workHours * $hourlyRate, 2);
        $travelPay = round($travelHours * $travelRate, 2);
        $totalEarned = round($workPay + $travelPay, 2);

        return response()->json([
            'status' => 'success',
            'summary' => [
                'hourly_rate' => $hourlyRate,
                'travel_rate' => $travelRate,
                'work_hours' => $workHours,
                'travel_hours' => $travelHours,
                'total_hours' => round($workHours + $travelHours, 2),
                'work_pay' => $workPay,
                'travel_pay' => $travelPay,
                'total_earned_pay' => $totalEarned,
            ],
            'time_logs' => $logs,
        ]);
    }

    /**
     * Record live technician GPS coordinates.
     */
    public function updateLocation(Request $request)
    {
        $technician = $request->user();

        $validated = $request->validate([
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'speed' => 'nullable|numeric',
            'heading' => 'nullable|numeric',
        ]);

        $technician->update([
            'current_latitude' => $validated['latitude'],
            'current_longitude' => $validated['longitude'],
            'last_location_at' => now(),
        ]);

        return response()->json([
            'status' => 'success',
            'message' => 'Location recorded',
        ]);
    }
}
