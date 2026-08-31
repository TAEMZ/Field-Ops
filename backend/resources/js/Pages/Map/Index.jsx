import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import { 
    MapPin, 
    Navigation, 
    Wrench, 
    Phone, 
    User, 
    Clock, 
    AlertTriangle,
    Layers,
    Globe,
    Compass,
    ArrowUpRight
} from 'lucide-react';

export default function Index({ jobs = [], technicians = [] }) {
    const [selectedJob, setSelectedJob] = useState(jobs[0] || null);
    const [mapType, setMapType] = useState('m'); // 'm' for Roadmap / Street, 'k' for Satellite

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'urgent': return 'text-red-400 bg-red-500/10 border-red-500/30';
            case 'high': return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
            case 'medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
            default: return 'text-zinc-300 bg-zinc-800/60 border-zinc-700/50';
        }
    };

    const targetAddress = selectedJob?.customer?.address || 'Bole Sub-City, Addis Ababa';
    const googleMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(targetAddress)}&t=${mapType}&z=15&ie=UTF8&iwloc=&output=embed`;

    return (
        <AppLayout
            title="Live Fleet GPS & Google Street Map"
            headerAction={
                <div className="flex items-center gap-3">
                    {/* Map Mode Switcher */}
                    <div className="flex items-center bg-[#111827] border border-white/10 rounded-xl p-1 text-xs">
                        <button
                            type="button"
                            onClick={() => setMapType('m')}
                            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                                mapType === 'm' ? 'bg-amber-500 text-black shadow' : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            Street View
                        </button>
                        <button
                            type="button"
                            onClick={() => setMapType('k')}
                            className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                                mapType === 'k' ? 'bg-amber-500 text-black shadow' : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            Satellite
                        </button>
                    </div>

                    <span className="text-xs text-gray-400 hidden sm:inline">
                        {jobs.length} Active Dispatches
                    </span>
                </div>
            }
        >
            <Head title="Live Fleet GPS Map" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-210px)] min-h-[640px]">
                {/* Left Side: Real Interactive Google Maps Container (2 Cols) */}
                <div className="lg:col-span-2 bg-[#0E1422] border border-white/10 rounded-2xl overflow-hidden shadow-sm relative flex flex-col justify-between">
                    {/* Top Floating Control Bar */}
                    <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center bg-[#0E1422]/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-lg">
                        <div className="flex items-center gap-2">
                            <Compass className="w-4 h-4 text-amber-400" />
                            <span className="text-xs font-bold text-white">
                                {selectedJob ? selectedJob.title : 'Live Fleet Positioning'}
                            </span>
                        </div>

                        <div className="flex items-center gap-3 text-xs">
                            <span className="text-amber-400 font-mono font-bold">
                                {selectedJob ? selectedJob.customer?.address : 'Select a work order'}
                            </span>
                        </div>
                    </div>

                    {/* Interactive Google Map Iframe */}
                    <div className="flex-1 w-full h-full min-h-[420px] bg-slate-900">
                        <iframe
                            title="Google Street Map Radar"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '440px' }}
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                            src={googleMapUrl}
                        />
                    </div>

                    {/* Bottom Dispatched Job Selector Pill Bar */}
                    <div className="bg-[#0E1422] border-t border-white/10 p-3 flex gap-2 overflow-x-auto">
                        {jobs.map((job) => (
                            <button
                                key={job.id}
                                type="button"
                                onClick={() => setSelectedJob(job)}
                                className={`px-3 py-2 rounded-xl text-left border shrink-0 transition-all cursor-pointer ${
                                    selectedJob?.id === job.id
                                        ? 'bg-amber-500/20 border-amber-500/60 text-white shadow'
                                        : 'bg-white/[0.02] border-white/5 text-gray-400 hover:text-white'
                                }`}
                            >
                                <div className="text-[10px] font-mono font-bold text-amber-400">{job.job_number}</div>
                                <div className="text-xs font-bold truncate max-w-[150px]">{job.title}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side: Selected Job Dispatch Details & Direct Nav (1 Col) */}
                <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-6 flex flex-col justify-between shadow-sm overflow-y-auto">
                    {selectedJob ? (
                        <div className="space-y-5">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-mono font-bold text-amber-400">
                                        {selectedJob.job_number}
                                    </span>
                                    <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${getPriorityColor(selectedJob.priority)}`}>
                                        {selectedJob.priority} Priority
                                    </span>
                                </div>
                                <h3 className="text-base font-bold text-white mb-1">{selectedJob.title}</h3>
                                <p className="text-xs text-gray-400">{selectedJob.description || 'No notes'}</p>
                            </div>

                            {/* Customer & Address Details */}
                            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3 text-xs">
                                <div>
                                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                                        Service Location
                                    </span>
                                    <div className="text-white font-bold flex items-start gap-2">
                                        <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                                        <span>{selectedJob.customer?.address || 'No address registered'}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                                    <div className="flex items-center gap-2">
                                        <User className="w-3.5 h-3.5 text-gray-400" />
                                        <span className="text-gray-300 font-semibold">{selectedJob.customer?.name}</span>
                                    </div>
                                    {selectedJob.customer?.phone && (
                                        <a 
                                            href={`tel:${selectedJob.customer.phone}`}
                                            className="text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
                                        >
                                            <Phone className="w-3.5 h-3.5" />
                                            <span>{selectedJob.customer.phone}</span>
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Assigned Field Tech */}
                            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-xs flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border border-white/10 flex items-center justify-center font-bold text-xs text-amber-300">
                                        {selectedJob.technician?.name?.substring(0, 2).toUpperCase() || 'UN'}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">{selectedJob.technician?.name || 'Unassigned'}</h4>
                                        <span className="text-gray-400 text-[11px]">{selectedJob.technician?.specialty || 'Field Tech'}</span>
                                    </div>
                                </div>
                                <span className="text-[10px] font-bold text-emerald-400 uppercase">
                                    {selectedJob.status?.replace('_', ' ')}
                                </span>
                            </div>

                            {/* Launch External Maps */}
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(selectedJob.customer?.address || '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                            >
                                <Navigation className="w-4 h-4" />
                                <span>Open Turn-by-Turn GPS Navigation</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    ) : (
                        <div className="text-center py-12 text-gray-500 text-xs">
                            Select a dispatched work order to view GPS details.
                        </div>
                    )}

                    {selectedJob && (
                        <div className="pt-4 border-t border-white/10">
                            <Link
                                href={`/jobs/${selectedJob.id}`}
                                className="w-full flex items-center justify-center gap-1.5 text-xs text-gray-300 hover:text-white bg-white/5 py-2.5 rounded-xl border border-white/5 transition-all"
                            >
                                <span>Open Full Work Order Spec &rarr;</span>
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
