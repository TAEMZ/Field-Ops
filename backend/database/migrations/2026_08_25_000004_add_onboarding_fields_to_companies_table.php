<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            if (!Schema::hasColumn('companies', 'industry')) {
                $table->string('industry')->default('Plumbing & HVAC')->after('name');
            }
            if (!Schema::hasColumn('companies', 'onboarding_completed')) {
                $table->boolean('onboarding_completed')->default(true)->after('industry');
            }
            if (!Schema::hasColumn('companies', 'phone')) {
                $table->string('phone')->nullable()->after('onboarding_completed');
            }
            if (!Schema::hasColumn('companies', 'address')) {
                $table->string('address')->nullable()->after('phone');
            }
            if (!Schema::hasColumn('companies', 'default_hourly_rate')) {
                $table->decimal('default_hourly_rate', 8, 2)->default(35.00)->after('address');
            }
            if (!Schema::hasColumn('companies', 'default_travel_rate')) {
                $table->decimal('default_travel_rate', 8, 2)->default(20.00)->after('default_hourly_rate');
            }
        });
    }

    public function down(): void
    {
        Schema::table('companies', function (Blueprint $table) {
            $table->dropColumn([
                'industry',
                'onboarding_completed',
                'phone',
                'address',
                'default_hourly_rate',
                'default_travel_rate'
            ]);
        });
    }
};
