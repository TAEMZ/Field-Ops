import React from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import { 
    CreditCard, 
    Check, 
    Zap, 
    Sparkles, 
    ShieldCheck, 
    Receipt, 
    ArrowRight, 
    Clock, 
    CheckCircle2, 
    XCircle 
} from 'lucide-react';

export default function Index({ currentPlan, company, plans, transactions }) {
    const handleUpgrade = (planId) => {
        router.post('/billing/subscribe', { plan: planId });
    };

    return (
        <AppLayout
            title="Subscription & Billing"
            headerAction={
                <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl text-emerald-400 text-xs font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Active Plan: <strong className="capitalize">{currentPlan}</strong></span>
                </div>
            }
        >
            <Head title="Subscription & Plans - FieldOps SaaS" />

            {/* Header Banner */}
            <div className="bg-gradient-to-r from-blue-900/30 via-cyan-900/20 to-slate-900/40 border border-blue-500/20 rounded-2xl p-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider mb-1">
                        <Sparkles className="w-4 h-4" />
                        <span>Chapa Secured Payment Gateway</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-white">Upgrade Your Field Operations Suite</h2>
                    <p className="text-xs text-gray-400 mt-1 max-w-xl">
                        Power up your field service dispatching, customer signature collection, and technician mobile fleet with zero limits.
                    </p>
                </div>

                <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-xl shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold text-sm">
                        ETB
                    </div>
                    <div>
                        <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block">Billing Currency</span>
                        <span className="text-xs font-bold text-white">Ethiopian Birr (ETB)</span>
                    </div>
                </div>
            </div>

            {/* 3 Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {plans.map((plan) => {
                    const isCurrent = currentPlan === plan.id;
                    const isRecommended = plan.recommended;

                    return (
                        <div
                            key={plan.id}
                            className={`relative bg-[#111827] rounded-2xl p-6 flex flex-col justify-between transition-all ${
                                isRecommended
                                    ? 'border-2 border-blue-500 shadow-xl shadow-blue-500/15 scale-[1.02]'
                                    : 'border border-white/10 hover:border-white/20'
                            }`}
                        >
                            {isRecommended && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-md shadow-blue-500/30">
                                    Most Popular
                                </div>
                            )}

                            <div>
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="text-base font-extrabold text-white">{plan.name}</h3>
                                        <p className="text-xs text-gray-400 mt-1">{plan.description}</p>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="my-5 pb-5 border-b border-white/10">
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-3xl font-black text-white">
                                            {Number(plan.price).toLocaleString()}
                                        </span>
                                        <span className="text-xs text-gray-400 font-bold">ETB / month</span>
                                    </div>
                                    <span className="text-[11px] text-emerald-400 font-medium">Billed monthly with Chapa</span>
                                </div>

                                {/* Features List */}
                                <div className="space-y-3 mb-6">
                                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                                        Included Features:
                                    </span>
                                    {plan.features.map((feat, idx) => (
                                        <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300">
                                            <div className="w-4 h-4 rounded-full bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                                                <Check className="w-3 h-3" />
                                            </div>
                                            <span>{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Action Button */}
                            <div>
                                {isCurrent ? (
                                    <button
                                        disabled
                                        className="w-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 cursor-default"
                                    >
                                        <CheckCircle2 className="w-4 h-4" />
                                        <span>Current Active Plan</span>
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleUpgrade(plan.id)}
                                        className={`w-full font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
                                            isRecommended
                                                ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white shadow-blue-600/30'
                                                : 'bg-white/10 hover:bg-white/15 text-white border border-white/10'
                                        }`}
                                    >
                                        <span>Upgrade with Chapa</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Payment & Transaction History Table */}
            <div className="bg-[#111827] border border-white/10 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-5">
                    <Receipt className="w-5 h-5 text-blue-400" />
                    <div>
                        <h3 className="text-base font-bold text-white">Chapa Transaction History</h3>
                        <p className="text-xs text-gray-400">Record of all payments and plan renewals</p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 bg-white/[0.02] text-gray-400 font-bold uppercase tracking-wider text-[11px]">
                                <th className="p-3.5 pl-4">Transaction Ref</th>
                                <th className="p-3.5">Plan</th>
                                <th className="p-3.5">Amount</th>
                                <th className="p-3.5">Date</th>
                                <th className="p-3.5">Payment Method</th>
                                <th className="p-3.5 pr-4 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {transactions.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-6 text-center text-gray-500 text-xs">
                                        No transaction history found yet. Choose a plan above to make your first payment.
                                    </td>
                                </tr>
                            ) : (
                                transactions.map((tx) => (
                                    <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="p-3.5 pl-4 font-mono font-bold text-blue-400">
                                            {tx.tx_ref}
                                        </td>
                                        <td className="p-3.5 font-semibold text-white capitalize">
                                            {tx.plan} Plan
                                        </td>
                                        <td className="p-3.5 font-bold text-white">
                                            {Number(tx.amount).toLocaleString()} {tx.currency}
                                        </td>
                                        <td className="p-3.5 text-gray-400">
                                            {new Date(tx.created_at).toLocaleString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                hour: 'numeric',
                                                minute: '2-digit',
                                                hour12: true
                                            })}
                                        </td>
                                        <td className="p-3.5 text-gray-400 uppercase text-[10px]">
                                            {tx.payment_method || 'Chapa Gateway'}
                                        </td>
                                        <td className="p-3.5 pr-4 text-right">
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border ${
                                                tx.status === 'success'
                                                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                                                    : tx.status === 'pending'
                                                    ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                                                    : 'bg-red-500/15 text-red-400 border-red-500/30'
                                            }`}>
                                                {tx.status === 'success' && <CheckCircle2 className="w-3 h-3" />}
                                                {tx.status === 'pending' && <Clock className="w-3 h-3" />}
                                                {tx.status === 'failed' && <XCircle className="w-3 h-3" />}
                                                <span>{tx.status}</span>
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
