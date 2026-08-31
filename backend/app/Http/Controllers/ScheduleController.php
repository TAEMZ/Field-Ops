<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\ServiceJob;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ScheduleController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();
        $companyId = $user->company_id;
        $dateStr = $request->get('date', Carbon::today()->toDateString());
        $currentDate = Carbon::parse($dateStr);

        $startOfWeek = $currentDate->copy()->startOfWeek();
        $endOfWeek = $currentDate->copy()->endOfWeek();

        $techQuery = User::where('company_id', $companyId)->where('role', 'technician');
        $jobsQuery = ServiceJob::where('company_id', $companyId)
            ->whereBetween('scheduled_at', [$startOfWeek->startOfDay(), $endOfWeek->endOfDay()])
            ->with(['customer:id,name,address,phone', 'technician:id,name,specialty']);

        // Field technician isolation
        if ($user->role === 'technician') {
            $techQuery->where('id', $user->id);
            $jobsQuery->where('technician_id', $user->id);
        }

        $technicians = $techQuery->select('id', 'name', 'specialty', 'status')->get();
        $jobs = $jobsQuery->get();

        $customers = Customer::where('company_id', $companyId)
            ->select('id', 'name', 'address', 'phone')
            ->get();

        return Inertia::render('Schedule/Index', [
            'currentDate' => $currentDate->toDateString(),
            'startOfWeek' => $startOfWeek->toDateString(),
            'endOfWeek' => $endOfWeek->toDateString(),
            'technicians' => $technicians,
            'customers' => $customers,
            'jobs' => $jobs,
        ]);
    }
}
