import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import TextureCard from '../../Components/ui/TextureCard';
import AnimatedNumber from '../../Components/ui/AnimatedNumber';
import { 
    FileText, 
    Plus, 
    Trash2, 
    ArrowRight, 
    CheckCircle, 
    Clock, 
    DollarSign, 
    X,
    User,
    Send,
    Sparkles
} from 'lucide-react';

export default function Index({
    estimates = [],
    customers = [],
    stats = { total_quotes: 0, approved_value: 0, pending_value: 0 }
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, processing, reset, errors } = useForm({
        customer_id: '',
        title: '',
        description: '',
        valid_until: '',
        tax_rate: '8.00',
        client_notes: 'Terms: 50% deposit required upon approval. Balance due upon completion.',
        items: [
            { description: 'Labor & Diagnostic Service', quantity: 1, unit_price: 150 },
            { description: 'Replacement Materials / Equipment', quantity: 1, unit_price: 250 },
        ],
    });

    const addItem = () => {
        setData('items', [...data.items, { description: '', quantity: 1, unit_price: 0 }]);
    };

    const removeItem = (index) => {
        if (data.items.length <= 1) return;
        setData('items', data.items.filter((_, i) => i !== index));
    };

    const updateItem = (index, field, value) => {
        const newItems = [...data.items];
        newItems[index][field] = value;
        setData('items', newItems);
    };

    const subtotal = data.items.reduce((acc, item) => acc + ((parseFloat(item.quantity) || 0) * (parseFloat(item.unit_price) || 0)), 0);
    const taxAmount = (subtotal * (parseFloat(data.tax_rate) || 0)) / 100;
    const totalEstimate = subtotal + taxAmount;

    const submitQuote = (e) => {
        e.preventDefault();
        post('/quotes', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            }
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
            title="Quotes & Estimates Pipeline"
            headerAction={
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    <span>Create New Quote</span>
                </button>
            }
        >
            <Head title="Quotes & Proposals" />

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Proposals</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <FileText className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={stats.total_quotes} />
                    </div>
                    <div className="text-xs text-gray-400">Sales pipeline count</div>
                </TextureCard>

                <TextureCard glowColor="rgba(16, 185, 129, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Approved Value</span>
                        <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                            <CheckCircle className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={Number(stats.approved_value || 0)} prefix="$" decimals={2} />
                    </div>
                    <div className="text-xs text-emerald-400">Ready for dispatch</div>
                </TextureCard>

                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Pending Quotes Value</span>
                        <div className="w-8 h-8 rounded-xl bg-white/5 text-gray-200 flex items-center justify-center border border-white/10">
                            <Clock className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={Number(stats.pending_value || 0)} prefix="$" decimals={2} />
                    </div>
                    <div className="text-xs text-gray-400">Awaiting client decision</div>
                </TextureCard>
            </div>

            {/* Quotes Table */}
            <div className="bg-[#0E1422] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <h3 className="text-sm font-bold text-white">All Estimates & Cost Proposals</h3>
                    <span className="text-xs text-gray-400">{estimates.length} quotes</span>
                </div>

                {estimates.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 text-sm">
                        No quotes created yet. Click "Create New Quote" to send your first estimate to a client.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-300">
                            <thead className="bg-white/[0.02] border-b border-white/10 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                                <tr>
                                    <th className="px-5 py-3.5">Quote #</th>
                                    <th className="px-5 py-3.5">Title & Customer</th>
                                    <th className="px-5 py-3.5">Status</th>
                                    <th className="px-5 py-3.5">Total Amount</th>
                                    <th className="px-5 py-3.5">Valid Until</th>
                                    <th className="px-5 py-3.5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {estimates.map((est) => (
                                    <tr key={est.id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="px-5 py-4 font-mono font-bold text-amber-400 text-xs">
                                            {est.estimate_number}
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="font-bold text-white text-xs">{est.title}</div>
                                            <div className="text-xs text-gray-400">{est.customer?.name} ({est.customer?.phone || 'No phone'})</div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase ${getStatusBadge(est.status)}`}>
                                                {est.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 font-black text-white text-sm">
                                            ${Number(est.total).toFixed(2)}
                                        </td>
                                        <td className="px-5 py-4 text-xs text-gray-400">
                                            {est.valid_until ? new Date(est.valid_until).toLocaleDateString() : '30 Days'}
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <Link
                                                href={`/quotes/${est.id}`}
                                                className="inline-flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 font-bold bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-white/5 transition-all"
                                            >
                                                <span>View Proposal</span>
                                                <ArrowRight className="w-3 h-3" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal: Create Quote */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-2xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <FileText className="w-5 h-5 text-amber-400" />
                                <span>Create Cost Estimate / Quote</span>
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitQuote} className="space-y-4">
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
                                    {customers.map((c) => (
                                        <option key={c.id} value={c.id}>{c.name} ({c.address})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Quote Title *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="e.g. Commercial HVAC Heat Pump Replacement"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Project Scope & Overview
                                </label>
                                <textarea
                                    rows="2"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Detailed description of proposed service..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            {/* Dynamic Itemized Line Items */}
                            <div className="pt-2">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-xs font-bold text-gray-300">Itemized Breakdown (Labor & Materials)</span>
                                    <button
                                        type="button"
                                        onClick={addItem}
                                        className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>Add Line Item</span>
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    {data.items.map((item, idx) => (
                                        <div key={idx} className="flex gap-2 items-center bg-white/[0.02] p-2.5 rounded-xl border border-white/5">
                                            <input
                                                type="text"
                                                required
                                                placeholder="Description..."
                                                value={item.description}
                                                onChange={(e) => updateItem(idx, 'description', e.target.value)}
                                                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white"
                                            />
                                            <input
                                                type="number"
                                                step="0.1"
                                                min="0.1"
                                                placeholder="Qty"
                                                value={item.quantity}
                                                onChange={(e) => updateItem(idx, 'quantity', e.target.value)}
                                                className="w-16 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white text-center"
                                            />
                                            <input
                                                type="number"
                                                step="0.01"
                                                min="0"
                                                placeholder="Price ($)"
                                                value={item.unit_price}
                                                onChange={(e) => updateItem(idx, 'unit_price', e.target.value)}
                                                className="w-24 bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-white text-right"
                                            />
                                            <span className="w-20 text-xs font-bold text-emerald-400 text-right pr-2">
                                                ${((parseFloat(item.quantity) || 0) * (parseFloat(item.unit_price) || 0)).toFixed(2)}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(idx)}
                                                disabled={data.items.length <= 1}
                                                className="text-gray-500 hover:text-red-400 p-1 disabled:opacity-30"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Summary Calculator */}
                            <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 space-y-2 text-xs">
                                <div className="flex justify-between text-gray-400">
                                    <span>Subtotal:</span>
                                    <span className="font-bold text-white">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center text-gray-400">
                                    <span>Tax Rate (%):</span>
                                    <input
                                        type="number"
                                        step="0.1"
                                        value={data.tax_rate}
                                        onChange={(e) => setData('tax_rate', e.target.value)}
                                        className="w-20 bg-white/5 border border-white/10 rounded px-2 py-1 text-right text-white"
                                    />
                                </div>
                                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-white/10">
                                    <span>Total Estimate:</span>
                                    <span className="text-amber-400">${totalEstimate.toFixed(2)}</span>
                                </div>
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
                                    <Send className="w-3.5 h-3.5" />
                                    <span>Create & Save Proposal</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
