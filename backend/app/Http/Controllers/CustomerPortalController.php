<?php

namespace App\Http\Controllers;

use App\Models\ServiceJob;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerPortalController extends Controller
{
    public function track($jobNumber)
    {
        $job = ServiceJob::where('job_number', $jobNumber)
            ->with([
                'company:id,name,email,phone,address',
                'customer:id,name,phone,address',
                'technician:id,name,specialty,phone',
                'attachments',
                'jobParts.inventoryItem:id,name,sku'
            ])
            ->firstOrFail();

        return Inertia::render('Portal/Track', [
            'job' => $job,
        ]);
    }
}
