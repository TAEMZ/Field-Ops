<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class TechnicianController extends Controller
{
    public function index()
    {
        $companyId = Auth::user()->company_id;

        $technicians = User::where('company_id', $companyId)
            ->where('role', 'technician')
            ->with(['assignedJobs' => function ($q) {
                $q->latest()->take(3);
            }])
            ->withCount([
                'assignedJobs as active_jobs_count' => function ($q) {
                    $q->whereIn('status', ['scheduled', 'en_route', 'in_progress']);
                },
                'assignedJobs as completed_jobs_count' => function ($q) {
                    $q->where('status', 'completed');
                },
            ])
            ->get();

        return Inertia::render('Technicians/Index', [
            'technicians' => $technicians,
        ]);
    }

    public function store(Request $request)
    {
        $user = Auth::user();
        $company = $user->company;

        if (!$company->canAddTechnician()) {
            $limits = $company->getPlanLimits();
            return back()->with('error', 'You have reached the maximum technician limit (' . $limits['max_technicians'] . ') for your ' . $limits['name'] . '. Please upgrade your plan on the Billing page to add more team members.');
        }

        $companyId = $user->company_id;

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
            'role' => 'nullable|string|in:technician,dispatcher',
            'phone' => 'nullable|string|max:50',
            'specialty' => 'required|string',
            'hourly_rate' => 'nullable|numeric|min:0',
            'travel_rate' => 'nullable|numeric|min:0',
        ]);

        User::create([
            'company_id' => $companyId,
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'] ?? 'technician',
            'phone' => $validated['phone'],
            'specialty' => $validated['specialty'],
            'hourly_rate' => $validated['hourly_rate'] ?? ($company->default_hourly_rate ?: 35.00),
            'travel_rate' => $validated['travel_rate'] ?? ($company->default_travel_rate ?: 20.00),
            'status' => 'available',
        ]);

        return back()->with('success', 'Team member registered successfully with active login credentials!');
    }
}
