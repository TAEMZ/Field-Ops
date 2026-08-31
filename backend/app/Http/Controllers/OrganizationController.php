<?php

namespace App\Http\Controllers;

use App\Models\Company;
use App\Models\Customer;
use App\Models\ServiceJob;
use App\Models\User;
use App\Services\CurrencyCatalog;
use App\Services\TradeSectorCatalog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class OrganizationController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $company = $user->company;

        $teamMembersCount = User::where('company_id', $company->id)->count();
        $activeJobsCount = ServiceJob::where('company_id', $company->id)->count();
        $customersCount = Customer::where('company_id', $company->id)->count();

        return Inertia::render('Organization/Index', [
            'company' => $company,
            'tradeCatalog' => TradeSectorCatalog::all(),
            'activeCategories' => $company->getActiveServiceCategories(),
            'currencies' => CurrencyCatalog::all(),
            'stats' => [
                'team_members' => $teamMembersCount,
                'active_jobs' => $activeJobsCount,
                'customers' => $customersCount,
            ]
        ]);
    }

    public function update(Request $request)
    {
        $user = Auth::user();
        $company = $user->company;

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'logo_url' => 'nullable|string|max:500',
            'industry' => 'required|string|max:100',
            'currency' => 'nullable|string|max:10',
            'currency_symbol' => 'nullable|string|max:10',
            'service_categories' => 'nullable|array',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:50',
            'address' => 'nullable|string|max:255',
            'default_hourly_rate' => 'required|numeric|min:0',
            'default_travel_rate' => 'required|numeric|min:0',
            'timezone' => 'nullable|string|max:50',
        ]);

        if (!empty($validated['currency']) && empty($validated['currency_symbol'])) {
            $validated['currency_symbol'] = CurrencyCatalog::getSymbol($validated['currency'], '$');
        }

        $company->update($validated);

        return back()->with('success', 'Organization profile, operating currency, trade sectors, and default rates updated!');
    }

    public function updatePassword(Request $request)
    {
        $user = Auth::user();

        $validated = $request->validate([
            'current_password' => 'required|current_password',
            'password' => 'required|string|min:6|confirmed',
        ]);

        $user->update([
            'password' => Hash::make($validated['password']),
        ]);

        return back()->with('success', 'Your password has been updated securely!');
    }
}
