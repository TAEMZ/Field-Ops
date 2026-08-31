@extends('layouts.app')

@section('title', 'FieldOps - Field Technicians Team')
@section('header_title', 'Technicians & Mobile Workforce')

@section('header_actions')
    <button class="btn btn-primary" onclick="openNewTechModal()">
        <i class="fa-solid fa-user-plus"></i> Register Technician
    </button>
@endsection

@section('content')
    <!-- Team Info Banner -->
    <div style="background: linear-gradient(135deg, rgba(59, 130, 246, 0.12), rgba(6, 182, 212, 0.08)); border: 1px solid rgba(59, 130, 246, 0.25); border-radius: var(--radius-lg); padding: 20px 24px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
        <div>
            <h3 style="font-size: 16px; font-weight: 700; color: #FFF; margin-bottom: 4px;">
                <i class="fa-brands fa-flutter" style="color: #60A5FA; margin-right: 6px;"></i> Flutter Mobile App Access
            </h3>
            <p style="font-size: 13px; color: var(--text-muted);">
                Technicians use these email credentials to log in to the <strong>FieldOps Mobile App</strong> (iOS & Android) to receive jobs, navigate, take photos, and collect client signatures.
            </p>
        </div>
        <div style="text-align: right;">
            <span style="font-size: 24px; font-weight: 800; color: #60A5FA;">{{ $technicians->count() }}</span>
            <div style="font-size: 11px; color: var(--text-dim); text-transform: uppercase; font-weight: 700;">Field Techs</div>
        </div>
    </div>

    <!-- Technicians Roster Grid -->
    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 20px;">
        @foreach($technicians as $tech)
            <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px; display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <!-- Header with Avatar & Live Status -->
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div style="width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #2563EB, #06B6D4); color: white; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; box-shadow: 0 4px 12px var(--primary-glow);">
                                {{ strtoupper(substr($tech->name, 0, 2)) }}
                            </div>
                            <div>
                                <h3 style="font-size: 16px; font-weight: 700; color: #FFF;">{{ $tech->name }}</h3>
                                <span style="font-size: 12px; color: #60A5FA; font-weight: 600;">
                                    <i class="fa-solid fa-wrench" style="font-size: 10px;"></i> {{ $tech->specialty ?? 'General Service' }}
                                </span>
                            </div>
                        </div>

                        <span style="padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; text-transform: capitalize; background: {{ $tech->status === 'on_job' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)' }}; color: {{ $tech->status === 'on_job' ? '#FBBF24' : '#34D399' }}; border: 1px solid {{ $tech->status === 'on_job' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)' }};">
                            <i class="fa-solid fa-circle" style="font-size: 7px; margin-right: 4px;"></i> {{ str_replace('_', ' ', $tech->status) }}
                        </span>
                    </div>

                    <!-- Contact Details -->
                    <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 12px; margin-bottom: 16px; font-size: 13px; display: flex; flex-direction: column; gap: 6px;">
                        <div style="color: var(--text-muted);">
                            <i class="fa-solid fa-envelope" style="width: 18px; color: var(--text-dim);"></i> {{ $tech->email }}
                        </div>
                        <div style="color: var(--text-muted);">
                            <i class="fa-solid fa-phone" style="width: 18px; color: var(--text-dim);"></i> {{ $tech->phone ?? 'Not set' }}
                        </div>
                    </div>

                    <!-- Work Order Stats -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;">
                        <div style="background: rgba(59, 130, 246, 0.08); padding: 10px; border-radius: var(--radius-sm); text-align: center; border: 1px solid rgba(59, 130, 246, 0.2);">
                            <div style="font-size: 18px; font-weight: 800; color: #60A5FA;">{{ $tech->active_jobs_count }}</div>
                            <div style="font-size: 11px; color: var(--text-dim); text-transform: uppercase; font-weight: 600;">Active Jobs</div>
                        </div>
                        <div style="background: rgba(16, 185, 129, 0.08); padding: 10px; border-radius: var(--radius-sm); text-align: center; border: 1px solid rgba(16, 185, 129, 0.2);">
                            <div style="font-size: 18px; font-weight: 800; color: #34D399;">{{ $tech->completed_jobs_count }}</div>
                            <div style="font-size: 11px; color: var(--text-dim); text-transform: uppercase; font-weight: 600;">Completed</div>
                        </div>
                    </div>

                    <!-- Current Dispatched Work Orders -->
                    <div>
                        <div style="font-size: 11px; font-weight: 700; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
                            Assigned Work Orders
                        </div>
                        <div style="display: flex; flex-direction: column; gap: 6px;">
                            @forelse($tech->assignedJobs as $assigned)
                                <a href="{{ route('jobs.show', $assigned->id) }}" style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.03); padding: 8px 10px; border-radius: 6px; text-decoration: none; color: inherit; font-size: 12px; border: 1px solid var(--border-color);">
                                    <span style="font-weight: 600; color: #FFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 180px;">
                                        {{ $assigned->title }}
                                    </span>
                                    <span class="badge badge-{{ $assigned->status }}" style="font-size: 9px; padding: 2px 6px;">
                                        {{ str_replace('_', ' ', $assigned->status) }}
                                    </span>
                                </a>
                            @empty
                                <div style="font-size: 12px; color: var(--text-dim); padding: 6px 0;">No active assignments. Ready for dispatch!</div>
                            @endforelse
                        </div>
                    </div>
                </div>

                <div style="border-top: 1px solid var(--border-color); padding-top: 14px; margin-top: 16px;">
                    <a href="{{ route('jobs.index', ['technician_id' => $tech->id]) }}" class="btn btn-secondary btn-sm" style="width: 100%; justify-content: center; font-size: 12px;">
                        <i class="fa-solid fa-clipboard-list"></i> View All {{ $tech->name }}'s Jobs
                    </a>
                </div>
            </div>
        @endforeach
    </div>

    <!-- Modal: Register New Technician -->
    <div class="modal-overlay" id="newTechModal">
        <div class="modal-card">
            <div class="modal-header">
                <h3><i class="fa-solid fa-user-plus" style="color: #3B82F6; margin-right: 8px;"></i> Register Field Technician</h3>
                <button type="button" onclick="closeNewTechModal()" style="background: none; border: none; color: var(--text-dim); font-size: 18px; cursor: pointer;">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <form action="{{ route('technicians.store') }}" method="POST">
                @csrf
                <div class="form-group">
                    <label class="form-label">Full Name *</label>
                    <input type="text" name="name" class="form-control" placeholder="e.g. Jordan Miller" required>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Email Address (Login for Flutter) *</label>
                        <input type="email" name="email" class="form-control" placeholder="jordan@apex.com" required>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Password *</label>
                        <input type="password" name="password" class="form-control" placeholder="Min 6 characters" value="password123" required>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Phone Number</label>
                        <input type="text" name="phone" class="form-control" placeholder="+1 (555) 000-0000">
                    </div>

                    <div class="form-group">
                        <label class="form-label">Trade Specialty *</label>
                        <select name="specialty" class="form-control" required>
                            <option value="Plumbing & Pipefitting">Plumbing & Pipefitting</option>
                            <option value="HVAC & Climate Control">HVAC & Climate Control</option>
                            <option value="Electrical & Solar">Electrical & Solar</option>
                            <option value="Appliance Repair">Appliance Repair</option>
                            <option value="Roofing & Siding">Roofing & Siding</option>
                            <option value="General Handyman">General Handyman</option>
                        </select>
                    </div>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                    <button type="button" class="btn btn-secondary" onclick="closeNewTechModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary"><i class="fa-solid fa-check"></i> Create Technician Account</button>
                </div>
            </form>
        </div>
    </div>
@endsection

@section('scripts')
<script>
    function openNewTechModal() {
        document.getElementById('newTechModal').classList.add('active');
    }

    function closeNewTechModal() {
        document.getElementById('newTechModal').classList.remove('active');
    }
</script>
@endsection
