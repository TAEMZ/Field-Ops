import React, { useState, useEffect } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import { 
    FileText, 
    ArrowLeft, 
    CheckCircle, 
    XCircle, 
    Send, 
    Wrench, 
    Printer, 
    Calendar, 
    DollarSign,
    Sparkles,
    User,
    Phone,
    MapPin
} from 'lucide-react';

export default function Show({ estimate, technicians = [] }) {
    const [currentStatus, setCurrentStatus] = useState(estimate.status);
    const [isConvertModalOpen, setIsConvertModalOpen] = useState(false);

    useEffect(() => {
        setCurrentStatus(estimate.status);
    }, [estimate.status]);

    const { data, setData, post, processing } = useForm({
        technician_id: technicians[0]?.id || '',
        scheduled_at: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
    });

    // Instant Optimistic Status Update with No Page Reload
    const updateStatus = (status) => {
        setCurrentStatus(status);
        router.patch(
            `/quotes/${estimate.id}/status`, 
            { status },
            { 
                preserveScroll: true, 
                preserveState: true,
                only: ['estimate'],
            }
        );
    };

    const convertToJob = (e) => {
        e.preventDefault();
        post(`/quotes/${estimate.id}/convert`, {
            preserveScroll: true,
        });
    };

    const getStatusBadgeColor = (status) => {
        switch (status) {
            case 'approved': return 'bg-zinc-800/80 text-zinc-200 border-zinc-700/60';
            case 'converted': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
            case 'sent': return 'bg-sky-500/15 text-sky-400 border-sky-500/30';
            case 'declined': return 'bg-red-500/15 text-red-400 border-red-500/30';
            default: return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
        }
    };

    return (
        <AppLayout
            title={`Proposal: ${estimate.estimate_number}`}
            headerAction={
                <div className="flex items-center gap-3">
                    <Link
                        href="/quotes"
                        className="flex items-center gap-1 text-xs text-gray-400 hover:text-white bg-white/5 px-3 py-2 rounded-xl border border-white/5 transition-all"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>All Quotes</span>
                    </Link>

                    {currentStatus !== 'converted' ? (
                        <button
                            type="button"
                            onClick={() => setIsConvertModalOpen(true)}
                            className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                        >
                            <Sparkles className="w-4 h-4" />
                            <span>1-Click Convert to Dispatched Job</span>
                        </button>
                    ) : (
                        <Link
                            href={`/jobs/${estimate.service_job_id}`}
                            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                        >
                            <Wrench className="w-4 h-4" />
                            <span>View Dispatched Work Order &rarr;</span>
                        </Link>
                    )}
                </div>
            }
        >
            <Head title={`Quote ${estimate.estimate_number}`} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Proposal Sheet (2 Cols) */}
                <div className="lg:col-span-2 bg-[#0E1422] border border-white/10 rounded-2xl p-8 shadow-sm">
                    {/* Header */}
                    <div className="flex justify-between items-start pb-6 border-b border-white/10 mb-6">
                        <div>
                            <span className="text-xs font-mono font-bold text-amber-400 block mb-1">
                                {estimate.estimate_number}
                            </span>
                            <h2 className="text-xl font-bold text-white mb-1">{estimate.title}</h2>
                            <p className="text-xs text-gray-400">{estimate.description || 'Standard cost estimate'}</p>
                        </div>

                        <div className="text-right">
                            <span className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full border transition-all ${getStatusBadgeColor(currentStatus)}`}>
                                Status: {currentStatus}
                            </span>
                            <span className="text-xs text-gray-400 block mt-2">
                                Valid Until: {estimate.valid_until ? new Date(estimate.valid_until).toLocaleDateString() : '30 Days'}
                            </span>
                        </div>
                    </div>

                    {/* Customer Info */}
                    <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                        <div>
                            <span className="text-gray-500 font-bold block mb-1">PREPARED FOR:</span>
                            <div className="text-white font-bold text-sm">{estimate.customer?.name}</div>
                            <div className="text-gray-400">{estimate.customer?.email}</div>
                            <div className="text-gray-400">{estimate.customer?.phone}</div>
                        </div>
                        <div>
                            <span className="text-gray-500 font-bold block mb-1">SERVICE PROPERTY:</span>
                            <div className="text-gray-300">{estimate.customer?.address}</div>
                        </div>
                    </div>

                    {/* Line Items Table */}
                    <div className="mb-6">
                        <table className="w-full text-left text-xs">
                            <thead className="border-b border-white/10 text-gray-400 uppercase font-bold">
                                <tr>
                                    <th className="py-2.5">Item Description</th>
                                    <th className="py-2.5 text-center">Qty</th>
                                    <th className="py-2.5 text-right">Unit Price</th>
                                    <th className="py-2.5 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {estimate.items?.map((item) => (
                                    <tr key={item.id}>
                                        <td className="py-3 font-semibold text-white">{item.description}</td>
                                        <td className="py-3 text-center text-gray-400">{Number(item.quantity)}</td>
                                        <td className="py-3 text-right text-gray-400">${Number(item.unit_price).toFixed(2)}</td>
                                        <td className="py-3 text-right font-bold text-white">${Number(item.total).toFixed(2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Totals */}
                    <div className="border-t border-white/10 pt-4 space-y-2 text-xs max-w-xs ml-auto">
                        <div className="flex justify-between text-gray-400">
                            <span>Subtotal:</span>
                            <span className="text-white font-bold">${Number(estimate.subtotal).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>Tax ({estimate.tax_rate}%):</span>
                            <span className="text-white">${Number(estimate.tax_amount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                            <span>Total Amount:</span>
                            <span className="text-amber-400">${Number(estimate.total).toFixed(2)}</span>
                        </div>
                    </div>

                    {estimate.client_notes && (
                        <div className="mt-8 pt-4 border-t border-white/10 text-xs text-gray-400">
                            <strong className="text-gray-300 block mb-1">Notes & Terms:</strong>
                            <p>{estimate.client_notes}</p>
                        </div>
                    )}
                </div>

                {/* Right Column: Actions & Quick Status */}
                <div className="space-y-5">
                    {/* Status Controller Card */}
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-5 shadow-sm">
                        <h3 className="text-sm font-bold text-white mb-3">Proposal Lifecycle</h3>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => updateStatus('sent')}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-sky-500/20 active:scale-95 text-xs font-bold text-sky-400 border border-white/5 transition-all text-center cursor-pointer"
                            >
                                Mark Sent
                            </button>
                            <button
                                type="button"
                                onClick={() => updateStatus('approved')}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-emerald-500/20 active:scale-95 text-xs font-bold text-emerald-400 border border-white/5 transition-all text-center cursor-pointer"
                            >
                                Mark Approved
                            </button>
                            <button
                                type="button"
                                onClick={() => updateStatus('declined')}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-red-500/20 active:scale-95 text-xs font-bold text-red-400 border border-white/5 transition-all text-center cursor-pointer"
                            >
                                Mark Declined
                            </button>
                            <button
                                type="button"
                                onClick={() => updateStatus('draft')}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 text-xs font-bold text-gray-400 border border-white/5 transition-all text-center cursor-pointer"
                            >
                                Back to Draft
                            </button>
                        </div>
                    </div>

                    {/* 1-Click Convert Info Card */}
                    <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-2xl p-5">
                        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-2">
                            <Sparkles className="w-4 h-4" />
                            <span>1-Click Dispatch Engine</span>
                        </div>
                        <p className="text-xs text-gray-400 mb-4">
                            When the customer approves this quote, convert it into an active job to assign a technician and schedule the service.
                        </p>
                        <button
                            type="button"
                            onClick={() => setIsConvertModalOpen(true)}
                            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold text-xs py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                        >
                            Convert to Live Work Order
                        </button>
                    </div>
                </div>
            </div>

            {/* Convert to Job Modal */}
            {isConvertModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-md p-6 shadow-2xl">
                        <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-emerald-400" />
                            <span>Convert Quote to Active Job</span>
                        </h3>
                        <p className="text-xs text-gray-400 mb-4">
                            This will create a new live dispatched work order for <strong>{estimate.customer?.name}</strong> with the total amount of <strong>${Number(estimate.total).toFixed(2)}</strong>.
                        </p>

                        <form onSubmit={convertToJob} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Assign Technician
                                </label>
                                <select
                                    value={data.technician_id}
                                    onChange={(e) => setData('technician_id', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                >
                                    <option value="">-- Unassigned --</option>
                                    {technicians.map((t) => (
                                        <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Scheduled Start Time *
                                </label>
                                <input
                                    type="datetime-local"
                                    required
                                    value={data.scheduled_at}
                                    onChange={(e) => setData('scheduled_at', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsConvertModalOpen(false)}
                                    className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl cursor-pointer"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-emerald-500/20 cursor-pointer"
                                >
                                    <span>Confirm & Dispatch</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
