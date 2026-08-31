import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    CheckCircle, 
    Clock, 
    Navigation, 
    Wrench, 
    Phone, 
    Layers, 
    MapPin, 
    Download,
    ShieldCheck,
    Car
} from 'lucide-react';
import BackgroundImageTexture from '../../Components/ui/BackgroundImageTexture';

export default function Track({ job }) {
    const steps = [
        { key: 'scheduled', label: 'Dispatched & Scheduled', icon: Clock },
        { key: 'en_route', label: 'Technician En Route', icon: Car },
        { key: 'in_progress', label: 'Service In Progress', icon: Wrench },
        { key: 'completed', label: 'Job Completed', icon: CheckCircle },
    ];

    const currentStepIndex = steps.findIndex((s) => s.key === job.status);

    return (
        <BackgroundImageTexture variant="grid-noise" opacity={0.05}>
            <div className="min-h-screen text-white font-sans p-4 sm:p-6 max-w-2xl mx-auto flex flex-col justify-between">
                <Head title={`Live Job Tracker - ${job.job_number}`} />

                <div>
                    {/* Public Brand Header */}
                    <div className="flex justify-between items-center bg-[#0E1422]/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 mb-6 shadow-xl">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                                <Layers className="w-5 h-5" />
                            </div>
                            <div>
                                <h1 className="text-base font-bold text-white">{job.company?.name || 'FieldOps Service'}</h1>
                                <span className="text-[11px] text-gray-400">Live Customer Tracking Portal</span>
                            </div>
                        </div>

                        <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                            {job.job_number}
                        </span>
                    </div>

                    {/* Live Progress Timeline */}
                    <div className="bg-[#0E1422]/90 backdrop-blur-md border border-white/10 rounded-2xl p-6 mb-6 shadow-xl">
                        <h2 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                            <span>Live Work Order Status</span>
                        </h2>

                        <div className="space-y-6 relative before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-white/10">
                            {steps.map((step, idx) => {
                                const isPassed = currentStepIndex >= idx;
                                const isCurrent = currentStepIndex === idx;
                                const StepIcon = step.icon;

                                return (
                                    <div key={step.key} className="flex items-start gap-4 relative z-10">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                                            isPassed 
                                                ? 'bg-gradient-to-br from-amber-500 to-amber-600 text-black border-amber-400 font-extrabold shadow-lg shadow-amber-500/20'
                                                : 'bg-[#111827] text-gray-500 border-white/10'
                                        }`}>
                                            <StepIcon className="w-5 h-5" />
                                        </div>

                                        <div className="pt-1.5">
                                            <h3 className={`text-sm font-bold ${isPassed ? 'text-white' : 'text-gray-500'}`}>
                                                {step.label}
                                            </h3>
                                            {isCurrent && (
                                                <span className="text-xs text-amber-400 font-semibold block mt-0.5 animate-pulse">
                                                    Current Live Status
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Assigned Technician Profile */}
                    {job.technician && (
                        <div className="bg-[#0E1422]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 mb-6 shadow-xl flex items-center justify-between">
                            <div className="flex items-center gap-3.5">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border border-white/10 flex items-center justify-center font-black text-sm text-amber-300">
                                    {job.technician.name.substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Your Assigned Technician</span>
                                    <h4 className="text-sm font-bold text-white">{job.technician.name}</h4>
                                    <span className="text-xs text-amber-400">{job.technician.specialty || 'Trade Specialist'}</span>
                                </div>
                            </div>

                            {job.technician.phone && (
                                <a
                                    href={`tel:${job.technician.phone}`}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-xs px-3.5 py-2 rounded-xl shadow-lg shadow-amber-500/20 cursor-pointer"
                                >
                                    <Phone className="w-3.5 h-3.5" />
                                    <span>Call Tech</span>
                                </a>
                            )}
                        </div>
                    )}

                    {/* Job Details & Service Location */}
                    <div className="bg-[#0E1422]/90 backdrop-blur-md border border-white/10 rounded-2xl p-5 mb-6 shadow-xl space-y-3 text-xs">
                        <div className="flex justify-between items-start pb-3 border-b border-white/10">
                            <div>
                                <span className="text-gray-400 block text-[10px] uppercase font-bold">Service Requested</span>
                                <h3 className="text-sm font-bold text-white">{job.title}</h3>
                            </div>
                            <div className="text-right">
                                <span className="text-gray-400 block text-[10px] uppercase font-bold">Estimated Cost</span>
                                <span className="text-emerald-400 font-bold text-sm">${Number(job.estimated_cost).toFixed(2)}</span>
                            </div>
                        </div>

                        <div>
                            <span className="text-gray-400 block text-[10px] uppercase font-bold mb-1">Service Address</span>
                            <div className="text-gray-200 flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                <span>{job.customer?.address || 'Client Address'}</span>
                            </div>
                        </div>

                        {job.description && (
                            <div className="pt-2 border-t border-white/5">
                                <span className="text-gray-400 block text-[10px] uppercase font-bold mb-1">Instructions / Notes</span>
                                <p className="text-gray-300 bg-white/[0.02] p-2.5 rounded-xl border border-white/5">{job.description}</p>
                            </div>
                        )}
                    </div>

                    {/* Invoice Download Action */}
                    {job.status === 'completed' && (
                        <a
                            href={`/jobs/${job.id}/invoice`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-bold text-xs py-3 rounded-xl border border-white/15 transition-all mb-6"
                        >
                            <Download className="w-4 h-4" />
                            <span>Download Official Service Receipt & Invoice (PDF)</span>
                        </a>
                    )}
                </div>

                {/* Footer */}
                <div className="text-center text-xs text-gray-500 py-4 border-t border-white/5">
                    Powered by <strong>{job.company?.name || 'FieldOps'}</strong> &bull; Secure Field Operations Platform
                </div>
            </div>
        </BackgroundImageTexture>
    );
}
