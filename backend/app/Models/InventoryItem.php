<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class InventoryItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'company_id',
        'sku',
        'name',
        'category',
        'stock_quantity',
        'min_threshold',
        'unit_cost',
        'unit_price',
    ];

    protected $casts = [
        'stock_quantity' => 'integer',
        'min_threshold' => 'integer',
        'unit_cost' => 'decimal:2',
        'unit_price' => 'decimal:2',
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function jobParts(): HasMany
    {
        return $this->hasMany(JobPart::class);
    }

    public function isLowStock(): bool
    {
        return $this->stock_quantity <= $this->min_threshold;
    }
}
