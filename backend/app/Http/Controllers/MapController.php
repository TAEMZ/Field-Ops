<?php

namespace App\Http\Controllers;

use App\Models\ServiceJob;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class MapController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();
        $companyId = $user->company_id;

        $jobsQuery = ServiceJob::where('company_id', $companyId)
            ->whereIn('status', ['scheduled', 'en_route', 'in_progress'])
            ->with(['customer:id,name,address,phone,email,latitude,longitude', 'technician:id,name,specialty,status']);

        $techQuery = User::where('company_id', $companyId)
            ->where('role', 'technician');

        // Field technician isolation
        if ($user->role === 'technician') {
            $jobsQuery->where('technician_id', $user->id);
            $techQuery->where('id', $user->id);
        }

        $jobs = $jobsQuery->get();
        $technicians = $techQuery->select('id', 'name', 'specialty', 'status')->get();

        return Inertia::render('Map/Index', [
            'jobs' => $jobs,
            'technicians' => $technicians,
        ]);
    }
}
