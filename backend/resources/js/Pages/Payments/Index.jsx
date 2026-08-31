import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import TextureCard from '../../Components/ui/TextureCard';
import AnimatedNumber from '../../Components/ui/AnimatedNumber';
import { 
    DollarSign, 
    ReceiptText, 
    CheckCircle2, 
    Clock, 
    AlertTriangle, 
    Search, 
    ExternalLink, 
    CreditCard, 
    Copy, 
    Check, 
    Building2, 
    User, 
    Wrench, 
    FileText, 
    X,
    QrCode,
    Filter
} from 'lucide-react';

export default function PaymentsIndex({ 
    columns, 
    summary, 
    customers = [],
    companyCurrency = 'USD',
    companyCurrencySymbol = '$'
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState('all');
    const [settleModalJob, setSettleModalJob] = useState(null);
    const [copiedId, setCopiedId] = useState(null);

    const { data, setData, post, processing, reset } = useForm({
        payment_method: 'cash',
        notes: '',
    });

    const handleCopyLink = (job) => {
        const fullUrl = window.location.origin + `/invoices/${job.id}/pay`;
        navigator.clipboard.writeText(fullUrl);
        setCopiedId(job.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleOpenSettleModal = (job) => {
        setSettleModalJob(job);
        setData({
            payment_method: 'cash',
            notes: `Manual settlement for Work Order ${job.job_number}`,
        });
    };

    const handleSettleSubmit = (e) => {
        e.preventDefault();
        if (!settleModalJob) return;

        post(`/payments/${settleModalJob.id}/mark-paid`, {
            preserveScroll: true,
            onSuccess: () => {
                setSettleModalJob(null);
                reset();
            }
        });
    };

    const filterItems = (items = []) => {
        return items.filter(item => {
            const matchesSearch = 
                item.job_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (item.customer && item.customer.name.toLowerCase().includes(searchTerm.toLowerCase()));
            
            const matchesCustomer = 
                selectedCustomer === 'all' || 
                (item.customer && item.customer.id.toString() === selectedCustomer);

            return matchesSearch && matchesCustomer;
        });
    };

    return (
        <AppLayout title="Invoices & Payments Collections">
            <Head title="Invoices & Payments" />

            {/* Header Analytics Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                {/* Total Outstanding Receivables */}
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Outstanding Receivables</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Clock className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={summary.total_receivable} prefix={companyCurrencySymbol} decimals={2} />
                    </div>
                    <div className="text-xs text-amber-400 font-medium">
                        {columns.unpaid.count + columns.overdue.count} pending / overdue invoices
                    </div>
                </TextureCard>

                {/* Total Settled Revenue */}
                <TextureCard glowColor="rgba(16, 185, 129, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Settled Revenue</span>
                        <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                            <CheckCircle2 className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl font-extrabold text-emerald-400 mb-1">
                        <AnimatedNumber value={summary.total_collected} prefix={companyCurrencySymbol} decimals={2} />
                    </div>
                    <div className="text-xs text-gray-400 font-medium">
                        {columns.paid.count} invoices authenticated & paid
                    </div>
                </TextureCard>

                {/* Total Work Orders Invoiced */}
                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Work Orders Invoiced</span>
                        <div className="w-8 h-8 rounded-xl bg-white/5 text-gray-300 flex items-center justify-center border border-white/10">
                            <ReceiptText className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-2xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={summary.total_invoices_count} />
                    </div>
                    <div className="text-xs text-gray-400 font-medium">
                        Across all commercial clients
                    </div>
                </TextureCard>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 bg-[#0D1322]/80 backdrop-blur-xl border border-white/10 p-3.5 rounded-2xl">
                <div className="relative w-full sm:w-80">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                        type="text"
                        placeholder="Search invoice #, client, job..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                    />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Filter className="w-3.5 h-3.5 text-gray-400" />
                        <span>Client:</span>
                    </div>
                    <select
                        value={selectedCustomer}
                        onChange={(e) => setSelectedCustomer(e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500/50"
                    >
                        <option value="all" className="bg-[#0D1322] text-white">All Clients</option>
                        {customers.map(c => (
                            <option key={c.id} value={c.id.toString()} className="bg-[#0D1322] text-white">
                                {c.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* 3-Column Kanban Collections Board */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                
                {/* 🟡 Column 1: Pending / Unpaid */}
                <div className="bg-[#0D1322]/70 border border-white/10 rounded-2xl p-4 flex flex-col min-h-[500px]">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                            <h2 className="text-sm font-bold text-white">{columns.unpaid.title}</h2>
                            <span className="text-[10px] font-bold bg-amber-500/15 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/30">
                                {filterItems(columns.unpaid.items).length}
                            </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-amber-400">
                            {companyCurrencySymbol}{columns.unpaid.total.toFixed(2)} {companyCurrency}
                        </span>
                    </div>

                    <div className="space-y-3.5 flex-grow">
                        {filterItems(columns.unpaid.items).length === 0 ? (
                            <div className="text-center py-12 text-xs text-gray-500">
                                No pending unpaid invoices
                            </div>
                        ) : (
                            filterItems(columns.unpaid.items).map(job => (
                                <div key={job.id} className="bg-[#121A2D] border border-white/10 hover:border-amber-500/40 rounded-xl p-4 transition-all duration-200 shadow-sm">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[11px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                                            {job.job_number}
                                        </span>
                                        <span className="text-xs font-extrabold text-white">
                                            {companyCurrencySymbol}{job.total_amount.toFixed(2)} {companyCurrency}
                                        </span>
                                    </div>

                                    <h3 className="text-xs font-bold text-white line-clamp-1 mb-1">{job.title}</h3>
                                    <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-3">
                                        <Building2 className="w-3 h-3 text-gray-500 shrink-0" />
                                        <span className="truncate">{job.customer?.name || 'Client'}</span>
                                    </p>

                                    {/* Cost Breakdown */}
                                    <div className="bg-white/5 rounded-lg p-2 mb-3 text-[10px] text-gray-400 flex items-center justify-between">
                                        <span>Labor: {companyCurrencySymbol}{job.labor_cost.toFixed(2)}</span>
                                        <span>Parts ({job.parts_count}): {companyCurrencySymbol}{job.parts_cost.toFixed(2)}</span>
                                    </div>

                                    {/* Action Row */}
                                    <div className="grid grid-cols-2 gap-2 mb-2">
                                        <a 
                                            href={job.invoice_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center justify-center gap-1 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-[11px] py-1.5 px-2 rounded-lg border border-white/10 transition-all"
                                        >
                                            <FileText className="w-3 h-3 text-amber-400" />
                                            <span>PDF Invoice</span>
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() => handleCopyLink(job)}
                                            className="flex items-center justify-center gap-1 bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-[11px] py-1.5 px-2 rounded-lg border border-white/10 transition-all cursor-pointer"
                                        >
                                            {copiedId === job.id ? (
                                                <>
                                                    <Check className="w-3 h-3 text-emerald-400" />
                                                    <span className="text-emerald-400">Copied!</span>
                                                </>
                                            ) : (
                                                <>
                                                    <QrCode className="w-3 h-3 text-cyan-400" />
                                                    <span>Pay Link</span>
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                                        <span className="text-gray-500">Unpaid • {job.days_old}d ago</span>
                                        <button
                                            type="button"
                                            onClick={() => handleOpenSettleModal(job)}
                                            className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                                        >
                                            <CheckCircle2 className="w-3 h-3" />
                                            <span>Mark Paid</span>
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* 🟢 Column 2: Paid & Settled */}
                <div className="bg-[#0D1322]/70 border border-white/10 rounded-2xl p-4 flex flex-col min-h-[500px]">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                            <h2 className="text-sm font-bold text-white">{columns.paid.title}</h2>
                            <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">
                                {filterItems(columns.paid.items).length}
                            </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-400">
                            {companyCurrencySymbol}{columns.paid.total.toFixed(2)} {companyCurrency}
                        </span>
                    </div>

                    <div className="space-y-3.5 flex-grow">
                        {filterItems(columns.paid.items).length === 0 ? (
                            <div className="text-center py-12 text-xs text-gray-500">
                                No settled invoices recorded
                            </div>
                        ) : (
                            filterItems(columns.paid.items).map(job => (
                                <div key={job.id} className="bg-[#121A2D] border border-emerald-500/30 rounded-xl p-4 transition-all duration-200">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                                            {job.job_number}
                                        </span>
                                        <span className="text-xs font-extrabold text-emerald-400">
                                            ✓ {companyCurrencySymbol}{job.total_amount.toFixed(2)} {companyCurrency}
                                        </span>
                                    </div>

                                    <h3 className="text-xs font-bold text-white line-clamp-1 mb-1">{job.title}</h3>
                                    <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-3">
                                        <Building2 className="w-3 h-3 text-gray-500 shrink-0" />
                                        <span className="truncate">{job.customer?.name || 'Client'}</span>
                                    </p>

                                    <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-lg p-2 mb-3 text-[10px] text-emerald-300 flex items-center justify-between">
                                        <span>Status: Paid in Full</span>
                                        <span className="font-semibold">{job.completed_at || 'Settled'}</span>
                                    </div>

                                    <a 
                                        href={job.invoice_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="w-full flex items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 text-gray-200 font-semibold text-[11px] py-2 px-2.5 rounded-lg border border-white/10 transition-all"
                                    >
                                        <FileText className="w-3.5 h-3.5" />
                                        <span>View Paid Receipt & Invoice</span>
                                    </a>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* 🔴 Column 3: Past Due / Overdue */}
                <div className="bg-[#0D1322]/70 border border-white/10 rounded-2xl p-4 flex flex-col min-h-[500px]">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                            <h2 className="text-sm font-bold text-white">{columns.overdue.title}</h2>
                            <span className="text-[10px] font-bold bg-red-500/15 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30">
                                {filterItems(columns.overdue.items).length}
                            </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-red-400">
                            {companyCurrencySymbol}{columns.overdue.total.toFixed(2)} {companyCurrency}
                        </span>
                    </div>

                    <div className="space-y-3.5 flex-grow">
                        {filterItems(columns.overdue.items).length === 0 ? (
                            <div className="text-center py-12 text-xs text-gray-500">
                                No overdue invoices (&gt;14 days)
                            </div>
                        ) : (
                            filterItems(columns.overdue.items).map(job => (
                                <div key={job.id} className="bg-[#121A2D] border border-red-500/40 rounded-xl p-4 transition-all duration-200">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[11px] font-mono font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">
                                            {job.job_number}
                                        </span>
                                        <span className="text-xs font-extrabold text-red-400">
                                            {companyCurrencySymbol}{job.total_amount.toFixed(2)} {companyCurrency}
                                        </span>
                                    </div>

                                    <h3 className="text-xs font-bold text-white line-clamp-1 mb-1">{job.title}</h3>
                                    <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-3">
                                        <Building2 className="w-3 h-3 text-gray-500 shrink-0" />
                                        <span className="truncate">{job.customer?.name || 'Client'}</span>
                                    </p>

                                    <div className="bg-red-950/30 border border-red-500/30 rounded-lg p-2 mb-3 text-[10px] text-red-300 flex items-center justify-between">
                                        <span className="flex items-center gap-1">
                                            <AlertTriangle className="w-3 h-3" />
                                            <span>Past Due: {job.days_old} days</span>
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        <a 
                                            href={job.pay_url}
                                            className="flex items-center justify-center gap-1.5 bg-red-500 hover:bg-red-400 text-white font-extrabold text-[11px] py-2 px-2 rounded-lg transition-all"
                                        >
                                            <CreditCard className="w-3 h-3" />
                                            <span>Pay Now</span>
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() => handleOpenSettleModal(job)}
                                            className="flex items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 text-gray-200 font-semibold text-[11px] py-2 px-2 rounded-lg border border-white/10 transition-all"
                                        >
                                            <span>Mark Paid</span>
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>

            {/* Manual Payment Settlement Modal */}
            {settleModalJob && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="bg-[#0D1322] border border-white/10 rounded-2xl w-full max-w-md p-6 shadow-2xl relative">
                        <button
                            type="button"
                            onClick={() => setSettleModalJob(null)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                                <DollarSign className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-white">Record Manual Settlement</h3>
                                <p className="text-xs text-gray-400">Work Order: {settleModalJob.job_number}</p>
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 mb-5 text-xs text-gray-300 space-y-1">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Customer:</span>
                                <span className="font-bold text-white">{settleModalJob.customer?.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Total Invoice Amount:</span>
                                <span className="font-bold text-emerald-400">{companyCurrencySymbol}{settleModalJob.total_amount.toFixed(2)} {companyCurrency}</span>
                            </div>
                        </div>

                        <form onSubmit={handleSettleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                                    Payment Method
                                </label>
                                <select
                                    value={data.payment_method}
                                    onChange={(e) => setData('payment_method', e.target.value)}
                                    className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                                >
                                    <option value="cash">Cash on Delivery / Field Payment</option>
                                    <option value="bank_wire">Direct Bank Wire / Transfer</option>
                                    <option value="cheque">Company Cheque</option>
                                    <option value="pos_terminal">Mobile POS Card Terminal</option>
                                    <option value="chapa">Chapa Payment Link</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                                    Reference Notes
                                </label>
                                <input
                                    type="text"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    placeholder="Receipt #, cheque number, or bank deposit slip..."
                                    className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                                />
                            </div>

                            <div className="flex justify-end gap-2.5 pt-3">
                                <button
                                    type="button"
                                    onClick={() => setSettleModalJob(null)}
                                    className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl border border-white/10"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2 text-xs font-bold text-black bg-emerald-400 hover:bg-emerald-300 rounded-xl transition-all shadow-md shadow-emerald-500/20"
                                >
                                    {processing ? 'Recording...' : 'Confirm & Mark Paid'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
