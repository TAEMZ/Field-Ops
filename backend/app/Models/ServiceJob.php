<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ServiceJob extends Model
{
    use HasFactory;

    protected $table = 'service_jobs';

    protected $fillable = [
        'company_id',
        'customer_id',
        'technician_id',
        'job_number',
        'title',
        'description',
        'priority',
        'status',
        'scheduled_at',
        'started_at',
        'completed_at',
        'estimated_cost',
        'final_cost',
        'customer_notes',
        'technician_notes',
    ];

    protected function casts(): array
    {
        return [
            'scheduled_at' => 'datetime',
            'started_at' => 'datetime',
            'completed_at' => 'datetime',
            'estimated_cost' => 'decimal:2',
            'final_cost' => 'decimal:2',
        ];
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function technician(): BelongsTo
    {
        return $this->belongsTo(User::class, 'technician_id');
    }

    public function attachments(): HasMany
    {
        return $this->hasMany(JobAttachment::class);
    }

    public function timeLogs(): HasMany
    {
        return $this->hasMany(TimeLog::class);
    }

    public function jobParts(): HasMany
    {
        return $this->hasMany(JobPart::class, 'service_job_id');
    }

    public function parts(): HasMany
    {
        return $this->hasMany(JobPart::class, 'service_job_id');
    }

    public function transactions(): HasMany
    {
        return $this->hasMany(Transaction::class, 'service_job_id');
    }

    public function estimate(): HasMany
    {
        return $this->hasMany(Estimate::class);
    }
}
