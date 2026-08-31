<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class JobPart extends Model
{
    use HasFactory;

    protected $fillable = [
        'service_job_id',
        'inventory_item_id',
        'quantity',
        'unit_price',
        'total',
    ];

    protected $casts = [
        'quantity' => 'integer',
        'unit_price' => 'decimal:2',
        'total' => 'decimal:2',
    ];

    protected $appends = [
        'total_price',
    ];

    public function getTotalPriceAttribute(): float
    {
        if ($this->total && (float) $this->total > 0) {
            return (float) $this->total;
        }
        $unitPrice = (float) ($this->unit_price ?: ($this->inventoryItem?->unit_price ?: 0));
        $qty = (int) ($this->quantity ?: 1);
        return round($unitPrice * $qty, 2);
    }

    public function serviceJob(): BelongsTo
    {
        return $this->belongsTo(ServiceJob::class);
    }

    public function inventoryItem(): BelongsTo
    {
        return $this->belongsTo(InventoryItem::class);
    }
}
