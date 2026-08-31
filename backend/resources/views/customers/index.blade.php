@extends('layouts.app')

@section('title', 'FieldOps - Customers CRM')
@section('header_title', 'Customer & Client Directory')

@section('header_actions')
    <button class="btn btn-primary" onclick="openNewCustomerModal()">
        <i class="fa-solid fa-user-plus"></i> Add New Customer
    </button>
@endsection

@section('content')
    <!-- Search Bar -->
    <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 18px; margin-bottom: 24px;">
        <form method="GET" action="{{ route('customers.index') }}" style="display: flex; gap: 14px; align-items: center;">
            <div style="flex-grow: 1;">
                <input type="text" name="search" class="form-control" placeholder="Search customers by name, phone, email, or address..." value="{{ request('search') }}">
            </div>
            <button type="submit" class="btn btn-secondary">
                <i class="fa-solid fa-magnifying-glass"></i> Search
            </button>
            @if(request('search'))
                <a href="{{ route('customers.index') }}" class="btn btn-secondary" style="color: #F87171;">
                    <i class="fa-solid fa-xmark"></i> Clear
                </a>
            @endif
        </form>
    </div>

    <!-- Customer Cards Grid -->
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px;">
        @forelse($customers as $customer)
            <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 22px; display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <div style="width: 38px; height: 38px; border-radius: 10px; background: rgba(16, 185, 129, 0.15); color: #34D399; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700;">
                                {{ strtoupper(substr($customer->name, 0, 2)) }}
                            </div>
                            <div>
                                <h3 style="font-size: 15px; font-weight: 700; color: #FFF;">{{ $customer->name }}</h3>
                                <span style="font-size: 11px; color: var(--text-dim);"><i class="fa-solid fa-calendar-check"></i> {{ $customer->service_jobs_count }} Total Work Orders</span>
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; font-size: 13px;">
                        <div style="color: #60A5FA;">
                            <i class="fa-solid fa-phone" style="width: 18px;"></i> {{ $customer->phone }}
                        </div>
                        @if($customer->email)
                            <div style="color: var(--text-muted);">
                                <i class="fa-solid fa-envelope" style="width: 18px;"></i> {{ $customer->email }}
                            </div>
                        @endif
                        <div style="color: #E2E8F0; line-height: 1.4;">
                            <i class="fa-solid fa-location-dot" style="width: 18px; color: #EF4444;"></i> {{ $customer->address }}
                            @if($customer->city), {{ $customer->city }} {{ $customer->postal_code }}@endif
                        </div>
                    </div>

                    @if($customer->notes)
                        <div style="font-size: 12px; color: #FDE68A; background: rgba(245, 158, 11, 0.08); padding: 10px; border-radius: var(--radius-sm); border: 1px solid rgba(245, 158, 11, 0.2); margin-bottom: 16px;">
                            <i class="fa-solid fa-info-circle"></i> {{ $customer->notes }}
                        </div>
                    @endif
                </div>

                <div style="border-top: 1px solid var(--border-color); padding-top: 14px; display: flex; justify-content: space-between; align-items: center;">
                    <a href="https://maps.google.com/?q={{ urlencode($customer->address . ' ' . $customer->city) }}" target="_blank" class="btn btn-secondary btn-sm" style="font-size: 11px;">
                        <i class="fa-solid fa-location-arrow"></i> Map
                    </a>
                    <a href="{{ route('jobs.index', ['search' => $customer->name]) }}" class="btn btn-secondary btn-sm" style="font-size: 11px;">
                        View Jobs <i class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        @empty
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
                No customers found matching your search.
            </div>
        @endforelse
    </div>

    <!-- Modal: Add New Customer -->
    <div class="modal-overlay" id="newCustomerModal">
        <div class="modal-card">
            <div class="modal-header">
                <h3><i class="fa-solid fa-user-plus" style="color: #10B981; margin-right: 8px;"></i> Add New Customer</h3>
                <button type="button" onclick="closeNewCustomerModal()" style="background: none; border: none; color: var(--text-dim); font-size: 18px; cursor: pointer;">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <form action="{{ route('customers.store') }}" method="POST">
                @csrf
                <div class="form-group">
                    <label class="form-label">Customer / Business Name *</label>
                    <input type="text" name="name" class="form-control" placeholder="e.g. Acme Corporation or Jane Doe" required>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Phone Number *</label>
                        <input type="text" name="phone" class="form-control" placeholder="+1 (555) 000-0000" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" name="email" class="form-control" placeholder="contact@domain.com">
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Street Address *</label>
                    <input type="text" name="address" class="form-control" placeholder="e.g. 1234 Commercial Boulevard, Suite 100" required>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">City</label>
                        <input type="text" name="city" class="form-control" placeholder="Springfield">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Postal / Zip Code</label>
                        <input type="text" name="postal_code" class="form-control" placeholder="97477">
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Access Instructions / Service Notes</label>
                    <textarea name="notes" class="form-control" rows="2" placeholder="Gate codes, parking instructions, pet warnings..."></textarea>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                    <button type="button" class="btn btn-secondary" onclick="closeNewCustomerModal()">Cancel</button>
                    <button type="submit" class="btn btn-success"><i class="fa-solid fa-check"></i> Save Customer</button>
                </div>
            </form>
        </div>
    </div>
@endsection

@section('scripts')
<script>
    function openNewCustomerModal() {
        document.getElementById('newCustomerModal').classList.add('active');
    }

    function closeNewCustomerModal() {
        document.getElementById('newCustomerModal').classList.remove('active');
    }
</script>
@endsection
