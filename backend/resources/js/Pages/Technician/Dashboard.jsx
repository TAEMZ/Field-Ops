import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import TextureCard from '../../Components/ui/TextureCard';
import AnimatedNumber from '../../Components/ui/AnimatedNumber';
import LiveTimer, { formatHumanReadableTime } from '../../Components/ui/LiveTimer';
import { 
    Wrench, 
    Navigation, 
    Clock, 
    CheckCircle, 
    DollarSign, 
    MapPin, 
    Phone, 
    Calendar, 
    ArrowRight, 
    Car, 
    AlertCircle,
    Package,
    Check,
    Timer
} from 'lucide-react';

export default function TechnicianDashboard({ 
    technician, 
    activeJob, 
    currentTimerStartedAt,
    scheduledTodayJobs = [], 
    allUpcomingJobs = [], 
    stats = {}, 
    vanParts = [] 
}) {
    const [updatingJobId, setUpdatingJobId] = useState(null);

    const updateJobStatus = (jobId, newStatus) => {
        setUpdatingJobId(jobId);
        router.patch(`/jobs/${jobId}/status`, {
            status: newStatus,
        }, {
            preserveScroll: true,
            onFinish: () => setUpdatingJobId(null),
        });
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'scheduled': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
            case 'en_route': return 'bg-orange-500/15 text-orange-400 border-orange-500/30';
            case 'in_progress': return 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60';
            case 'completed': return 'bg-zinc-800/60 text-zinc-400 border-zinc-700/40';
            default: return 'bg-red-500/15 text-red-400 border-red-500/30';
        }
    };

    return (
        <AppLayout
            title="Field Technician Workspace"
            headerAction={
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-xl text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-gray-400">Status:</span>
                    <span className="font-bold text-white capitalize">{activeJob ? activeJob.status.replace('_', ' ') : 'Available'}</span>
                </div>
            }
        >
            <Head title="Technician Portal - FieldOps" />

            {/* Top Technician KPI Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Today's Dispatches</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Calendar className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={stats.today_count || 0} />
                    </div>
                    <div className="text-xs text-gray-400">Scheduled for today</div>
                </TextureCard>

                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Active Work Order</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Wrench className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-amber-400 mb-1">
                        {activeJob ? '1 Active' : 'None'}
                    </div>
                    <div className="text-xs text-amber-400 font-medium">{activeJob ? activeJob.job_number : 'Ready for assignment'}</div>
                </TextureCard>

                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Time This Week</span>
                        <div className="w-8 h-8 rounded-xl bg-white/5 text-zinc-300 flex items-center justify-center border border-white/10">
                            <Clock className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl font-extrabold text-white mb-1">
                        {formatHumanReadableTime(stats.weekly_minutes || 0)}
                    </div>
                    <div className="text-xs text-gray-400 font-mono">
                        Work: {formatHumanReadableTime(stats.work_minutes)} &bull; Travel: {formatHumanReadableTime(stats.travel_minutes)}
                    </div>
                </TextureCard>

                <TextureCard glowColor="rgba(16, 185, 129, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Weekly Earnings</span>
                        <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                            <DollarSign className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-emerald-400 mb-1">
                        $<AnimatedNumber value={stats.weekly_earned_pay || 0} decimals={2} />
                    </div>
                    <div className="text-xs text-emerald-400/80 font-medium">${stats.hourly_rate}/hr labor &bull; ${stats.travel_rate}/hr drive</div>
                </TextureCard>
            </div>

            {/* Current Active Job Action Banner with Live Ticking Stopwatch */}
            {activeJob ? (
                <div className="bg-[#0E1422] border-2 border-amber-500/50 rounded-3xl p-6 sm:p-7 shadow-2xl mb-8 relative overflow-hidden">
                    {/* Live Stopwatch Badge */}
                    <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                        <div className="flex items-center gap-2.5">
                            <Timer className="w-5 h-5 text-amber-400 animate-pulse" />
                            <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                                {activeJob.status === 'en_route' ? '🚗 Travel Timer Running' : '🔧 On-Site Labor Timer Running'}
                            </span>
                        </div>
                        <div className="bg-black/60 border border-amber-500/30 px-3.5 py-1.5 rounded-xl text-emerald-400 font-mono text-base font-bold shadow-inner">
                            <LiveTimer startedAt={currentTimerStartedAt || activeJob.started_at} />
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="space-y-3 max-w-2xl">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded-lg">
                                    {activeJob.job_number}
                                </span>
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border uppercase ${getStatusBadge(activeJob.status)}`}>
                                    {activeJob.status.replace('_', ' ')}
                                </span>
                            </div>

                            <h2 className="text-xl font-bold text-white">
                                {activeJob.title}
                            </h2>

                            <p className="text-xs text-gray-300">
                                {activeJob.description || 'Proceed to site address and follow safety checklist.'}
                            </p>

                            {/* Customer & Address Details */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                <div className="flex items-center gap-2 text-xs text-gray-300">
                                    <MapPin className="w-4 h-4 text-red-400 shrink-0" />
                                    <span className="truncate">{activeJob.customer?.address || 'Site Address'}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-gray-300">
                                    <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                                    <span>{activeJob.customer?.phone || 'No phone'} ({activeJob.customer?.name})</span>
                                </div>
                            </div>
                        </div>

                        {/* Direct Action Controls */}
                        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                            {/* Navigation Link */}
                            {activeJob.customer?.address && (
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeJob.customer.address)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center gap-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 font-bold text-xs px-5 py-3 rounded-2xl border border-blue-500/30 transition-all"
                                >
                                    <Navigation className="w-4 h-4" />
                                    <span>Directions (Google Maps)</span>
                                </a>
                            )}

                            {/* Status State Transitions */}
                            {activeJob.status === 'en_route' && (
                                <button
                                    onClick={() => updateJobStatus(activeJob.id, 'in_progress')}
                                    disabled={updatingJobId === activeJob.id}
                                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs px-6 py-3 rounded-2xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
                                >
                                    <Wrench className="w-4 h-4" />
                                    <span>{updatingJobId === activeJob.id ? 'Updating...' : 'Arrived & Start Labor'}</span>
                                </button>
                            )}

                            {activeJob.status === 'in_progress' && (
                                <button
                                    onClick={() => updateJobStatus(activeJob.id, 'completed')}
                                    disabled={updatingJobId === activeJob.id}
                                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-extrabold text-xs px-6 py-3 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50"
                                >
                                    <Check className="w-4 h-4" />
                                    <span>{updatingJobId === activeJob.id ? 'Completing...' : 'Mark Completed'}</span>
                                </button>
                            )}

                            <Link
                                href={`/jobs/${activeJob.id}`}
                                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-xs px-4 py-2.5 rounded-xl border border-white/10 transition-all"
                            >
                                <span>Full Job Details & Parts &rarr;</span>
                            </Link>
                        </div>
                    </div>
                </div>
            ) : null}

            {/* Two Column Layout: Today's Queue & Quick Parts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Scheduled Jobs Queue (2 cols) */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex justify-between items-center mb-1">
                        <div>
                            <h3 className="text-base font-bold text-white">Today's Assigned Schedule</h3>
                            <p className="text-xs text-gray-400">Tap to start travel navigation to site</p>
                        </div>
                        <Link href="/schedule" className="text-xs text-amber-400 hover:text-amber-300 font-semibold">
                            Full Calendar &rarr;
                        </Link>
                    </div>

                    {scheduledTodayJobs.length === 0 ? (
                        <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-8 text-center text-gray-500 text-xs">
                            No remaining jobs scheduled for today. Great work!
                        </div>
                    ) : (
                        scheduledTodayJobs.map((job) => (
                            <div 
                                key={job.id} 
                                className="bg-[#0E1422] border border-white/10 hover:border-white/20 rounded-2xl p-5 shadow-sm transition-all"
                            >
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-mono font-bold text-amber-400">{job.job_number}</span>
                                            <span className="text-xs text-gray-400 font-medium">
                                                {new Date(job.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        <h4 className="text-sm font-bold text-white">{job.title}</h4>
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" />
                                            <span className="truncate">{job.customer?.address || 'Site Address'}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        {(!activeJob || activeJob.id !== job.id) && (
                                            <button
                                                onClick={() => updateJobStatus(job.id, 'en_route')}
                                                disabled={updatingJobId === job.id}
                                                className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs px-4 py-2 rounded-xl transition-all cursor-pointer disabled:opacity-50"
                                            >
                                                <Car className="w-3.5 h-3.5" />
                                                <span>Start Driving</span>
                                            </button>
                                        )}
                                        <Link
                                            href={`/jobs/${job.id}`}
                                            className="p-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl border border-white/10"
                                        >
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Van Stock Parts Snapshot (1 col) */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center mb-1">
                        <div>
                            <h3 className="text-base font-bold text-white">Truck Stock Catalog</h3>
                            <p className="text-xs text-gray-400">Available replacement materials</p>
                        </div>
                        <Link href="/inventory" className="text-xs text-amber-400 hover:text-amber-300 font-semibold">
                            All Stock &rarr;
                        </Link>
                    </div>

                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-5 shadow-sm space-y-3">
                        {vanParts.length === 0 ? (
                            <div className="text-center py-6 text-xs text-gray-500">
                                No van inventory recorded.
                            </div>
                        ) : (
                            vanParts.map((item) => (
                                <div key={item.id} className="flex justify-between items-center text-xs pb-2.5 border-b border-white/5 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-7 h-7 rounded-lg bg-zinc-800 border border-zinc-700/60 flex items-center justify-center text-amber-400">
                                            <Package className="w-3.5 h-3.5" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-white">{item.name}</div>
                                            <div className="text-[10px] text-gray-500 font-mono">{item.sku}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="font-bold text-white font-mono">{item.stock_quantity} in stock</span>
                                        <span className="text-[10px] text-amber-400 block">${Number(item.unit_price).toFixed(2)}</span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
