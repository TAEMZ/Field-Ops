<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\InventoryItem;
use App\Models\User;
use App\Services\CurrencyCatalog;
use App\Services\TradeSectorCatalog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class OnboardingController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $company = $user->company;

        return Inertia::render('Onboarding/Wizard', [
            'company' => $company,
            'user' => $user,
            'tradeCatalog' => TradeSectorCatalog::all(),
            'defaultCategories' => $company->getActiveServiceCategories(),
            'currencies' => CurrencyCatalog::all(),
        ]);
    }

    public function complete(Request $request)
    {
        $user = Auth::user();
        $company = $user->company;

        $validated = $request->validate([
            'company_name' => 'required|string|max:255',
            'logo_url' => 'nullable|string|max:500',
            'industry' => 'required|string|max:100',
            'currency' => 'nullable|string|max:10',
            'currency_symbol' => 'nullable|string|max:10',
            'service_categories' => 'nullable|array',
            'phone' => 'nullable|string|max:50',
            'address' => 'nullable|string|max:255',
            'default_hourly_rate' => 'required|numeric|min:10',
            'default_travel_rate' => 'required|numeric|min:0',
            'first_technician_name' => 'nullable|string|max:255',
            'first_technician_email' => 'nullable|email|max:255',
            'first_technician_phone' => 'nullable|string|max:50',
            'first_technician_password' => 'nullable|string|min:6',
        ]);

        $currencyCode = $validated['currency'] ?? 'USD';
        $currencySymbol = $validated['currency_symbol'] ?? CurrencyCatalog::getSymbol($currencyCode, '$');

        // 1. Update Company Profile
        $company->update([
            'name' => $validated['company_name'],
            'logo_url' => $validated['logo_url'] ?? null,
            'industry' => $validated['industry'],
            'currency' => $currencyCode,
            'currency_symbol' => $currencySymbol,
            'service_categories' => $validated['service_categories'] ?? [],
            'phone' => $validated['phone'] ?? null,
            'address' => $validated['address'] ?? null,
            'default_hourly_rate' => $validated['default_hourly_rate'],
            'default_travel_rate' => $validated['default_travel_rate'],
            'onboarding_completed' => true,
        ]);

        // 2. Optionally create the first technician with custom password
        if (!empty($validated['first_technician_name']) && !empty($validated['first_technician_email'])) {
            User::updateOrCreate(
                [
                    'email' => $validated['first_technician_email'],
                ],
                [
                    'company_id' => $company->id,
                    'name' => $validated['first_technician_name'],
                    'phone' => $validated['first_technician_phone'] ?: '+1-555-0199',
                    'role' => 'technician',
                    'specialty' => $validated['industry'],
                    'hourly_rate' => $validated['default_hourly_rate'],
                    'travel_rate' => $validated['default_travel_rate'],
                    'status' => 'available',
                    'password' => Hash::make($validated['first_technician_password'] ?: 'password123'),
                ]
            );
        }

        // 3. Seed Industry Trade Catalog Presets if empty
        if (InventoryItem::where('company_id', $company->id)->count() === 0) {
            $this->seedTradeInventory($company->id, $validated['industry']);
        }

        return redirect('/dashboard')->with('success', 'Company profile setup complete! Welcome to FieldOps.');
    }

    private function seedTradeInventory(int $companyId, string $industry): void
    {
        $presets = [
            'Plumbing & Pipefitting' => [
                ['name' => '3/4" Copper Ball Valve', 'sku' => 'VALV-34-CP', 'cost' => 12.00, 'price' => 28.00, 'qty' => 25],
                ['name' => 'PEX-A Tubing Coil 100ft', 'sku' => 'PEX-100-BLU', 'cost' => 45.00, 'price' => 95.00, 'qty' => 10],
                ['name' => 'Submersible Sump Pump 1/2 HP', 'sku' => 'PUMP-50-SUB', 'cost' => 110.00, 'price' => 260.00, 'qty' => 6],
            ],
            'HVAC & Refrigeration' => [
                ['name' => 'R-410A Refrigerant Tank 25lb', 'sku' => 'REF-410A-25', 'cost' => 180.00, 'price' => 380.00, 'qty' => 5],
                ['name' => 'Dual Run Capacitor 45/5 MFD', 'sku' => 'CAP-45-5', 'cost' => 14.00, 'price' => 45.00, 'qty' => 20],
                ['name' => 'Smart Programmable Thermostat', 'sku' => 'STAT-SMART-V2', 'cost' => 85.00, 'price' => 195.00, 'qty' => 8],
            ],
            'Electrical & Wiring' => [
                ['name' => '200A Main Service Panel Breaker', 'sku' => 'BRK-200A-MN', 'cost' => 95.00, 'price' => 220.00, 'qty' => 4],
                ['name' => 'Romex 12/2 NM-B Wire 250ft', 'sku' => 'WIRE-122-250', 'cost' => 80.00, 'price' => 165.00, 'qty' => 8],
                ['name' => 'GFCI 20A Duplex Outlet Pack', 'sku' => 'GFCI-20A-PK', 'cost' => 22.00, 'price' => 55.00, 'qty' => 15],
            ],
        ];

        $items = $presets[$industry] ?? $presets['Plumbing & Pipefitting'];

        foreach ($items as $item) {
            InventoryItem::create([
                'company_id' => $companyId,
                'name' => $item['name'],
                'sku' => $item['sku'],
                'category' => $industry,
                'stock_quantity' => $item['qty'],
                'min_threshold' => 5,
                'unit_cost' => $item['cost'],
                'unit_price' => $item['price'],
            ]);
        }
    }
}
