import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../Layouts/AppLayout';
import ExpandableCard from '../Components/ui/ExpandableCard';
import TextureCard from '../Components/ui/TextureCard';
import AnimatedNumber from '../Components/ui/AnimatedNumber';
import BorderBeam from '../Components/ui/BorderBeam';
import LineTrendChart from '../Components/ui/LineTrendChart';
import OperationsBarChart from '../Components/ui/OperationsBarChart';
import { 
    Activity, 
    CheckCircle, 
    DollarSign, 
    Users, 
    Calendar, 
    ArrowRight, 
    Plus, 
    MapPin, 
    Phone, 
    User, 
    Wrench, 
    Clock, 
    X,
    Navigation,
    Printer,
    Briefcase
} from 'lucide-react';

export default function Dashboard({
    totalJobsCount = 0,
    activeJobsCount = 0,
    completedTodayCount = 0,
    totalRevenue = 0,
    technicians = [],
    recentJobs = [],
    customersCount = 0,
    allCustomers = [],
    weeklyTrends = [],
    operationalBarData = [],
    activeServiceCategories = [],
    companyCurrency = 'USD',
    companyCurrencySymbol = '$'
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, processing, reset, errors } = useForm({
        customer_id: '',
        technician_id: '',
        title: '',
        description: '',
        priority: 'medium',
        scheduled_at: new Date().toISOString().slice(0, 16),
        estimated_cost: '',
        customer_notes: '',
    });

    const submitJob = (e) => {
        e.preventDefault();
        post('/jobs', {
            preserveScroll: true,
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            }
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
            title="Dispatch & Operations Dashboard"
            headerAction={
                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="relative overflow-hidden flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer group"
                >
                    <BorderBeam size={100} duration={6} colorFrom="#F59E0B" colorTo="#FDE68A" />
                    <Plus className="w-4 h-4" />
                    <span>Dispatch New Job</span>
                </button>
            }
        >
            <Head title="Live Dashboard" />

            {/* KPI Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                {/* Active Jobs */}
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-semibold text-gray-400">Active Field Jobs</span>
                        <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Activity className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={activeJobsCount} />
                    </div>
                    <div className="text-xs text-amber-400 flex items-center font-medium">
                        <span>Live in progress & dispatched</span>
                    </div>
                </TextureCard>

                {/* Completed */}
                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-semibold text-gray-400">Completed Today</span>
                        <div className="w-9 h-9 rounded-xl bg-white/5 text-zinc-300 flex items-center justify-center border border-white/10">
                            <CheckCircle className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={completedTodayCount} />
                    </div>
                    <div className="text-xs text-gray-400 font-medium">
                        Total Recorded: <AnimatedNumber value={totalJobsCount} />
                    </div>
                </TextureCard>

                {/* Revenue (KEEP GREEN - MONEY GAIN) */}
                <TextureCard glowColor="rgba(16, 185, 129, 0.15)">
                    <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-semibold text-gray-400">Recorded Revenue</span>
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                            <DollarSign className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-emerald-400 mb-1 flex items-baseline gap-1">
                        <AnimatedNumber 
                            value={Number(totalRevenue || 0)} 
                            prefix={companyCurrencySymbol} 
                            decimals={2} 
                        />
                        <span className="text-xs font-mono font-bold text-emerald-500/80">{companyCurrency}</span>
                    </div>
                    <div className="text-xs text-gray-400 font-medium">
                        Collected revenue (paid invoices)
                    </div>
                </TextureCard>

                {/* Field Technicians Fleet */}
                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-semibold text-gray-400">Active Field Fleet</span>
                        <div className="w-9 h-9 rounded-xl bg-white/5 text-gray-200 flex items-center justify-center border border-white/10">
                            <Users className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={technicians.length} />
                    </div>
                    <div className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>Field techs ready for dispatch</span>
                    </div>
                </TextureCard>
            </div>

            {/* 📈 7-Day Performance Velocity Line Graph */}
            <div className="mb-6">
                <LineTrendChart data={weeklyTrends} title="7-Day Revenue & Dispatch Velocity" />
            </div>

            {/* 📊 Row 2: 50% Operational Bar Graph + 50% Field Technicians Fleet */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Left (50%): Operational Numbers & Category Bar Graph */}
                <div className="h-full">
                    <OperationsBarChart 
                        data={operationalBarData} 
                        title="Operational Capacity & Categories" 
                    />
                </div>

                {/* Right (50%): Field Technicians Fleet Card */}
                <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
                            <div>
                                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                                    <Users className="w-4 h-4 text-emerald-400" />
                                    <span>Field Technicians Fleet</span>
                                </h3>
                                <p className="text-[11px] text-gray-400">Live mobile workforce deployment status</p>
                            </div>
                            <Link 
                                href="/technicians" 
                                className="text-xs text-amber-400 hover:text-amber-300 font-semibold bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 transition-all"
                            >
                                Manage Team
                            </Link>
                        </div>

                        <div className="space-y-3">
                            {technicians.length === 0 ? (
                                <div className="text-center py-8 text-gray-500 text-xs">
                                    No technicians registered yet.
                                </div>
                            ) : (
                                technicians.map((t) => (
                                    <div 
                                        key={t.id} 
                                        className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-zinc-700/30 border border-white/10 flex items-center justify-center font-bold text-xs text-amber-300">
                                                {t.name.substring(0, 2).toUpperCase()}
                                            </div>
                                            <div>
                                                <h4 className="text-xs font-bold text-white">{t.name}</h4>
                                                <span className="text-[11px] text-gray-400">{t.specialty || 'General Service'}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${
                                                t.status === 'on_job'
                                                    ? 'bg-orange-500/15 text-orange-400 border-orange-500/30'
                                                    : 'bg-zinc-800/80 text-zinc-300 border-zinc-700/50'
                                            }`}>
                                                {t.status?.replace('_', ' ') || 'Available'}
                                            </span>
                                            <span className="text-[10px] text-gray-500 block mt-0.5">
                                                {t.active_jobs_count || 0} active jobs
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* 📋 Row 3: Dispatched Jobs Queue */}
            <div className="space-y-4">
                <div className="flex justify-between items-center mb-1">
                    <div>
                        <h3 className="text-base font-bold text-white">Recent Dispatched Jobs</h3>
                        <p className="text-xs text-gray-400">Click any card to expand live instructions and client details</p>
                    </div>
                    <Link 
                        href="/jobs" 
                        className="flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 transition-all"
                    >
                        <span>View All Jobs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                </div>

                {recentJobs.length === 0 ? (
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-10 text-center text-gray-500 text-sm">
                        No service jobs found. Dispatch a job to get started!
                    </div>
                ) : (
                    recentJobs.map((job) => (
                        <ExpandableCard
                            key={job.id}
                            title={`${job.job_number}: ${job.title}`}
                            subtitle={`Client: ${job.customer?.name} | Assigned: ${job.technician?.name || 'Unassigned'}`}
                            badge={job.status?.replace('_', ' ')}
                            badgeColor={getStatusBadge(job.status)}
                            icon={Wrench}
                            actionButton={
                                <div className="text-right">
                                    <div className="text-xs font-bold text-emerald-400">
                                        {companyCurrencySymbol}{Number(job.estimated_cost || 0).toFixed(2)}
                                    </div>
                                </div>
                            }
                            footer={
                                <>
                                    <div className="flex items-center gap-3 text-gray-400">
                                        <a
                                            href={`https://maps.google.com/?q=${encodeURIComponent(`${job.customer?.address || ''}`)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 hover:text-white"
                                        >
                                            <Navigation className="w-3.5 h-3.5 text-amber-400" />
                                            <span>{job.customer?.address || 'Address'}</span>
                                        </a>
                                        {job.customer?.phone && (
                                            <span className="flex items-center gap-1 text-amber-400 font-medium">
                                                <Phone className="w-3.5 h-3.5" />
                                                <span>{job.customer.phone}</span>
                                            </span>
                                        )}
                                    </div>
                                    <Link
                                        href={`/jobs/${job.id}`}
                                        className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold"
                                    >
                                        <span>Full Work Order &rarr;</span>
                                    </Link>
                                </>
                            }
                        >
                            <div className="space-y-3">
                                <div>
                                    <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">
                                        Job Instructions:
                                    </span>
                                    <p className="text-gray-200 bg-white/[0.02] p-3 rounded-xl border border-white/5">
                                        {job.description || 'No detailed instructions provided.'}
                                    </p>
                                </div>

                                {job.customer_notes && (
                                    <div>
                                        <span className="text-[10px] uppercase font-bold text-amber-400 block mb-1">
                                            Gate Code & Access Notes:
                                        </span>
                                        <p className="text-amber-200 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                                            {job.customer_notes}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </ExpandableCard>
                    ))
                )}
            </div>

            {/* Modal: Dispatch New Job */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-xl p-6 shadow-2xl">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Wrench className="w-5 h-5 text-amber-400" />
                                <span>Dispatch New Service Job</span>
                            </h3>
                            <button type="button" onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitJob} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Customer / Client *
                                </label>
                                <select
                                    required
                                    value={data.customer_id}
                                    onChange={(e) => setData('customer_id', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                >
                                    <option value="">-- Select Customer --</option>
                                    {allCustomers.map((c) => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>
                            </div>

                            {activeServiceCategories.length > 0 && (
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Trade Sector / Category
                                    </label>
                                    <select
                                        onChange={(e) => {
                                            if (e.target.value && !data.title) {
                                                setData('title', e.target.value);
                                            }
                                        }}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="">-- Quick Select from Company Trade Sectors --</option>
                                        {activeServiceCategories.map((cat, idx) => (
                                            <option key={idx} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Job Title / Issue Description *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="e.g. Main Water Line Leak Repair"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Assign Technician
                                    </label>
                                    <select
                                        value={data.technician_id}
                                        onChange={(e) => setData('technician_id', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="">-- Unassigned --</option>
                                        {technicians.map((t) => (
                                            <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Priority Level
                                    </label>
                                    <select
                                        value={data.priority}
                                        onChange={(e) => setData('priority', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                        <option value="urgent">Urgent</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Scheduled Date & Time *
                                    </label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={data.scheduled_at}
                                        onChange={(e) => setData('scheduled_at', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Estimated Cost ($) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        required
                                        value={data.estimated_cost}
                                        onChange={(e) => setData('estimated_cost', e.target.value)}
                                        placeholder="250.00"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Job Instructions & Details
                                </label>
                                <textarea
                                    rows="2"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter equipment details, diagnostic instructions..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Customer Access Notes (Gate Code / Keybox)
                                </label>
                                <input
                                    type="text"
                                    value={data.customer_notes}
                                    onChange={(e) => setData('customer_notes', e.target.value)}
                                    placeholder="Gate code #4492, keybox by front porch..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Dispatch Job</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
