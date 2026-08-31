import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import TextureCard from '../../Components/ui/TextureCard';
import AnimatedNumber from '../../Components/ui/AnimatedNumber';
import Avatar from '../../Components/ui/Avatar';
import LiveTimer, { formatHumanReadableTime } from '../../Components/ui/LiveTimer';
import { 
    Clock, 
    DollarSign, 
    Users, 
    Calendar, 
    CheckCircle, 
    Car, 
    Wrench,
    FileSpreadsheet
} from 'lucide-react';

export default function Index({
    period = 'this_week',
    technicians = [],
    summary = { total_hours: 0, total_minutes: 0, total_payout: 0, active_workers: 0 }
}) {
    const handlePeriodChange = (newPeriod) => {
        router.get('/timesheets', { period: newPeriod }, { preserveState: true, preserveScroll: true });
    };

    return (
        <AppLayout
            title="Labor Time Tracking & Payroll Timesheets"
            headerAction={
                <div className="flex items-center gap-2 bg-[#111827] border border-white/10 rounded-xl p-1">
                    <button
                        onClick={() => handlePeriodChange('this_week')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            period === 'this_week' ? 'bg-amber-500 text-black shadow' : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        This Week
                    </button>
                    <button
                        onClick={() => handlePeriodChange('last_week')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            period === 'last_week' ? 'bg-amber-500 text-black shadow' : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        Last Week
                    </button>
                    <button
                        onClick={() => handlePeriodChange('this_month')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            period === 'this_month' ? 'bg-amber-500 text-black shadow' : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        This Month
                    </button>
                </div>
            }
        >
            <Head title="Labor Timesheets & Payroll" />

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Labor Logged</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Clock className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl font-extrabold text-white mb-1">
                        {formatHumanReadableTime(summary.total_minutes || 0)}
                    </div>
                    <div className="text-xs text-gray-400">Exact billable & travel time</div>
                </TextureCard>

                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Period Payroll</span>
                        <div className="w-8 h-8 rounded-xl bg-white/5 text-zinc-300 flex items-center justify-center border border-white/10">
                            <DollarSign className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-emerald-400 mb-1">
                        $<AnimatedNumber value={Number(summary.total_payout || 0)} decimals={2} />
                    </div>
                    <div className="text-xs text-gray-400">Calculated based on hourly rates</div>
                </TextureCard>

                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Active Field Workers</span>
                        <div className="w-8 h-8 rounded-xl bg-white/5 text-gray-200 flex items-center justify-center border border-white/10">
                            <Users className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={summary.active_workers} />
                    </div>
                    <div className="text-xs text-gray-400">Logged time this cycle</div>
                </TextureCard>
            </div>

            {/* Technicians Timesheet Roster */}
            <div className="bg-[#0E1422] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <h3 className="text-sm font-bold text-white">Technician Labor & Payroll Summary</h3>
                    <span className="text-xs text-gray-400">{technicians.length} technician record(s)</span>
                </div>

                {technicians.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 text-sm">
                        No technician timesheets recorded for this period.
                    </div>
                ) : (
                    <div className="divide-y divide-white/5">
                        {technicians.map((tech) => (
                            <div key={tech.id} className="p-5 hover:bg-white/[0.01] transition-colors">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                                    <div className="flex items-center gap-3">
                                        <Avatar 
                                            name={tech.name} 
                                            size="md" 
                                            variant="initials" 
                                        />
                                        <div>
                                            <h4 className="text-sm font-bold text-white leading-snug">{tech.name}</h4>
                                            <span className="text-xs text-gray-400 font-medium">
                                                Rate: ${tech.hourly_rate}/hr (Work) &bull; ${tech.travel_rate}/hr (Travel)
                                            </span>
                                        </div>
                                    </div>

                                    {/* Breakdown Chips */}
                                    <div className="flex flex-wrap items-center gap-3">
                                        <div className="bg-white/[0.03] border border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs">
                                            <Car className="w-3.5 h-3.5 text-orange-400" />
                                            <span className="text-gray-400">Travel:</span>
                                            <strong className="text-white font-mono">{formatHumanReadableTime(tech.travel_minutes)}</strong>
                                        </div>

                                        <div className="bg-white/[0.03] border border-white/5 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs">
                                            <Wrench className="w-3.5 h-3.5 text-amber-400" />
                                            <span className="text-gray-400">On-Site Work:</span>
                                            <strong className="text-white font-mono">{formatHumanReadableTime(tech.work_minutes)}</strong>
                                        </div>

                                        <div className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs text-emerald-400 font-bold">
                                            <span>Period Payout:</span>
                                            <span className="font-mono text-sm">${tech.total_payout.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Detailed Logs Table for this Tech */}
                                {tech.logs && tech.logs.length > 0 && (
                                    <div className="mt-3 bg-black/30 border border-white/5 rounded-xl overflow-hidden text-xs">
                                        <div className="px-4 py-2 bg-white/[0.02] border-b border-white/5 font-semibold text-gray-400 grid grid-cols-4">
                                            <span>Work Order</span>
                                            <span>Type</span>
                                            <span>Duration</span>
                                            <span>Date</span>
                                        </div>
                                        <div className="divide-y divide-white/5">
                                            {tech.logs.map((log) => (
                                                <div key={log.id} className="px-4 py-2.5 grid grid-cols-4 text-gray-300">
                                                    <span className="font-mono text-amber-400 font-semibold truncate">
                                                        {log.service_job?.job_number || 'General Task'}
                                                    </span>
                                                    <span className="capitalize text-white">
                                                        {log.type === 'travel' ? '🚗 Travel' : '🔧 Work Labor'}
                                                    </span>
                                                    <span className="font-mono">
                                                        {(!log.ended_at && log.started_at) ? (
                                                            <LiveTimer startedAt={log.started_at} className="text-emerald-400 text-xs" />
                                                        ) : (
                                                            formatHumanReadableTime(log.duration_minutes || 0)
                                                        )}
                                                    </span>
                                                    <span className="text-gray-500">
                                                        {new Date(log.created_at).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
