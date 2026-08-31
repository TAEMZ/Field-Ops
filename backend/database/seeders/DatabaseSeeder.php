<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\Customer;
use App\Models\Estimate;
use App\Models\EstimateItem;
use App\Models\InventoryItem;
use App\Models\ServiceJob;
use App\Models\TimeLog;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Primary Company Account
        $company = Company::create([
            'name' => 'Apex Field Services',
            'email' => 'contact@apexservices.io',
            'phone' => '+1 (555) 234-5678',
            'address' => '100 Enterprise Way, Suite 400',
            'plan' => 'pro',
            'timezone' => 'America/New_York',
        ]);

        // 2. Owner / Dispatcher Account
        $owner = User::create([
            'company_id' => $company->id,
            'name' => 'Business Owner',
            'email' => 'admin@fieldops.io',
            'password' => Hash::make('password123'),
            'role' => 'owner',
            'phone' => '+1 (555) 000-0000',
            'specialty' => 'Operations & Dispatch',
            'status' => 'available',
        ]);

        // 3. Field Technicians
        $tech1 = User::create([
            'company_id' => $company->id,
            'name' => 'Marcus Vance',
            'email' => 'marcus@apexservices.io',
            'password' => Hash::make('password123'),
            'role' => 'technician',
            'phone' => '+1 (555) 301-4491',
            'specialty' => 'HVAC & Climate Control',
            'status' => 'on_job',
        ]);

        $tech2 = User::create([
            'company_id' => $company->id,
            'name' => 'Elena Cruz',
            'email' => 'elena@apexservices.io',
            'password' => Hash::make('password123'),
            'role' => 'technician',
            'phone' => '+1 (555) 782-1102',
            'specialty' => 'Plumbing & Pipefitting',
            'status' => 'available',
        ]);

        // 4. Customers
        $cust1 = Customer::create([
            'company_id' => $company->id,
            'name' => 'Highland Luxury Suites',
            'email' => 'manager@highlandsuites.com',
            'phone' => '+1 (555) 890-1234',
            'address' => '742 Evergreen Terrace, Suite 10',
            'latitude' => 40.7128,
            'longitude' => -74.0060,
        ]);

        $cust2 = Customer::create([
            'company_id' => $company->id,
            'name' => 'Summit Commercial Center',
            'email' => 'ops@summitcenter.org',
            'phone' => '+1 (555) 678-9911',
            'address' => '500 Grand Ave, Building B',
            'latitude' => 40.7306,
            'longitude' => -73.9352,
        ]);

        // 5. Active Service Jobs
        $job1 = ServiceJob::create([
            'company_id' => $company->id,
            'customer_id' => $cust1->id,
            'technician_id' => $tech1->id,
            'job_number' => 'JOB-8921',
            'title' => 'Commercial Chiller Diagnostic & Repair',
            'description' => 'Unit 4 rooftop condenser failure. Check refrigerant levels and replace dual run capacitor.',
            'priority' => 'high',
            'status' => 'in_progress',
            'scheduled_at' => now()->startOfWeek()->addHours(10),
            'estimated_cost' => 450.00,
            'customer_notes' => 'Roof hatch code #8821. Keycard at security desk.',
        ]);

        $job2 = ServiceJob::create([
            'company_id' => $company->id,
            'customer_id' => $cust2->id,
            'technician_id' => $tech2->id,
            'job_number' => 'JOB-4410',
            'title' => 'Main Water Supply Valve Replacement',
            'description' => 'Replace leaking 3/4 inch ball valve in basement riser.',
            'priority' => 'urgent',
            'status' => 'scheduled',
            'scheduled_at' => now()->startOfWeek()->addDays(1)->addHours(14),
            'estimated_cost' => 320.00,
            'customer_notes' => 'Shut-off access in room B-12.',
        ]);

        // 6. Time Logs
        TimeLog::create([
            'service_job_id' => $job1->id,
            'technician_id' => $tech1->id,
            'type' => 'work',
            'started_at' => now()->subHours(2),
            'ended_at' => now(),
            'duration_minutes' => 120,
        ]);

        // 7. Inventory Catalog
        $item1 = InventoryItem::create([
            'company_id' => $company->id,
            'sku' => 'VALV-34-CP',
            'name' => '3/4 inch Copper Ball Valve',
            'category' => 'Plumbing & Pipefitting',
            'stock_quantity' => 18,
            'min_threshold' => 5,
            'unit_cost' => 14.50,
            'unit_price' => 38.00,
        ]);

        $item2 = InventoryItem::create([
            'company_id' => $company->id,
            'sku' => 'CAP-45-5',
            'name' => '45/5 MFD Dual Run Capacitor',
            'category' => 'HVAC & Refrigeration',
            'stock_quantity' => 4, // Low stock!
            'min_threshold' => 6,
            'unit_cost' => 18.00,
            'unit_price' => 55.00,
        ]);

        $item3 = InventoryItem::create([
            'company_id' => $company->id,
            'sku' => 'BRK-2P-40A',
            'name' => '40 Amp Double-Pole Circuit Breaker',
            'category' => 'Electrical & Wiring',
            'stock_quantity' => 25,
            'min_threshold' => 8,
            'unit_cost' => 22.00,
            'unit_price' => 60.00,
        ]);

        // 8. Sample Quote / Estimate
        $quote = Estimate::create([
            'company_id' => $company->id,
            'customer_id' => $cust1->id,
            'estimate_number' => 'EST-1094',
            'title' => 'Complete HVAC Rooftop Unit Overhaul',
            'description' => 'Seasonal multi-zone heat pump maintenance, coil cleaning, and compressor motor replacement.',
            'status' => 'approved',
            'subtotal' => 1200.00,
            'tax_rate' => 8.00,
            'tax_amount' => 96.00,
            'total' => 1296.00,
            'valid_until' => now()->addDays(30),
            'client_notes' => '50% deposit upon approval. Work guaranteed for 12 months.',
        ]);

        EstimateItem::create([
            'estimate_id' => $quote->id,
            'description' => 'Labor: Master HVAC Technician Diagnostic & Overhaul (8 Hours)',
            'quantity' => 8,
            'unit_price' => 100.00,
            'total' => 800.00,
        ]);

        EstimateItem::create([
            'estimate_id' => $quote->id,
            'description' => 'Commercial Blower Motor & Dual Run Capacitor Assembly',
            'quantity' => 1,
            'unit_price' => 400.00,
            'total' => 400.00,
        ]);
    }
}
