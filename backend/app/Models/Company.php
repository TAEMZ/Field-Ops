<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Company extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'logo_url',
        'email',
        'phone',
        'address',
        'industry',
        'currency',
        'currency_symbol',
        'service_categories',
        'onboarding_completed',
        'default_hourly_rate',
        'default_travel_rate',
        'plan',
        'timezone',
    ];

    protected $casts = [
        'service_categories' => 'array',
        'onboarding_completed' => 'boolean',
        'default_hourly_rate' => 'decimal:2',
        'default_travel_rate' => 'decimal:2',
    ];

    /**
     * Get active configured trade sectors for this company.
     */
    public function getActiveServiceCategories(): array
    {
        if (!empty($this->service_categories) && is_array($this->service_categories)) {
            return $this->service_categories;
        }

        return \App\Services\TradeSectorCatalog::getDefaultCategoriesForIndustry($this->industry);
    }

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function customers(): HasMany
    {
        return $this->hasMany(Customer::class);
    }

    public function serviceJobs(): HasMany
    {
        return $this->hasMany(ServiceJob::class);
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class);
    }

    /**
     * Get the feature limits and quotas for the company's active plan.
     */
    public function getPlanLimits(): array
    {
        $plan = $this->plan ?? 'starter';

        return match ($plan) {
            'enterprise' => [
                'name' => 'Enterprise Fleet',
                'max_technicians' => null, // Unlimited
                'max_jobs_per_month' => null, // Unlimited
                'has_digital_signatures' => true,
                'has_gps_tracking' => true,
                'has_custom_export' => true,
            ],
            'pro' => [
                'name' => 'Pro Growth Plan',
                'max_technicians' => 15,
                'max_jobs_per_month' => null, // Unlimited
                'has_digital_signatures' => true,
                'has_gps_tracking' => true,
                'has_custom_export' => true,
            ],
            default => [
                'name' => 'Starter Plan',
                'max_technicians' => 3,
                'max_jobs_per_month' => 50,
                'has_digital_signatures' => false,
                'has_gps_tracking' => true,
                'has_custom_export' => false,
            ],
        };
    }

    /**
     * Check if the company is allowed to register another field technician.
     */
    public function canAddTechnician(): bool
    {
        $limits = $this->getPlanLimits();
        if ($limits['max_technicians'] === null) {
            return true;
        }

        $currentTechs = $this->users()->where('role', 'technician')->count();
        return $currentTechs < $limits['max_technicians'];
    }

    /**
     * Check if the company is allowed to dispatch another service job.
     */
    public function canCreateJob(): bool
    {
        $limits = $this->getPlanLimits();
        if ($limits['max_jobs_per_month'] === null) {
            return true;
        }

        $jobsThisMonth = $this->serviceJobs()
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();

        return $jobsThisMonth < $limits['max_jobs_per_month'];
    }

    /**
     * Get current quota usage stats for frontend display.
     */
    public function getUsageStats(): array
    {
        $limits = $this->getPlanLimits();

        $techCount = $this->users()->where('role', 'technician')->count();
        $monthlyJobCount = $this->serviceJobs()
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->count();

        return [
            'plan' => $this->plan ?? 'starter',
            'plan_name' => $limits['name'],
            'technicians' => [
                'used' => $techCount,
                'max' => $limits['max_technicians'],
                'can_add' => $this->canAddTechnician(),
            ],
            'jobs' => [
                'used' => $monthlyJobCount,
                'max' => $limits['max_jobs_per_month'],
                'can_create' => $this->canCreateJob(),
            ],
            'features' => [
                'has_digital_signatures' => $limits['has_digital_signatures'],
                'has_gps_tracking' => $limits['has_gps_tracking'],
            ],
        ];
    }
}
