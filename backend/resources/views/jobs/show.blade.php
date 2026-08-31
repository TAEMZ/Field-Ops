@extends('layouts.app')

@section('title', 'Job ' . $job->job_number . ' - ' . $job->title)
@section('header_title', $job->job_number . ': ' . $job->title)

@section('header_actions')
    <a href="{{ route('jobs.index') }}" class="btn btn-secondary">
        <i class="fa-solid fa-arrow-left"></i> Back to Jobs
    </a>
@endsection

@section('content')
    <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
        
        <!-- Left Column: Job Details, Instructions & Attachments -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
            
            <!-- Main Job Card -->
            <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 28px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 18px;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                            <span style="font-size: 13px; font-weight: 700; color: #60A5FA;">{{ $job->job_number }}</span>
                            <span class="badge badge-{{ $job->status }}">{{ str_replace('_', ' ', $job->status) }}</span>
                            <span class="badge badge-{{ $job->priority }}">{{ $job->priority }}</span>
                        </div>
                        <h2 style="font-size: 20px; font-weight: 800; color: #FFF;">{{ $job->title }}</h2>
                    </div>

                    <div style="text-align: right;">
                        <div style="font-size: 12px; color: var(--text-dim); text-transform: uppercase; font-weight: 600;">Estimated Cost</div>
                        <div style="font-size: 24px; font-weight: 800; color: #34D399;">${{ number_format($job->estimated_cost, 2) }}</div>
                        @if($job->final_cost)
                            <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                                Final: <strong>${{ number_format($job->final_cost, 2) }}</strong>
                            </div>
                        @endif
                    </div>
                </div>

                <div style="margin-bottom: 24px;">
                    <h4 style="font-size: 13px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
                        Job Description & Instructions
                    </h4>
                    <p style="font-size: 14px; line-height: 1.6; color: #E2E8F0; background: rgba(255,255,255,0.02); padding: 14px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                        {{ $job->description ?: 'No detailed instructions provided.' }}
                    </p>
                </div>

                @if($job->customer_notes)
                    <div style="margin-bottom: 24px;">
                        <h4 style="font-size: 13px; font-weight: 700; color: #F59E0B; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
                            <i class="fa-solid fa-note-sticky"></i> Customer Special Notes / Access Codes
                        </h4>
                        <p style="font-size: 14px; line-height: 1.5; color: #FDE68A; background: rgba(245, 158, 11, 0.08); padding: 12px 14px; border-radius: var(--radius-md); border: 1px solid rgba(245, 158, 11, 0.2);">
                            {{ $job->customer_notes }}
                        </p>
                    </div>
                @endif

                @if($job->technician_notes)
                    <div style="margin-bottom: 24px;">
                        <h4 style="font-size: 13px; font-weight: 700; color: #60A5FA; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">
                            <i class="fa-solid fa-clipboard-user"></i> Technician Field Notes (from Mobile)
                        </h4>
                        <p style="font-size: 14px; line-height: 1.5; color: #BFDBFE; background: rgba(59, 130, 246, 0.08); padding: 12px 14px; border-radius: var(--radius-md); border: 1px solid rgba(59, 130, 246, 0.2);">
                            {{ $job->technician_notes }}
                        </p>
                    </div>
                @endif
            </div>

            <!-- Proof of Work & Attachments (Photos/Signatures) -->
            <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                    <div>
                        <h3 style="font-size: 16px; font-weight: 700; color: #FFF;">Proof of Work & Media Attachments</h3>
                        <p style="font-size: 12px; color: var(--text-muted);">Photos and customer signatures uploaded from the Flutter mobile app</p>
                    </div>
                    <span class="badge badge-scheduled">{{ $job->attachments->count() }} Attachments</span>
                </div>

                @if($job->attachments->isEmpty())
                    <div style="text-align: center; padding: 32px; border: 1px dashed var(--border-color); border-radius: var(--radius-md); color: var(--text-dim);">
                        <i class="fa-solid fa-camera" style="font-size: 28px; margin-bottom: 8px;"></i>
                        <p style="font-size: 13px;">No before/after photos or signatures uploaded yet.</p>
                        <span style="font-size: 11px; color: #60A5FA;">Technicians capture media directly using their camera in the Flutter mobile app.</span>
                    </div>
                @else
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px;">
                        @foreach($job->attachments as $att)
                            <div style="border: 1px solid var(--border-color); border-radius: var(--radius-md); overflow: hidden; background: rgba(255,255,255,0.02);">
                                <img src="{{ $att->file_path }}" alt="Attachment" style="width: 100%; height: 120px; object-fit: cover;">
                                <div style="padding: 10px;">
                                    <div style="font-size: 11px; font-weight: 700; color: #60A5FA; text-transform: uppercase;">
                                        {{ str_replace('_', ' ', $att->type) }}
                                    </div>
                                    @if($att->caption)
                                        <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">{{ $att->caption }}</div>
                                    @endif
                                </div>
                            </div>
                        @endforeach
                    </div>
                @endif
            </div>

            <!-- Time Logs & On-Site Activity -->
            <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px;">
                <h3 style="font-size: 16px; font-weight: 700; color: #FFF; margin-bottom: 16px;">Time Logs & Labor Tracking</h3>
                
                @if($job->timeLogs->isEmpty())
                    <div style="text-align: center; padding: 24px; color: var(--text-dim); font-size: 13px;">
                        <i class="fa-solid fa-stopwatch" style="font-size: 24px; margin-bottom: 6px;"></i>
                        <p>No clock-in time logs recorded yet.</p>
                    </div>
                @else
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        @foreach($job->timeLogs as $log)
                            <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.02); padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <i class="fa-solid {{ $log->type === 'travel' ? 'fa-car' : 'fa-clock' }}" style="color: #3B82F6;"></i>
                                    <div>
                                        <span style="font-size: 13px; font-weight: 700; text-transform: capitalize; color: #FFF;">{{ $log->type }} Time</span>
                                        <div style="font-size: 11px; color: var(--text-dim);">Logged by {{ $log->technician->name ?? 'Technician' }}</div>
                                    </div>
                                </div>
                                <div style="text-align: right;">
                                    <span style="font-size: 13px; font-weight: 700; color: #34D399;">
                                        {{ $log->duration_minutes ? $log->duration_minutes . ' mins' : 'Timer in progress' }}
                                    </span>
                                </div>
                            </div>
                        @endforeach
                    </div>
                @endif
            </div>

        </div>

        <!-- Right Column: Customer Card & Dispatch Controls -->
        <div style="display: flex; flex-direction: column; gap: 24px;">
            
            <!-- Quick Status Update & Dispatch Actions -->
            <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px;">
                <h3 style="font-size: 15px; font-weight: 700; color: #FFF; margin-bottom: 16px;">
                    <i class="fa-solid fa-sliders" style="color: #3B82F6; margin-right: 6px;"></i> Dispatch Controls
                </h3>

                <form action="{{ route('jobs.updateStatus', $job->id) }}" method="POST">
                    @csrf
                    @method('PATCH')

                    <div class="form-group">
                        <label class="form-label">Update Status</label>
                        <select name="status" class="form-control">
                            <option value="scheduled" {{ $job->status === 'scheduled' ? 'selected' : '' }}>Scheduled</option>
                            <option value="en_route" {{ $job->status === 'en_route' ? 'selected' : '' }}>En Route</option>
                            <option value="in_progress" {{ $job->status === 'in_progress' ? 'selected' : '' }}>In Progress</option>
                            <option value="completed" {{ $job->status === 'completed' ? 'selected' : '' }}>Completed</option>
                            <option value="cancelled" {{ $job->status === 'cancelled' ? 'selected' : '' }}>Cancelled</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Assign / Change Technician</label>
                        <select name="technician_id" class="form-control">
                            <option value="">-- Unassigned --</option>
                            @foreach($technicians as $tech)
                                <option value="{{ $tech->id }}" {{ $job->technician_id == $tech->id ? 'selected' : '' }}>
                                    {{ $tech->name }} ({{ $tech->specialty }})
                                </option>
                            @endforeach
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Final Billed Cost ($)</label>
                        <input type="number" step="0.01" name="final_cost" class="form-control" value="{{ $job->final_cost ?? $job->estimated_cost }}">
                    </div>

                    <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: 10px;">
                        <i class="fa-solid fa-floppy-disk"></i> Update Work Order
                    </button>
                </form>
            </div>

            <!-- Customer Card -->
            <div style="background-color: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 24px;">
                <h3 style="font-size: 15px; font-weight: 700; color: #FFF; margin-bottom: 16px;">
                    <i class="fa-solid fa-user-tag" style="color: #10B981; margin-right: 6px;"></i> Customer Information
                </h3>

                <div style="margin-bottom: 14px;">
                    <div style="font-size: 16px; font-weight: 700; color: #FFF;">{{ $job->customer->name }}</div>
                    @if($job->customer->email)
                        <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                            <i class="fa-solid fa-envelope" style="margin-right: 4px;"></i> {{ $job->customer->email }}
                        </div>
                    @endif
                </div>

                <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
                    <div style="font-size: 11px; font-weight: 600; color: var(--text-dim); text-transform: uppercase;">Phone Number</div>
                    <div style="font-size: 14px; font-weight: 700; color: #60A5FA; margin-top: 2px;">
                        <i class="fa-solid fa-phone" style="margin-right: 4px;"></i> {{ $job->customer->phone }}
                    </div>
                </div>

                <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 16px;">
                    <div style="font-size: 11px; font-weight: 600; color: var(--text-dim); text-transform: uppercase;">Service Location</div>
                    <div style="font-size: 13px; font-weight: 600; color: #FFF; margin-top: 2px; line-height: 1.4;">
                        <i class="fa-solid fa-location-dot" style="color: #EF4444; margin-right: 4px;"></i> {{ $job->customer->address }}, {{ $job->customer->city }} {{ $job->customer->postal_code }}
                    </div>
                </div>

                <a href="https://maps.google.com/?q={{ urlencode($job->customer->address . ' ' . $job->customer->city) }}" target="_blank" class="btn btn-secondary" style="width: 100%; justify-content: center; font-size: 12px;">
                    <i class="fa-solid fa-map-location-dot"></i> Open Google Maps Navigation
                </a>
            </div>

        </div>

    </div>
@endsection
