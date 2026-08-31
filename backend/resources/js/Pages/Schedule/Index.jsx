import React, { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import { 
    Calendar as CalendarIcon, 
    ChevronLeft, 
    ChevronRight, 
    Plus, 
    Clock, 
    User, 
    MapPin, 
    Wrench,
    X,
    Filter
} from 'lucide-react';

export default function Index({
    currentDate,
    startOfWeek,
    endOfWeek,
    technicians = [],
    customers = [],
    jobs = []
}) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState({ techId: '', time: '' });

    const { data, setData, post, processing, reset, errors } = useForm({
        customer_id: '',
        technician_id: '',
        title: '',
        description: '',
        priority: 'medium',
        scheduled_at: '',
        estimated_cost: '200.00',
    });

    const days = [
        { name: 'Mon', date: new Date(new Date(startOfWeek).setDate(new Date(startOfWeek).getDate() + 0)).toISOString().slice(0, 10) },
        { name: 'Tue', date: new Date(new Date(startOfWeek).setDate(new Date(startOfWeek).getDate() + 1)).toISOString().slice(0, 10) },
        { name: 'Wed', date: new Date(new Date(startOfWeek).setDate(new Date(startOfWeek).getDate() + 2)).toISOString().slice(0, 10) },
        { name: 'Thu', date: new Date(new Date(startOfWeek).setDate(new Date(startOfWeek).getDate() + 3)).toISOString().slice(0, 10) },
        { name: 'Fri', date: new Date(new Date(startOfWeek).setDate(new Date(startOfWeek).getDate() + 4)).toISOString().slice(0, 10) },
        { name: 'Sat', date: new Date(new Date(startOfWeek).setDate(new Date(startOfWeek).getDate() + 5)).toISOString().slice(0, 10) },
        { name: 'Sun', date: new Date(new Date(startOfWeek).setDate(new Date(startOfWeek).getDate() + 6)).toISOString().slice(0, 10) },
    ];

    const timeSlots = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

    const navigateWeek = (direction) => {
        const curr = new Date(currentDate);
        curr.setDate(curr.getDate() + (direction * 7));
        router.get('/schedule', { date: curr.toISOString().slice(0, 10) }, { preserveState: true });
    };

    const openQuickDispatch = (techId, time, date) => {
        const scheduledTime = `${date}T${time}:00`;
        setData({
            customer_id: customers[0]?.id || '',
            technician_id: techId,
            title: '',
            description: '',
            priority: 'medium',
            scheduled_at: scheduledTime,
            estimated_cost: '250.00',
        });
        setIsModalOpen(true);
    };

    const submitJob = (e) => {
        e.preventDefault();
        post('/jobs', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            }
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'scheduled': return 'bg-amber-500/20 border-amber-500/40 text-amber-300';
            case 'en_route': return 'bg-orange-500/20 border-orange-500/40 text-orange-300';
            case 'in_progress': return 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300';
            case 'completed': return 'bg-teal-500/20 border-teal-500/40 text-teal-300';
            default: return 'bg-gray-500/20 border-gray-500/40 text-gray-300';
        }
    };

    return (
        <AppLayout
            title="Visual Dispatch Schedule & Timeline"
            headerAction={
                <div className="flex items-center gap-3">
                    <div className="flex items-center bg-[#111827] border border-white/10 rounded-xl p-1">
                        <button
                            onClick={() => navigateWeek(-1)}
                            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="px-3 text-xs font-bold text-white">
                            {startOfWeek} &rarr; {endOfWeek}
                        </span>
                        <button
                            onClick={() => navigateWeek(1)}
                            className="p-1.5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Schedule Job</span>
                    </button>
                </div>
            }
        >
            <Head title="Dispatch Schedule" />

            {/* Days Header */}
            <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-4 mb-6 shadow-sm overflow-x-auto">
                <div className="grid grid-cols-7 gap-2 min-w-[700px]">
                    {days.map((day) => {
                        const isToday = day.date === new Date().toISOString().slice(0, 10);
                        return (
                            <div 
                                key={day.date}
                                className={`text-center p-2.5 rounded-xl border transition-all ${
                                    isToday 
                                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 shadow-sm' 
                                        : 'bg-white/[0.02] border-white/5 text-gray-400'
                                }`}
                            >
                                <span className="text-[11px] font-bold uppercase block">{day.name}</span>
                                <span className="text-sm font-black text-white">{day.date.slice(8, 10)}</span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Technician Dispatch Timelines Grid */}
            <div className="space-y-6">
                {technicians.length === 0 ? (
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-12 text-center text-gray-500 text-sm">
                        No technicians registered. Register your team members on the Technicians page to view the schedule.
                    </div>
                ) : (
                    technicians.map((tech) => {
                        const techJobs = jobs.filter((j) => j.technician_id === tech.id);

                        return (
                            <div 
                                key={tech.id}
                                className="bg-[#0E1422] border border-white/10 rounded-2xl p-5 shadow-sm"
                            >
                                {/* Tech Header */}
                                <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border border-white/10 flex items-center justify-center font-bold text-xs text-amber-300">
                                            {tech.name.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-white">{tech.name}</h3>
                                            <span className="text-xs text-amber-400 font-medium">{tech.specialty || 'Field Tech'}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 text-xs">
                                        <span className="text-gray-400">{techJobs.length} work orders this week</span>
                                    </div>
                                </div>

                                {/* Weekly Time Blocks */}
                                <div className="grid grid-cols-7 gap-2 min-w-[700px] overflow-x-auto">
                                    {days.map((day) => {
                                        const dayJobs = techJobs.filter((j) => j.scheduled_at && j.scheduled_at.startsWith(day.date));

                                        return (
                                            <div 
                                                key={day.date}
                                                className="bg-white/[0.02] border border-white/5 rounded-xl p-2 min-h-[140px] flex flex-col justify-between"
                                            >
                                                <div className="space-y-1.5">
                                                    {dayJobs.length === 0 ? (
                                                        <div className="text-[10px] text-gray-600 text-center py-4">
                                                            Available
                                                        </div>
                                                    ) : (
                                                        dayJobs.map((job) => (
                                                            <Link
                                                                key={job.id}
                                                                href={`/jobs/${job.id}`}
                                                                className={`block p-2 rounded-lg border text-left transition-all hover:scale-[1.02] ${getStatusColor(job.status)}`}
                                                            >
                                                                <div className="text-[10px] font-mono font-bold truncate">{job.job_number}</div>
                                                                <div className="text-xs font-bold text-white truncate">{job.title}</div>
                                                                <div className="text-[10px] text-gray-300 truncate">{job.customer?.name}</div>
                                                                <div className="text-[9px] text-gray-400 flex items-center gap-1 mt-1">
                                                                    <Clock className="w-2.5 h-2.5" />
                                                                    <span>{new Date(job.scheduled_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                                </div>
                                                            </Link>
                                                        ))
                                                    )}
                                                </div>

                                                <button
                                                    onClick={() => openQuickDispatch(tech.id, '09:00', day.date)}
                                                    className="w-full mt-2 py-1 text-[10px] font-bold text-gray-500 hover:text-amber-400 hover:bg-white/5 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                                >
                                                    <Plus className="w-2.5 h-2.5" />
                                                    <span>Add Job</span>
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Quick Dispatch Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <CalendarIcon className="w-5 h-5 text-amber-400" />
                                <span>Schedule Service Job</span>
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitJob} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Customer *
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
                                    Assign Technician *
                                </label>
                                <select
                                    required
                                    value={data.technician_id}
                                    onChange={(e) => setData('technician_id', e.target.value)}
                                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                >
                                    <option value="">-- Select Technician --</option>
                                    {technicians.map((t) => (
                                        <option key={t.id} value={t.id}>{t.name} ({t.specialty})</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Work Order Title *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="e.g. Electrical Panel Upgrade"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Scheduled At *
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
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-amber-500"
                                    />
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
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Dispatch to Schedule</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
