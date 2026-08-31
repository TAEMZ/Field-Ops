@extends('layouts.app')

@section('title', 'FieldOps - Dispatch Board & Service Jobs')
@section('header_title', 'Field Service Dispatch Board')

@section('header_actions')
    <button class="btn btn-primary" onclick="openNewJobModal()">
        <i class="fa-solid fa-plus"></i> New Service Job
    </button>
@endsection

@section('content')
    <!-- Filter and Search Bar -->
    <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 18px; margin-bottom: 24px;">
        <form method="GET" action="{{ route('jobs.index') }}" style="display: flex; gap: 14px; align-items: center; flex-wrap: wrap;">
            
            <div style="flex-grow: 1; min-width: 220px;">
                <input type="text" name="search" class="form-control" placeholder="Search by Job #, title, customer name, address..." value="{{ request('search') }}">
            </div>

            <div style="min-width: 160px;">
                <select name="status" class="form-control" onchange="this.form.submit()">
                    <option value="all">All Statuses</option>
                    <option value="scheduled" {{ request('status') === 'scheduled' ? 'selected' : '' }}>Scheduled</option>
                    <option value="en_route" {{ request('status') === 'en_route' ? 'selected' : '' }}>En Route</option>
                    <option value="in_progress" {{ request('status') === 'in_progress' ? 'selected' : '' }}>In Progress</option>
                    <option value="completed" {{ request('status') === 'completed' ? 'selected' : '' }}>Completed</option>
                    <option value="cancelled" {{ request('status') === 'cancelled' ? 'selected' : '' }}>Cancelled</option>
                </select>
            </div>

            <div style="min-width: 160px;">
                <select name="technician_id" class="form-control" onchange="this.form.submit()">
                    <option value="all">All Technicians</option>
                    @foreach($technicians as $tech)
                        <option value="{{ $tech->id }}" {{ request('technician_id') == $tech->id ? 'selected' : '' }}>{{ $tech->name }}</option>
                    @endforeach
                </select>
            </div>

            <button type="submit" class="btn btn-secondary">
                <i class="fa-solid fa-magnifying-glass"></i> Filter
            </button>

            @if(request()->hasAny(['search', 'status', 'technician_id']))
                <a href="{{ route('jobs.index') }}" class="btn btn-secondary" style="color: #F87171;">
                    <i class="fa-solid fa-xmark"></i> Clear
                </a>
            @endif
        </form>
    </div>

    <!-- Jobs Table / Grid -->
    <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); overflow: hidden;">
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 13px;">
            <thead>
                <tr style="border-bottom: 1px solid var(--border-color); background: rgba(255, 255, 255, 0.02); color: var(--text-dim); text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em;">
                    <th style="padding: 16px 20px;">Job Number</th>
                    <th style="padding: 16px 20px;">Service & Customer</th>
                    <th style="padding: 16px 20px;">Assigned Tech</th>
                    <th style="padding: 16px 20px;">Scheduled At</th>
                    <th style="padding: 16px 20px;">Priority & Status</th>
                    <th style="padding: 16px 20px;">Est. Cost</th>
                    <th style="padding: 16px 20px; text-align: right;">Action</th>
                </tr>
            </thead>
            <tbody>
                @forelse($jobs as $job)
                    <tr style="border-bottom: 1px solid var(--border-color); transition: background-color 0.2s;" onmouseover="this.style.backgroundColor='rgba(255,255,255,0.03)'" onmouseout="this.style.backgroundColor='transparent'">
                        <td style="padding: 16px 20px; font-weight: 700; color: #60A5FA;">
                            <a href="{{ route('jobs.show', $job->id) }}" style="color: inherit; text-decoration: none;">
                                {{ $job->job_number }}
                            </a>
                        </td>
                        <td style="padding: 16px 20px;">
                            <div style="font-weight: 700; color: #FFF; margin-bottom: 2px;">
                                <a href="{{ route('jobs.show', $job->id) }}" style="color: inherit; text-decoration: none;">
                                    {{ $job->title }}
                                </a>
                            </div>
                            <div style="font-size: 12px; color: var(--text-muted);">
                                {{ $job->customer->name }} &bull; <span style="color: var(--text-dim);">{{ $job->customer->address }}</span>
                            </div>
                        </td>
                        <td style="padding: 16px 20px;">
                            @if($job->technician)
                                <div style="display: flex; align-items: center; gap: 8px;">
                                    <div style="width: 26px; height: 26px; border-radius: 50%; background: #3B82F6; color: white; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700;">
                                        {{ strtoupper(substr($job->technician->name, 0, 2)) }}
                                    </div>
                                    <span style="font-weight: 600; color: var(--text-main);">{{ $job->technician->name }}</span>
                                </div>
                            @else
                                <span style="color: #F87171; font-size: 12px; font-weight: 600;">
                                    <i class="fa-solid fa-circle-exclamation"></i> Unassigned
                                </span>
                            @endif
                        </td>
                        <td style="padding: 16px 20px; color: var(--text-muted);">
                            {{ $job->scheduled_at ? $job->scheduled_at->format('M d, Y - g:i A') : 'Flexible' }}
                        </td>
                        <td style="padding: 16px 20px;">
                            <div style="display: flex; gap: 6px; align-items: center;">
                                <span class="badge badge-{{ $job->status }}">{{ str_replace('_', ' ', $job->status) }}</span>
                                <span class="badge badge-{{ $job->priority }}">{{ $job->priority }}</span>
                            </div>
                        </td>
                        <td style="padding: 16px 20px; font-weight: 700; color: #FFF;">
                            ${{ number_format($job->estimated_cost, 2) }}
                        </td>
                        <td style="padding: 16px 20px; text-align: right;">
                            <a href="{{ route('jobs.show', $job->id) }}" class="btn btn-secondary btn-sm">
                                Manage <i class="fa-solid fa-chevron-right"></i>
                            </a>
                        </td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="7" style="padding: 40px; text-align: center; color: var(--text-muted);">
                            No service jobs found matching your filter criteria.
                        </td>
                    </tr>
                @endforelse
            </tbody>
        </table>

        @if($jobs->hasPages())
            <div style="padding: 16px 20px; border-top: 1px solid var(--border-color);">
                {{ $jobs->links() }}
            </div>
        @endif
    </div>

    <!-- Modal: New Service Job -->
    <div class="modal-overlay" id="newJobModal">
        <div class="modal-card">
            <div class="modal-header">
                <h3><i class="fa-solid fa-calendar-plus" style="color: #3B82F6; margin-right: 8px;"></i> Create & Dispatch Service Job</h3>
                <button type="button" onclick="closeNewJobModal()" style="background: none; border: none; color: var(--text-dim); font-size: 18px; cursor: pointer;">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>

            <form action="{{ route('jobs.store') }}" method="POST">
                @csrf
                <div class="form-group">
                    <label class="form-label">Job Title / Issue *</label>
                    <input type="text" name="title" class="form-control" placeholder="e.g. Electrical Panel Tripping / Breaker Replacement" required>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label class="form-label">Customer *</label>
                        <select name="customer_id" class="form-control" required>
                            @foreach($customers as $c)
                                <option value="{{ $c->id }}">{{ $c->name }} ({{ $c->address }})</option>
                            @endforeach
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Assign Technician</label>
                        <select name="technician_id" class="form-control">
                            <option value="">-- Unassigned --</option>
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
                        <input type="number" step="0.01" name="estimated_cost" class="form-control" value="300.00" required>
                    </div>
                </div>

                <div class="form-group">
                    <label class="form-label">Scheduled Date & Time *</label>
                    <input type="datetime-local" name="scheduled_at" class="form-control" value="{{ now()->addHour()->format('Y-m-d\TH:i') }}" required>
                </div>

                <div class="form-group">
                    <label class="form-label">Job Description / Instructions</label>
                    <textarea name="description" class="form-control" rows="3" placeholder="Provide problem symptoms, access codes, customer preferences..."></textarea>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
                    <button type="button" class="btn btn-secondary" onclick="closeNewJobModal()">Cancel</button>
                    <button type="submit" class="btn btn-primary"><i class="fa-solid fa-paper-plane"></i> Save & Dispatch</button>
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
