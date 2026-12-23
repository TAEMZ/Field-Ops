<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BillingController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\CustomerPortalController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\EstimateController;
use App\Http\Controllers\InvoicePaymentController;
use App\Http\Controllers\PaymentKanbanController;
use App\Http\Controllers\InventoryController;
use App\Http\Controllers\JobController;
use App\Http\Controllers\MapController;
use App\Http\Controllers\OnboardingController;
use App\Http\Controllers\OrganizationController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\TechnicianController;
use App\Http\Controllers\TimesheetController;
use Illuminate\Support\Facades\Route;

// 1. Public Authentication & Client Portal Routes
Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register'])->name('register');
Route::get('/auth/google/redirect', [AuthController::class, 'redirectToGoogle'])->name('auth.google.redirect');
Route::get('/auth/google/callback', [AuthController::class, 'handleGoogleCallback'])->name('auth.google.callback');
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Public Customer Live Tracking Page (No auth required)
Route::get('/track/{jobNumber}', [CustomerPortalController::class, 'track'])->name('portal.track');

// Public Online Invoice Payment via Chapa Gateway (No auth required)
Route::get('/invoices/{id}/pay', [InvoicePaymentController::class, 'checkout'])->name('invoices.pay');
Route::get('/invoices/payment/callback', [InvoicePaymentController::class, 'callback'])->name('invoices.payment.callback');
Route::get('/invoices/{jobNumber}/payment-success', [InvoicePaymentController::class, 'success'])->name('invoices.payment.success');

// Public Marketing Landing Page
Route::get('/', function () {
    if (Illuminate\Support\Facades\Auth::check()) {
        return redirect()->route('dashboard');
    }
    return Inertia\Inertia::render('Welcome');
})->name('welcome');

// 2. Protected SaaS Operations Routes (Auth Required)
Route::middleware(['auth'])->group(function () {
    // Live Analytics & Operations Cockpit
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // 📅 Feature 1: Visual Dispatch Schedule & Timeline
    Route::get('/schedule', [ScheduleController::class, 'index'])->name('schedule.index');

    // 📝 Feature 2: Quotes & Estimates Pipeline
    Route::get('/quotes', [EstimateController::class, 'index'])->name('quotes.index');
    Route::post('/quotes', [EstimateController::class, 'store'])->name('quotes.store');
    Route::get('/quotes/{id}', [EstimateController::class, 'show'])->name('quotes.show');
    Route::patch('/quotes/{id}/status', [EstimateController::class, 'updateStatus'])->name('quotes.updateStatus');
    Route::post('/quotes/{id}/convert', [EstimateController::class, 'convertToJob'])->name('quotes.convert');

    // 🗺️ Feature 3: Live Fleet GPS Map
    Route::get('/map', [MapController::class, 'index'])->name('map.index');

    // ⏱️ Feature 4: Labor Time Tracking & Timesheets
    Route::get('/timesheets', [TimesheetController::class, 'index'])->name('timesheets.index');

    // 📦 Feature 5: Van & Truck Inventory / Parts
    Route::get('/inventory', [InventoryController::class, 'index'])->name('inventory.index');
    Route::post('/inventory', [InventoryController::class, 'store'])->name('inventory.store');
    Route::patch('/inventory/{id}/stock', [InventoryController::class, 'updateStock'])->name('inventory.updateStock');
    Route::post('/inventory/assign-job', [InventoryController::class, 'assignToJob'])->name('inventory.assignJob');

    // Work Orders Management
    Route::get('/jobs', [JobController::class, 'index'])->name('jobs.index');
    Route::post('/jobs', [JobController::class, 'store'])->name('jobs.store');
    Route::get('/jobs/{id}', [JobController::class, 'show'])->name('jobs.show');
    Route::patch('/jobs/{id}/status', [JobController::class, 'updateStatus'])->name('jobs.updateStatus');
    Route::post('/jobs/{id}/parts', [JobController::class, 'addPart'])->name('jobs.addPart');
    Route::delete('/jobs/{id}/parts/{partId}', [JobController::class, 'removePart'])->name('jobs.removePart');
    Route::get('/jobs/{id}/invoice', [JobController::class, 'invoice'])->name('jobs.invoice');

    // Customers CRM
    Route::get('/customers', [CustomerController::class, 'index'])->name('customers.index');
    Route::post('/customers', [CustomerController::class, 'store'])->name('customers.store');

    // Technicians Fleet
    Route::get('/technicians', [TechnicianController::class, 'index'])->name('technicians.index');
    Route::post('/technicians', [TechnicianController::class, 'store'])->name('technicians.store');

    // Organization & Company Configuration
    Route::get('/organization', [OrganizationController::class, 'index'])->name('organization.index');
    Route::put('/organization', [OrganizationController::class, 'update'])->name('organization.update');
    Route::put('/organization/password', [OrganizationController::class, 'updatePassword'])->name('organization.password.update');

    // Multi-Tenant Onboarding Setup Wizard
    Route::get('/onboarding', [OnboardingController::class, 'index'])->name('onboarding.index');
    Route::post('/onboarding/complete', [OnboardingController::class, 'complete'])->name('onboarding.complete');

    // 💳 Feature 6: Invoices & Payments Kanban Pipeline
    Route::get('/payments', [PaymentKanbanController::class, 'index'])->name('payments.index');
    Route::post('/payments/{id}/mark-paid', [PaymentKanbanController::class, 'markPaid'])->name('payments.markPaid');

    // Chapa Billing & SaaS Subscriptions
    Route::get('/billing', [BillingController::class, 'index'])->name('billing.index');
    Route::post('/billing/subscribe', [BillingController::class, 'subscribe'])->name('billing.subscribe');
    Route::get('/billing/callback', [BillingController::class, 'callback'])->name('billing.callback');
});
