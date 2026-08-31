<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\InventoryItem;
use App\Models\ServiceJob;
use App\Models\TimeLog;
use App\Models\Transaction;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = Auth::user();
        $companyId = $user->company_id;

        // 1. TECHNICIAN SPECIFIC DASHBOARD VIEW
        if ($user->role === 'technician') {
            $myJobsQuery = ServiceJob::where('company_id', $companyId)
                ->where('technician_id', $user->id)
                ->with(['customer', 'timeLogs']);

            $activeJob = (clone $myJobsQuery)
                ->whereIn('status', ['en_route', 'in_progress'])
                ->latest()
                ->first();

            $currentOpenLog = null;
            if ($activeJob) {
                $currentOpenLog = TimeLog::where('service_job_id', $activeJob->id)
                    ->where('technician_id', $user->id)
                    ->whereNull('ended_at')
                    ->latest()
                    ->first();
            }

            $scheduledTodayJobs = (clone $myJobsQuery)
                ->where('status', 'scheduled')
                ->whereDate('scheduled_at', Carbon::today())
                ->orderBy('scheduled_at')
                ->get();

            $allUpcomingJobs = (clone $myJobsQuery)
                ->whereIn('status', ['scheduled', 'en_route', 'in_progress'])
                ->orderBy('scheduled_at')
                ->take(8)
                ->get();

            $completedThisWeek = (clone $myJobsQuery)
                ->where('status', 'completed')
                ->whereBetween('updated_at', [Carbon::now()->startOfWeek(), Carbon::now()->endOfWeek()])
                ->count();

            // TimeLogs & Earned Wage Calculations using TimeLog model
            $weekLogs = TimeLog::where('technician_id', $user->id)
                ->whereBetween('created_at', [Carbon::now()->startOfWeek(), Carbon::now()->endOfWeek()])
                ->get();

            $totalMinutes = 0;
            $travelMinutes = 0;
            $workMinutes = 0;

            foreach ($weekLogs as $log) {
                $mins = $log->duration_minutes ?: ($log->started_at && $log->ended_at ? Carbon::parse($log->started_at)->diffInMinutes(Carbon::parse($log->ended_at)) : 0);
                // If active timer currently running
                if (!$log->ended_at && $log->started_at) {
                    $mins = max(1, Carbon::parse($log->started_at)->diffInMinutes(now()));
                }
                $totalMinutes += $mins;
                if ($log->type === 'travel') {
                    $travelMinutes += $mins;
                } else {
                    $workMinutes += $mins;
                }
            }

            $hourlyRate = (float) ($user->hourly_rate ?: 35.00);
            $travelRate = (float) ($user->travel_rate ?: 20.00);

            $earnedTravelPay = ($travelMinutes / 60) * $travelRate;
            $earnedWorkPay = ($workMinutes / 60) * $hourlyRate;
            $weeklyEarnedPay = $earnedTravelPay + $earnedWorkPay;

            // Van inventory parts
            $vanParts = InventoryItem::where('company_id', $companyId)
                ->where('stock_quantity', '>', 0)
                ->take(6)
                ->get();

            return Inertia::render('Technician/Dashboard', [
                'technician' => $user,
                'activeJob' => $activeJob,
                'currentTimerStartedAt' => $currentOpenLog?->started_at,
                'scheduledTodayJobs' => $scheduledTodayJobs,
                'allUpcomingJobs' => $allUpcomingJobs,
                'vanParts' => $vanParts,
                'stats' => [
                    'today_count' => $scheduledTodayJobs->count(),
                    'completed_this_week' => $completedThisWeek,
                    'weekly_minutes' => $totalMinutes,
                    'weekly_hours' => round($totalMinutes / 60, 2),
                    'travel_minutes' => $travelMinutes,
                    'work_minutes' => $workMinutes,
                    'hourly_rate' => $hourlyRate,
                    'travel_rate' => $travelRate,
                    'weekly_earned_pay' => round($weeklyEarnedPay, 2),
                ]
            ]);
        }

        // 2. DISPATCHER & OWNER DASHBOARD VIEW
        $now = Carbon::now();
        $startOfWeek = $now->copy()->startOfWeek();
        $endOfWeek = $now->copy()->endOfWeek();

        $activeJobsCount = ServiceJob::where('company_id', $companyId)
            ->whereIn('status', ['scheduled', 'en_route', 'in_progress'])
            ->count();

        $completedThisWeekCount = ServiceJob::where('company_id', $companyId)
            ->where('status', 'completed')
            ->whereBetween('updated_at', [$startOfWeek, $endOfWeek])
            ->count();

        // Revenue = sum of amount on real paid Transactions only (not final_cost on completed jobs)
        $revenueThisWeek = (float) Transaction::where('company_id', $companyId)
            ->where('status', 'paid')
            ->where('plan', 'invoice')
            ->whereBetween('created_at', [$startOfWeek, $endOfWeek])
            ->sum('amount') ?: 0.0;

        $activeTechniciansCount = User::where('company_id', $companyId)
            ->where('role', 'technician')
            ->where('status', '!=', 'off_duty')
            ->count();

        $recentJobs = ServiceJob::where('company_id', $companyId)
            ->with(['customer', 'technician'])
            ->latest()
            ->take(6)
            ->get();

        $technicians = User::where('company_id', $companyId)
            ->where('role', 'technician')
            ->with(['serviceJobs' => function ($q) {
                $q->whereIn('status', ['en_route', 'in_progress'])->with('customer');
            }])
            ->get();

        $customersCount = Customer::where('company_id', $companyId)->count();

        $weeklyTrends = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::today()->subDays($i);
            $dayJobs = ServiceJob::where('company_id', $companyId)
                ->whereDate('created_at', $date)
                ->count();
            // Daily revenue = sum from real paid Transaction records on that day
            $dayRevenue = (float) Transaction::where('company_id', $companyId)
                ->where('status', 'paid')
                ->where('plan', 'invoice')
                ->whereDate('created_at', $date)
                ->sum('amount') ?: 0.0;

            $weeklyTrends[] = [
                'day' => $date->format('D'),
                'jobs' => $dayJobs,
                'revenue' => round($dayRevenue, 2),
            ];
        }

        $totalJobsCount = ServiceJob::where('company_id', $companyId)->count();
        $completedTodayCount = ServiceJob::where('company_id', $companyId)
            ->where('status', 'completed')
            ->whereDate('updated_at', Carbon::today())
            ->count();

        $allCustomers = Customer::where('company_id', $companyId)->get();

        // Total revenue = all-time sum of real paid invoice transactions
        $totalRevenue = (float) Transaction::where('company_id', $companyId)
            ->where('status', 'paid')
            ->where('plan', 'invoice')
            ->sum('amount') ?: 0.0;

        // 📊 Operational Comparison Numbers & Trade Job Counts for Bar Chart
        $allCompanyJobs = ServiceJob::where('company_id', $companyId)->get();
        $hvacCount = 0;
        $plumbingCount = 0;
        $electricalCount = 0;
        $otherCount = 0;
        
        foreach ($allCompanyJobs as $j) {
            $text = strtolower($j->title . ' ' . ($j->description ?? ''));
            if (str_contains($text, 'hvac') || str_contains($text, 'heating') || str_contains($text, 'cooling') || str_contains($text, 'air') || str_contains($text, 'duct') || str_contains($text, 'chiller')) {
                $hvacCount++;
            } elseif (str_contains($text, 'plumb') || str_contains($text, 'pipe') || str_contains($text, 'valve') || str_contains($text, 'water') || str_contains($text, 'drain') || str_contains($text, 'leak')) {
                $plumbingCount++;
            } elseif (str_contains($text, 'electric') || str_contains($text, 'wire') || str_contains($text, 'breaker') || str_contains($text, 'power') || str_contains($text, 'lighting')) {
                $electricalCount++;
            } else {
                $otherCount++;
            }
        }

        $operationalBarData = [
            [
                'label' => 'Customers',
                'shortLabel' => 'Clients',
                'count' => $customersCount,
                'color' => '#06B6D4', // Cyan
                'subtext' => 'Registered Accounts',
            ],
            [
                'label' => 'Technicians',
                'shortLabel' => 'Techs',
                'count' => $technicians->count(),
                'color' => '#10B981', // Emerald
                'subtext' => 'Active Field Fleet',
            ],
            [
                'label' => 'Active Jobs',
                'shortLabel' => 'Active',
                'count' => $activeJobsCount,
                'color' => '#F59E0B', // Amber
                'subtext' => 'In Progress / Route',
            ],
            [
                'label' => 'Completed',
                'shortLabel' => 'Done',
                'count' => $completedTodayCount,
                'color' => '#8B5CF6', // Purple
                'subtext' => 'Completed Today',
            ],
            [
                'label' => 'HVAC Jobs',
                'shortLabel' => 'HVAC',
                'count' => $hvacCount,
                'color' => '#EC4899', // Pink
                'subtext' => 'Climate Systems',
            ],
            [
                'label' => 'Plumbing',
                'shortLabel' => 'Plumb',
                'count' => $plumbingCount,
                'color' => '#3B82F6', // Blue
                'subtext' => 'Piping & Drainage',
            ],
        ];

        return Inertia::render('Dashboard', [
            'totalJobsCount' => $totalJobsCount,
            'activeJobsCount' => $activeJobsCount,
            'completedTodayCount' => $completedTodayCount,
            'totalRevenue' => $totalRevenue,
            'technicians' => $technicians,
            'recentJobs' => $recentJobs,
            'customersCount' => $customersCount,
            'allCustomers' => $allCustomers,
            'weeklyTrends' => $weeklyTrends,
            'operationalBarData' => $operationalBarData,
            'activeServiceCategories' => $user->company ? $user->company->getActiveServiceCategories() : [],
            'companyCurrency' => $user->company?->currency ?: 'USD',
            'companyCurrencySymbol' => $user->company?->currency_symbol ?: '$',
        ]);
    }
}
