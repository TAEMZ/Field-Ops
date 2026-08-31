<?php

namespace App\Http\Controllers;

use App\Models\ServiceJob;
use App\Models\TimeLog;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TimesheetController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();
        $companyId = $user->company_id;
        $period = $request->get('period', 'this_week');

        $startDate = match ($period) {
            'this_month' => Carbon::now()->startOfMonth(),
            'last_week' => Carbon::now()->subWeek()->startOfWeek(),
            default => Carbon::now()->startOfWeek(),
        };
        $endDate = match ($period) {
            'this_month' => Carbon::now()->endOfMonth(),
            'last_week' => Carbon::now()->subWeek()->endOfWeek(),
            default => Carbon::now()->endOfWeek(),
        };

        $techQuery = User::where('company_id', $companyId)->where('role', 'technician');

        // Field technicians ONLY see their own timesheet and wage calculations
        if ($user->role === 'technician') {
            $techQuery->where('id', $user->id);
        }

        $technicians = $techQuery
            ->with(['timeLogs' => function ($q) use ($startDate, $endDate) {
                $q->whereBetween('created_at', [$startDate, $endDate])
                  ->with('serviceJob:id,job_number,title,customer_id,status,started_at', 'serviceJob.customer:id,name');
            }])
            ->get()
            ->map(function ($tech) use ($companyId) {
                $totalMinutes = 0;
                $travelMinutes = 0;
                $workMinutes = 0;

                // 1. Process all finalized/closed TimeLogs strictly for wage calculation
                foreach ($tech->timeLogs as $log) {
                    if ($log->ended_at) {
                        $mins = (float) ($log->duration_minutes ?: 0);
                        if ($mins <= 0 && $log->started_at) {
                            $mins = max(1, Carbon::parse($log->started_at)->diffInMinutes(Carbon::parse($log->ended_at)));
                        }

                        $totalMinutes += $mins;
                        if ($log->type === 'travel') {
                            $travelMinutes += $mins;
                        } else {
                            $workMinutes += $mins;
                        }
                    }
                }

                $hourlyRate = (float) ($tech->hourly_rate ?: 35.00);
                $travelRate = (float) ($tech->travel_rate ?: 20.00);

                $workHours = round($workMinutes / 60, 2);
                $travelHours = round($travelMinutes / 60, 2);

                $earnedTravel = round($travelHours * $travelRate, 2);
                $earnedWork = round($workHours * $hourlyRate, 2);
                $totalPayout = round($earnedTravel + $earnedWork, 2);

                return [
                    'id' => $tech->id,
                    'name' => $tech->name,
                    'email' => $tech->email,
                    'specialty' => $tech->specialty,
                    'hourly_rate' => $hourlyRate,
                    'travel_rate' => $travelRate,
                    'total_minutes' => $totalMinutes,
                    'travel_minutes' => $travelMinutes,
                    'work_minutes' => $workMinutes,
                    'total_hours' => round($totalMinutes / 60, 2),
                    'travel_hours' => round($travelMinutes / 60, 2),
                    'work_hours' => round($workMinutes / 60, 2),
                    'total_payout' => round($totalPayout, 2),
                    'logs' => $tech->timeLogs,
                ];
            });

        $totalCompanyMins = $technicians->sum('total_minutes');
        $summary = [
            'total_minutes' => $totalCompanyMins,
            'total_hours' => round($totalCompanyMins / 60, 1),
            'total_payout' => round($technicians->sum('total_payout'), 2),
            'active_workers' => $technicians->filter(fn($t) => $t['total_minutes'] > 0)->count(),
        ];

        return Inertia::render('Timesheets/Index', [
            'period' => $period,
            'technicians' => $technicians,
            'summary' => $summary,
        ]);
    }
}
