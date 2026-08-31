import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import { 
    Search, 
    Plus, 
    Filter, 
    Wrench, 
    Clock, 
    CheckCircle, 
    MapPin, 
    Phone, 
    X, 
    Calendar,
    ArrowRight
} from 'lucide-react';

export default function Index({ 
    jobs = [], 
    customers = [], 
    technicians = [], 
    activeServiceCategories = [],
    filters = {} 
}) {
    const [search, setSearch] = useState(filters?.search || '');
    const [status, setStatus] = useState(filters?.status || 'all');
    const [technicianId, setTechnicianId] = useState(filters?.technician_id || 'all');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Safely extract list from either paginated object or direct array
    const jobsList = Array.isArray(jobs) ? jobs : (jobs?.data || []);
    const paginationLinks = jobs?.links || [];

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/jobs', {
            search: search,
            status: status !== 'all' ? status : undefined,
            technician_id: technicianId !== 'all' ? technicianId : undefined,
        }, { preserveState: true, preserveScroll: true });
    };

    const clearFilters = () => {
        setSearch('');
        setStatus('all');
        setTechnicianId('all');
        router.get('/jobs', {}, { preserveScroll: true, preserveState: true });
    };

    const { data, setData, post, processing, reset } = useForm({
        title: '',
        customer_id: customers && customers.length > 0 ? customers[0].id : '',
        technician_id: '',
        priority: 'medium',
        estimated_cost: '300.00',
        scheduled_at: new Date(Date.now() + 3600000).toISOString().slice(0, 16),
        description: '',
    });

    const submitNewJob = (e) => {
        e.preventDefault();
        post('/jobs', {
            preserveScroll: true,
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            }
        });
    };

    const getStatusBadge = (jobStatus) => {
        switch (jobStatus) {
            case 'scheduled': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
            case 'en_route': return 'bg-orange-500/15 text-orange-400 border-orange-500/30';
            case 'in_progress': return 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60';
            case 'completed': return 'bg-zinc-800/60 text-zinc-400 border-zinc-700/40';
            default: return 'bg-red-500/15 text-red-400 border-red-500/30';
        }
    };

    const getPriorityBadge = (priority) => {
        switch (priority) {
            case 'urgent': return 'bg-red-500/20 text-red-400 border-red-500/30';
            case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
            case 'medium': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
            default: return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
        }
    };

    return (
        <AppLayout
            title="Field Work Orders & Dispatch Board"
            headerAction={
                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    <span>Dispatch New Work Order</span>
                </button>
            }
        >
            <Head title="Work Orders Board" />

            {/* Filter Bar */}
            <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-4 mb-6 shadow-sm">
                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3 items-center justify-between">
                    <div className="flex flex-1 items-center gap-3 w-full">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by job #, title, or customer address..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                            />
                        </div>

                        {/* Status Filter */}
                        <select
                            value={status}
                            onChange={(e) => {
                                setStatus(e.target.value);
                                router.get('/jobs', {
                                    search: search,
                                    status: e.target.value !== 'all' ? e.target.value : undefined,
                                    technician_id: technicianId !== 'all' ? technicianId : undefined,
                                }, { preserveState: true, preserveScroll: true });
                            }}
                            className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-amber-500"
                        >
                            <option value="all">All Statuses</option>
                            <option value="scheduled">Scheduled</option>
                            <option value="en_route">En Route</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>

                        {/* Technician Filter */}
                        <select
                            value={technicianId}
                            onChange={(e) => {
                                setTechnicianId(e.target.value);
                                router.get('/jobs', {
                                    search: search,
                                    status: status !== 'all' ? status : undefined,
                                    technician_id: e.target.value !== 'all' ? e.target.value : undefined,
                                }, { preserveState: true, preserveScroll: true });
                            }}
                            className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-gray-300 focus:outline-none focus:border-amber-500"
                        >
                            <option value="all">All Technicians</option>
                            {technicians.map((t) => (
                                <option key={t.id} value={t.id}>{t.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="text-xs text-gray-400 hover:text-white px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
                        >
                            Clear Filters
                        </button>
                    </div>
                </form>
            </div>

            {/* Jobs Grid */}
            {jobsList.length === 0 ? (
                <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-12 text-center text-gray-500 text-sm">
                    No work orders found matching your filters.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {jobsList.map((job) => (
                        <div
                            key={job.id}
                            className="bg-[#0E1422] border border-white/10 hover:border-white/20 rounded-2xl p-5 shadow-sm flex flex-col justify-between transition-all"
                        >
                            <div>
                                <div className="flex justify-between items-start mb-3">
                                    <span className="text-xs font-mono font-bold text-amber-400">{job.job_number}</span>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase ${getPriorityBadge(job.priority)}`}>
                                        {job.priority}
                                    </span>
                                </div>

                                <h3 className="text-sm font-bold text-white mb-1 line-clamp-1">{job.title}</h3>
                                <p className="text-xs text-gray-400 mb-4 line-clamp-2">{job.description || 'No instructions provided.'}</p>

                                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 space-y-2 text-xs mb-4">
                                    <div className="flex items-center justify-between text-gray-300">
                                        <span className="text-gray-500">Customer:</span>
                                        <span className="font-bold text-white truncate max-w-[140px]">{job.customer?.name}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-gray-300">
                                        <span className="text-gray-500">Technician:</span>
                                        <span className="text-amber-300 font-medium">{job.technician?.name || 'Unassigned'}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-gray-300">
                                        <span className="text-gray-500">Scheduled:</span>
                                        <span className="text-gray-400">{new Date(job.scheduled_at).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${getStatusBadge(job.status)}`}>
                                    {job.status?.replace('_', ' ')}
                                </span>

                                <Link
                                    href={`/jobs/${job.id}`}
                                    className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300"
                                >
                                    <span>Details</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination Controls */}
            {paginationLinks && paginationLinks.length > 3 && (
                <div className="mt-8 flex justify-center gap-2">
                    {paginationLinks.map((link, idx) => (
                        <Link
                            key={idx}
                            href={link.url || '#'}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                                link.active 
                                    ? 'bg-amber-500 text-black border-amber-500 font-bold' 
                                    : link.url 
                                        ? 'bg-[#0E1422] text-gray-400 border-white/10 hover:text-white hover:bg-white/5' 
                                        : 'bg-white/[0.02] text-gray-600 border-transparent cursor-not-allowed'
                            }`}
                        />
                    ))}
                </div>
            )}

            {/* Modal: Dispatch New Work Order */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Wrench className="w-5 h-5 text-amber-400" />
                                <span>Dispatch Work Order</span>
                            </h3>
                            <button type="button" onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitNewJob} className="space-y-4">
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
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="">-- Select from Configured Trade Sectors --</option>
                                        {activeServiceCategories.map((cat, idx) => (
                                            <option key={idx} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Work Order Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="e.g. Commercial HVAC Compressor Replacement"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">Customer / Client *</label>
                                    <select
                                        required
                                        value={data.customer_id}
                                        onChange={(e) => setData('customer_id', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="">Select a Customer</option>
                                        {customers.map((c) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">Assign Technician</label>
                                    <select
                                        value={data.technician_id}
                                        onChange={(e) => setData('technician_id', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="">Auto-Assign Later</option>
                                        {technicians.map((t) => (
                                            <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">Priority Level</label>
                                    <select
                                        value={data.priority}
                                        onChange={(e) => setData('priority', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                        <option value="urgent">Urgent Emergency</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">Scheduled Date & Time *</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={data.scheduled_at}
                                        onChange={(e) => setData('scheduled_at', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Instructions / Scope of Work</label>
                                <textarea
                                    rows="3"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter specific diagnosis instructions, lockbox codes, or access details..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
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
                                    <span>{processing ? 'Dispatching...' : 'Confirm Dispatch'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
