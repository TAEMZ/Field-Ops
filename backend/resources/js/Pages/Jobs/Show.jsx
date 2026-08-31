import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import Avatar from '../../Components/ui/Avatar';
import LiveTimer, { formatHumanReadableTime } from '../../Components/ui/LiveTimer';
import { 
    Clock, 
    User, 
    MapPin, 
    Phone, 
    Calendar, 
    CheckCircle, 
    AlertTriangle, 
    FileText, 
    Printer, 
    ArrowLeft, 
    Check,
    Navigation,
    Package,
    Plus,
    Trash2,
    DollarSign,
    Car,
    Wrench,
    X,
    ShieldCheck
} from 'lucide-react';

export default function Show({ job, technicians = [], availableInventory = [] }) {
    const [isPartModalOpen, setIsPartModalOpen] = useState(false);

    // Calculate parts total safely
    const getPartTotal = (part) => {
        if (part.total_price !== undefined && part.total_price !== null && !isNaN(Number(part.total_price))) {
            return Number(part.total_price);
        }
        if (part.total !== undefined && part.total !== null && !isNaN(Number(part.total))) {
            return Number(part.total);
        }
        const qty = Number(part.quantity) || 1;
        const price = Number(part.unit_price || part.inventory_item?.unit_price) || 0;
        return qty * price;
    };

    const jobParts = job.job_parts || [];
    const totalPartsCost = jobParts.reduce((acc, p) => acc + getPartTotal(p), 0);
    const calculatedInvoiceTotal = Number(job.estimated_cost || 0) + totalPartsCost;

    // Status Update Form
    const { data, setData, patch, processing } = useForm({
        status: job.status,
        technician_id: job.technician_id || '',
        final_cost: job.final_cost ? Number(job.final_cost) : calculatedInvoiceTotal,
    });

    // Add Part Form
    const partForm = useForm({
        inventory_item_id: availableInventory.length > 0 ? availableInventory[0].id : '',
        quantity: 1,
    });

    const handleUpdate = (e) => {
        e.preventDefault();
        patch(`/jobs/${job.id}/status`, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const submitAddPart = (e) => {
        e.preventDefault();
        partForm.post(`/jobs/${job.id}/parts`, {
            preserveScroll: true,
            onSuccess: () => {
                setIsPartModalOpen(false);
                partForm.reset();
            }
        });
    };

    const removePart = (partId) => {
        if (confirm('Remove this part from the work order and return to stock?')) {
            router.delete(`/jobs/${job.id}/parts/${partId}`, {
                preserveScroll: true,
            });
        }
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

    const getPriorityBadge = (priority) => {
        switch (priority) {
            case 'urgent': return 'bg-red-500/20 text-red-400';
            case 'high': return 'bg-orange-500/20 text-orange-400';
            case 'medium': return 'bg-amber-500/20 text-amber-400';
            default: return 'bg-slate-500/20 text-slate-400';
        }
    };

    // Calculate labor wages earned on this job
    const timeLogs = job.time_logs || [];
    const totalTravelMins = timeLogs.filter(l => l.type === 'travel').reduce((acc, l) => acc + (l.duration_minutes || 0), 0);
    const totalWorkMins = timeLogs.filter(l => l.type === 'work').reduce((acc, l) => acc + (l.duration_minutes || 0), 0);

    const techHourlyRate = job.technician?.hourly_rate || 35.00;
    const techTravelRate = job.technician?.travel_rate || 20.00;
    const earnedTravelPay = (totalTravelMins / 60) * techTravelRate;
    const earnedWorkPay = (totalWorkMins / 60) * techHourlyRate;
    const totalEarnedPay = earnedTravelPay + earnedWorkPay;

    return (
        <AppLayout
            title={`${job.job_number}: ${job.title}`}
            headerAction={
                <div className="flex items-center gap-3">
                    {job.status === 'completed' ? (
                        <a
                            href={`/jobs/${job.id}/invoice`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-extrabold px-3.5 py-2 rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                        >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Print / Download Invoice</span>
                        </a>
                    ) : (
                        <div 
                            className="flex items-center gap-1.5 bg-white/5 text-gray-500 text-xs font-medium px-3.5 py-2 rounded-xl border border-white/5 cursor-not-allowed select-none"
                            title="Invoices are generated automatically once the job is marked completed"
                        >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Invoice (Locked until Complete)</span>
                        </div>
                    )}

                    <Link
                        href={`/track/${job.job_number}`}
                        target="_blank"
                        className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold px-3.5 py-2 rounded-xl border border-white/10 transition-all"
                    >
                        <span>Customer Live Tracker &rarr;</span>
                    </Link>
                </div>
            }
        >
            <Head title={`Work Order ${job.job_number}`} />

            <div className="mb-6">
                <Link
                    href="/jobs"
                    className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Work Orders Board</span>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Side: Work Order Details, Parts Used, Time Tracking (2 cols) */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Work Order Info Card */}
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-6 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <div className="flex items-center gap-2 mb-1.5">
                                    <span className="text-xs font-mono font-bold text-amber-400">{job.job_number}</span>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${getPriorityBadge(job.priority)}`}>
                                        {job.priority} Priority
                                    </span>
                                </div>
                                <h1 className="text-lg font-bold text-white">{job.title}</h1>
                            </div>

                            <span className={`text-xs font-bold px-3 py-1 rounded-xl border capitalize ${getStatusBadge(job.status)}`}>
                                {job.status.replace('_', ' ')}
                            </span>
                        </div>

                        <p className="text-xs text-gray-300 mb-6 bg-white/[0.02] p-3.5 rounded-xl border border-white/5 leading-relaxed">
                            {job.description || 'No specific instructions provided.'}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                            <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl space-y-2">
                                <span className="text-[10px] uppercase font-bold text-gray-500 block">Customer Information</span>
                                <div className="font-bold text-white text-sm">{job.customer?.name}</div>
                                <div className="flex items-center gap-2 text-gray-300">
                                    <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                    <span>{job.customer?.phone || 'No phone'}</span>
                                </div>
                                <div className="flex items-start gap-2 text-gray-300">
                                    <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                                    <span>{job.customer?.address}</span>
                                </div>
                            </div>

                            <div className="bg-white/[0.02] border border-white/5 p-3.5 rounded-xl space-y-2">
                                <span className="text-[10px] uppercase font-bold text-gray-500 block">Schedule & Dispatch</span>
                                <div className="flex items-center gap-2 text-gray-300">
                                    <Calendar className="w-3.5 h-3.5 text-gray-500" />
                                    <span>{new Date(job.scheduled_at).toLocaleDateString()} at {new Date(job.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-300">
                                    <User className="w-3.5 h-3.5 text-gray-500" />
                                    <span>Assigned Tech: <strong className="text-amber-400">{job.technician?.name || 'Unassigned'}</strong></span>
                                </div>
                                {job.customer?.address && (
                                    <div className="pt-1">
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(job.customer.address)}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 text-xs font-bold"
                                        >
                                            <Navigation className="w-3.5 h-3.5" />
                                            <span>Open in Google Maps &rarr;</span>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Parts & Materials Used on Job Card */}
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-6 shadow-sm">
                        <div className="flex justify-between items-center pb-3 border-b border-white/10 mb-4">
                            <div className="flex items-center gap-2">
                                <Package className="w-4 h-4 text-amber-400" />
                                <h3 className="text-sm font-bold text-white">Parts & Materials Used on Job</h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIsPartModalOpen(true)}
                                className="flex items-center gap-1.5 bg-amber-500/15 hover:bg-amber-500/25 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-xl border border-amber-500/30 cursor-pointer"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add Part from Stock</span>
                            </button>
                        </div>

                        {jobParts.length === 0 ? (
                            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center text-xs text-gray-500">
                                No parts logged on this job yet. Add any replacement parts used to bill the customer and update van stock.
                            </div>
                        ) : (
                            <div className="divide-y divide-white/5">
                                {jobParts.map((part) => (
                                    <div key={part.id} className="py-2.5 flex items-center justify-between text-xs">
                                        <div>
                                            <span className="font-bold text-white block">{part.inventory_item?.name || 'Item'}</span>
                                            <span className="text-[10px] text-gray-400 font-mono">
                                                SKU: {part.inventory_item?.sku} &bull; {part.quantity}x @ ${Number(part.unit_price).toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-white">${getPartTotal(part).toFixed(2)}</span>
                                            <button
                                                type="button"
                                                onClick={() => removePart(part.id)}
                                                className="text-gray-500 hover:text-red-400 p-1 cursor-pointer"
                                                title="Return to inventory"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                <div className="pt-3 flex justify-between items-center text-xs font-bold text-white">
                                    <span>Total Parts Billed to Customer:</span>
                                    <span className="text-amber-400">${totalPartsCost.toFixed(2)}</span>
                                </div>
                            </div>
                        )}

                        <div className="mt-4 p-2.5 bg-zinc-800/40 border border-zinc-700/40 rounded-xl text-[11px] text-zinc-400 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                            <span>Parts and materials are billed directly on customer invoices and are never deducted from technician labor wages.</span>
                        </div>
                    </div>

                    {/* Real-Time Time Tracking & Wage Earnings Card */}
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center gap-2 pb-3 border-b border-white/10 mb-4">
                            <Clock className="w-4 h-4 text-amber-400" />
                            <h3 className="text-sm font-bold text-white">Labor & Travel Time Logs</h3>
                        </div>

                        {timeLogs.length === 0 ? (
                            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center text-xs text-gray-500">
                                Time tracking starts automatically when the technician clicks "Start Driving" or "Start Labor".
                            </div>
                        ) : (
                            <div className="space-y-2.5 mb-4">
                                {timeLogs.map((log) => (
                                    <div key={log.id} className="bg-white/[0.02] border border-white/5 p-3 rounded-xl flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-2.5">
                                            {log.type === 'travel' ? (
                                                <Car className="w-4 h-4 text-orange-400 shrink-0" />
                                            ) : (
                                                <Wrench className="w-4 h-4 text-amber-400 shrink-0" />
                                            )}
                                            <div>
                                                <span className="font-bold text-white capitalize">{log.type} Time</span>
                                                <span className="text-[10px] text-gray-500 block">
                                                    {log.started_at ? new Date(log.started_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''} - 
                                                    {log.ended_at ? new Date(log.ended_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ' Active'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            {(!log.ended_at && log.started_at) ? (
                                                <div className="bg-black/50 border border-amber-500/30 px-2.5 py-1 rounded-lg text-emerald-400 font-mono text-xs">
                                                    <LiveTimer startedAt={log.started_at} />
                                                </div>
                                            ) : (
                                                <span className="font-mono font-bold text-white">
                                                    {formatHumanReadableTime(log.duration_minutes || 0)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Calculated Payout Summary */}
                        <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3.5 grid grid-cols-3 gap-2 text-center text-xs">
                            <div>
                                <span className="text-[10px] text-gray-400 uppercase font-bold block">Travel Time</span>
                                <span className="font-bold text-white">{formatHumanReadableTime(totalTravelMins)} (${techTravelRate}/hr)</span>
                            </div>
                            <div>
                                <span className="text-[10px] text-gray-400 uppercase font-bold block">On-Site Labor</span>
                                <span className="font-bold text-white">{formatHumanReadableTime(totalWorkMins)} (${techHourlyRate}/hr)</span>
                            </div>
                            <div>
                                <span className="text-[10px] text-gray-400 uppercase font-bold block">Technician Pay</span>
                                <span className="font-bold text-emerald-400">${totalEarnedPay.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Quick Dispatch Controls (1 col) */}
                <div className="space-y-6">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-sm font-bold text-white pb-3 border-b border-white/10 mb-4">
                            Update Job Status
                        </h3>

                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Work Order Status
                                </label>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                >
                                    <option value="scheduled">Scheduled</option>
                                    <option value="en_route">En Route (Driving)</option>
                                    <option value="in_progress">In Progress (Labor)</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Assigned Field Technician
                                </label>
                                <select
                                    value={data.technician_id}
                                    onChange={(e) => setData('technician_id', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                >
                                    <option value="">Select Technician</option>
                                    {technicians.map((t) => (
                                        <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Customer Total Invoice Amount ($)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={data.final_cost}
                                    onChange={(e) => setData('final_cost', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
                            >
                                <Check className="w-4 h-4" />
                                <span>{processing ? 'Updating...' : 'Save Work Order Changes'}</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Modal: Add Part from Stock */}
            {isPartModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <div className="flex justify-between items-center pb-3 border-b border-white/10 mb-4">
                            <h3 className="text-sm font-bold text-white flex items-center gap-2">
                                <Package className="w-4 h-4 text-amber-400" />
                                <span>Add Part from Van Stock</span>
                            </h3>
                            <button type="button" onClick={() => setIsPartModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={submitAddPart} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Select Part / Material *</label>
                                <select
                                    required
                                    value={partForm.data.inventory_item_id}
                                    onChange={(e) => partForm.setData('inventory_item_id', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                >
                                    {availableInventory.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name} ({item.stock_quantity} available in stock - ${Number(item.unit_price).toFixed(2)})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">Quantity Used *</label>
                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={partForm.data.quantity}
                                    onChange={(e) => partForm.setData('quantity', e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsPartModalOpen(false)}
                                    className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={partForm.processing}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>{partForm.processing ? 'Attaching...' : 'Attach Part & Deduct Stock'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
