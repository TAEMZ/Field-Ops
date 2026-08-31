@extends('layouts.app')

@section('title', 'FieldOps - Live Dispatch Dashboard')
@section('header_title', 'Dispatch & Operations Dashboard')

@section('header_actions')
    <button class="btn btn-primary" onclick="openNewJobModal()">
        <i class="fa-solid fa-plus"></i> Dispatch New Job
    </button>
@endsection

@section('content')
    <!-- KPI Metric Cards Grid -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 32px;">
        
        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Active Field Jobs</span>
                <div style="width: 36px; height: 36px; border-radius: 10px; background: rgba(59, 130, 246, 0.15); color: #60A5FA; display: flex; align-items: center; justify-content: center; font-size: 16px;">
                    <i class="fa-solid fa-bolt"></i>
                </div>
            </div>
            <div style="font-size: 28px; font-weight: 800; color: #FFF; margin-bottom: 4px;">{{ $activeJobsCount }}</div>
            <div style="font-size: 12px; color: #34D399; display: flex; align-items: center; gap: 4px;">
                <i class="fa-solid fa-arrow-trend-up"></i> Live in progress & dispatched
            </div>
        </div>

        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Completed Today</span>
                <div style="width: 36px; height: 36px; border-radius: 10px; background: rgba(16, 185, 129, 0.15); color: #34D399; display: flex; align-items: center; justify-content: center; font-size: 16px;">
                    <i class="fa-solid fa-circle-check"></i>
                </div>
            </div>
            <div style="font-size: 28px; font-weight: 800; color: #FFF; margin-bottom: 4px;">{{ $completedTodayCount }}</div>
            <div style="font-size: 12px; color: var(--text-muted);">
                Total Jobs: {{ $totalJobsCount }}
            </div>
        </div>

        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Recorded Revenue</span>
                <div style="width: 36px; height: 36px; border-radius: 10px; background: rgba(245, 158, 11, 0.15); color: #FBBF24; display: flex; align-items: center; justify-content: center; font-size: 16px;">
                    <i class="fa-solid fa-dollar-sign"></i>
                </div>
            </div>
            <div style="font-size: 28px; font-weight: 800; color: #FFF; margin-bottom: 4px;">${{ number_format($totalRevenue, 2) }}</div>
            <div style="font-size: 12px; color: #34D399;">
                <i class="fa-solid fa-file-invoice-dollar"></i> Completed work orders
            </div>
        </div>

        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 22px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Technicians Team</span>
                <div style="width: 36px; height: 36px; border-radius: 10px; background: rgba(168, 85, 247, 0.15); color: #C084FC; display: flex; align-items: center; justify-content: center; font-size: 16px;">
                    <i class="fa-solid fa-users"></i>
                </div>
            </div>
            <div style="font-size: 28px; font-weight: 800; color: #FFF; margin-bottom: 4px;">{{ $technicians->count() }}</div>
            <div style="font-size: 12px; color: var(--text-muted);">
                Customers: {{ $customersCount }} registered
            </div>
        </div>

    </div>

    <!-- Main Content Layout: 2 Columns (Live Dispatches + Technician Roster) -->
    <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
        
        <!-- Left: Live Jobs Board -->
        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <div>
                    <h3 style="font-size: 16px; font-weight: 700; color: #FFF;">Recent Dispatched Jobs</h3>
                    <p style="font-size: 12px; color: var(--text-muted);">Real-time work orders synced with field technicians</p>
                </div>
                <a href="{{ route('jobs.index') }}" class="btn btn-secondary btn-sm">
                    View All <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>

            <div style="display: flex; flex-direction: column; gap: 14px;">
                @forelse($recentJobs as $job)
                    <div style="background-color: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 16px; display: flex; justify-content: space-between; align-items: center; transition: all 0.2s;" onmouseover="this.style.backgroundColor='rgba(255,255,255,0.05)'" onmouseout="this.style.backgroundColor='rgba(255,255,255,0.02)'">
                        <div style="display: flex; gap: 14px; align-items: flex-start;">
                            <div style="width: 42px; height: 42px; border-radius: 10px; background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(59, 130, 246, 0.2); display: flex; align-items: center; justify-content: center; color: #60A5FA; font-size: 18px; flex-shrink: 0;">
                                <i class="fa-solid fa-wrench"></i>
                            </div>
                            <div>
                                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                                    <span style="font-size: 11px; font-weight: 700; color: var(--text-dim);">{{ $job->job_number }}</span>
                                    <span class="badge badge-{{ $job->status }}">{{ str_replace('_', ' ', $job->status) }}</span>
                                    <span class="badge badge-{{ $job->priority }}">{{ $job->priority }}</span>
                                </div>
                                <h4 style="font-size: 14px; font-weight: 700; color: #FFF; margin-bottom: 4px;">
                                    <a href="{{ route('jobs.show', $job->id) }}" style="color: inherit; text-decoration: none;">{{ $job->title }}</a>
                                </h4>
                                <div style="font-size: 12px; color: var(--text-muted); display: flex; align-items: center; gap: 12px;">
                                    <span><i class="fa-solid fa-user" style="margin-right: 4px;"></i> {{ $job->customer->name }}</span>
                                    <span><i class="fa-solid fa-location-dot" style="margin-right: 4px;"></i> {{ $job->customer->address }}</span>
                                </div>
                            </div>
                        </div>

                        <div style="text-align: right; flex-shrink: 0;">
                            <div style="font-size: 14px; font-weight: 700; color: #FFF; margin-bottom: 4px;">
                                ${{ number_format($job->estimated_cost, 2) }}
                            </div>
                            <div style="font-size: 12px; color: var(--text-dim); margin-bottom: 8px;">
                                @if($job->technician)
                                    <span style="color: #60A5FA;"><i class="fa-solid fa-id-badge"></i> {{ $job->technician->name }}</span>
                                @else
                                    <span style="color: #F87171;"><i class="fa-solid fa-triangle-exclamation"></i> Unassigned</span>
                                @endif
                            </div>
                            <a href="{{ route('jobs.show', $job->id) }}" class="btn btn-secondary btn-sm" style="font-size: 11px; padding: 4px 10px;">
                                Details <i class="fa-solid fa-chevron-right"></i>
                            </a>
                        </div>
                    </div>
                @empty
                    <div style="text-align: center; padding: 40px; color: var(--text-muted);">
                        <i class="fa-solid fa-clipboard-list" style="font-size: 32px; margin-bottom: 12px; opacity: 0.4;"></i>
                        <p>No service jobs found. Dispatch a job to get started!</p>
                    </div>
                @endforelse
            </div>
        </div>

        <!-- Right: Field Technicians Team Status -->
        <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <div>
                    <h3 style="font-size: 16px; font-weight: 700; color: #FFF;">Field Technicians</h3>
                    <p style="font-size: 12px; color: var(--text-muted);">Mobile workforce live status</p>
                </div>
                <a href="{{ route('technicians.index') }}" class="btn btn-secondary btn-sm">Team</a>
            </div>

            <div style="display: flex; flex-direction: column; gap: 14px;">
                @foreach($technicians as $tech)
                    <div style="background-color: rgba(255, 255, 255, 0.02); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 14px; display: flex; align-items: center; justify-content: space-between;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div style="position: relative;">
                                <div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #3B82F6, #1D4ED8); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; color: white;">
                                    {{ strtoupper(substr($tech->name, 0, 2)) }}
                                </div>
                                <span style="position: absolute; bottom: 0; right: 0; width: 10px; height: 10px; border-radius: 50%; background-color: {{ $tech->status === 'on_job' ? '#F59E0B' : ($tech->status === 'available' ? '#10B981' : '#6B7280') }}; border: 2px solid var(--bg-card);"></span>
                            </div>
                            <div>
                                <h4 style="font-size: 13px; font-weight: 700; color: #FFF;">{{ $tech->name }}</h4>
                                <p style="font-size: 11px; color: var(--text-dim);">{{ $tech->specialty ?? 'General Technician' }}</p>
                            </div>
                        </div>

                        <div style="text-align: right;">
                            <span style="font-size: 11px; font-weight: 700; color: {{ $tech->status === 'on_job' ? '#FBBF24' : '#34D399' }}; text-transform: capitalize;">
                                {{ str_replace('_', ' ', $tech->status) }}
                            </span>
                            <div style="font-size: 11px; color: var(--text-dim); margin-top: 2px;">
                                {{ $tech->active_jobs_count }} active jobs
                            </div>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>

    </div>

    <!-- Modal: Quick Dispatch New Job -->
    <div class="modal-overlay" id="newJobModal">
        <div class="modal-card">
            <div class="modal-header">
                <h3><i class="fa-solid fa-calendar-plus" style="color: #3B82F6; margin-right: 8px;"></i> Dispatch New Service Job</h3>
                <button type="button" onclick="closeNewJobModal()" style="background: none; border: none; color: var(--text-dim); font-size: 18px; cursor: pointer;">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <form action="{{ route('jobs.store') }}" method="POST">
                @csrf
                <div class="form-group">
                    <label class="form-label">Job Title / Service Needed *</label>
                    <input type="text" name="title" class="form-control" placeholder="e.g. Main Water Line Leak Repair" required>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Customer *</label>
                        <select name="customer_id" class="form-control" required>
                            @php $allCustomers = \App\Models\Customer::where('company_id', Auth::user()->company_id)->get(); @endphp
                            @foreach($allCustomers as $c)
                                <option value="{{ $c->id }}">{{ $c->name }} ({{ $c->address }})</option>
                            @endforeach
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Assign Field Technician</label>
                        <select name="technician_id" class="form-control">
                            <option value="">-- Unassigned (Dispatch Later) --</option>
                            @foreach($technicians as $tech)
                                <option value="{{ $tech->id }}">{{ $tech->name }} ({{ $tech->specialty }})</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Priority *</label>
                        <select name="priority" class="form-control" required>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                            <option value="low">Low</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Estimated Cost ($) *</label>
                        <input type="number" step="0.01" name="estimated_cost" class="form-control" value="250.00" required>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Scheduled Date & Time *</label>
                    <input type="datetime-local" name="scheduled_at" class="form-control" value="{{ now()->addHour()->format('Y-m-d\TH:i') }}" required>
                </div>

                <div class="form-group">
                    <label class="form-label">Job Notes / Customer Access Instructions</label>
                    <textarea name="description" class="form-control" rows="3" placeholder="Enter instructions for field technician (e.g. Gate code, specific symptoms)..."></textarea>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                    <button type="button" class="btn btn-secondary" onclick="closeNewJobModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> Dispatch Job</button>
                </div>
            </form>
        </div>
    </div>
@endsection

@section('scripts')
<script>
    function openNewJobModal() {
        document.getElementById('newJobModal').classList.add('active');
    }

    function closeNewJobModal() {
        document.getElementById('newJobModal').classList.remove('active');
    }
</script>
@endsection
