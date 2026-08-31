import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import TextureCard from '../../Components/ui/TextureCard';
import AnimatedNumber from '../../Components/ui/AnimatedNumber';
import Avatar from '../../Components/ui/Avatar';
import { 
    Users, 
    Plus, 
    Wrench, 
    Mail, 
    Phone, 
    CheckCircle, 
    Clock, 
    AlertTriangle, 
    Shield, 
    X,
    AlertCircle,
    ArrowUpRight,
    Lock,
    DollarSign
} from 'lucide-react';

export default function Index({ technicians, auth }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'technician',
        phone: '',
        specialty: 'Plumbing & Pipefitting',
        hourly_rate: 35.00,
        travel_rate: 20.00,
    });

    const openModal = () => {
        reset();
        setIsModalOpen(true);
    };

    const submitTech = (e) => {
        e.preventDefault();
        post('/technicians', {
            preserveScroll: true,
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            }
        });
    };

    const totalActiveJobs = technicians.reduce((acc, t) => acc + (t.active_jobs_count || 0), 0);
    const onJobCount = technicians.filter(t => t.status === 'on_job').length;
    const availableCount = technicians.filter(t => t.status !== 'on_job').length;

    const hasErrors = Object.keys(errors).length > 0;

    return (
        <AppLayout
            title="Field Technicians & Staff Roster"
            headerAction={
                <button
                    type="button"
                    onClick={openModal}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    <span>Register Team Member</span>
                </button>
            }
        >
            <Head title="Technicians Fleet" />

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Total Workforce</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Users className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={technicians.length} />
                    </div>
                    <div className="text-xs text-gray-400">Registered staff & techs</div>
                </TextureCard>

                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Currently On Job Site</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Clock className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-amber-400 mb-1">
                        <AnimatedNumber value={onJobCount} />
                    </div>
                    <div className="text-xs text-amber-400 font-medium">In transit or on-site</div>
                </TextureCard>

                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Available for Dispatch</span>
                        <div className="w-8 h-8 rounded-xl bg-white/5 text-zinc-300 flex items-center justify-center border border-white/10">
                            <CheckCircle className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={availableCount} />
                    </div>
                    <div className="text-xs text-gray-400 font-medium">Ready for dispatch</div>
                </TextureCard>

                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Live Active Jobs</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Wrench className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={totalActiveJobs} />
                    </div>
                    <div className="text-xs text-gray-400 font-medium">Across all team members</div>
                </TextureCard>
            </div>

            {/* Technicians Grid */}
            {technicians.length === 0 ? (
                <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-12 text-center">
                    <Users className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-white mb-1">No Team Members Registered Yet</h3>
                    <p className="text-xs text-gray-400 max-w-md mx-auto mb-6">
                        Register your team members below so you can assign work orders and let them log into the Flutter mobile app.
                    </p>
                    <button
                        type="button"
                        onClick={openModal}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Register First Team Member</span>
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {technicians.map((tech) => (
                        <div 
                            key={tech.id} 
                            className="bg-[#0E1422] border border-white/10 hover:border-white/20 rounded-2xl p-5 shadow-sm flex flex-col justify-between transition-all"
                        >
                            <div>
                                {/* Header with Avatar Library */}
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <Avatar 
                                            name={tech.name} 
                                            size="md" 
                                            variant="initials" 
                                        />
                                        <div>
                                            <h3 className="text-sm font-bold text-white">{tech.name}</h3>
                                            <span className="text-xs text-amber-400 font-semibold flex items-center gap-1">
                                                <Wrench className="w-3 h-3" />
                                                {tech.specialty || 'General Service'}
                                            </span>
                                        </div>
                                    </div>

                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${
                                        tech.status === 'on_job' 
                                            ? 'bg-orange-500/15 text-orange-400 border-orange-500/30' 
                                            : 'bg-zinc-800/80 text-zinc-300 border-zinc-700/50'
                                    }`}>
                                        {tech.status?.replace('_', ' ') || 'Available'}
                                    </span>
                                </div>

                                {/* Contact Details */}
                                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 space-y-1.5 text-xs text-gray-400 mb-4">
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-3.5 h-3.5 text-gray-500" />
                                        <span>{tech.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Phone className="w-3.5 h-3.5 text-gray-500" />
                                        <span>{tech.phone || 'Not set'}</span>
                                    </div>
                                </div>

                                {/* Work Order Stats */}
                                <div className="grid grid-cols-2 gap-2.5 mb-4">
                                    <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5 text-center">
                                        <div className="text-lg font-extrabold text-amber-400">{tech.active_jobs_count || 0}</div>
                                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Active Jobs</div>
                                    </div>
                                    <div className="bg-zinc-800/60 border border-zinc-700/50 rounded-xl p-2.5 text-center">
                                        <div className="text-lg font-extrabold text-zinc-200">{tech.completed_jobs_count || 0}</div>
                                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Completed</div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/10 mt-4">
                                <Link
                                    href={`/jobs?technician_id=${tech.id}`}
                                    className="w-full flex items-center justify-center gap-1.5 text-xs text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 py-2 rounded-xl border border-white/5 transition-all"
                                >
                                    <span>View All {tech.name}'s Jobs &rarr;</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal: Register Technician / Staff */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Users className="w-5 h-5 text-amber-400" />
                                <span>Register Team Member</span>
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {hasErrors && (
                            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>Please fix the errors below before submitting.</span>
                            </div>
                        )}

                        <form onSubmit={submitTech} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="e.g. Jordan Miller"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                />
                                {errors.name && <span className="text-[11px] text-red-400 mt-1 block">{errors.name}</span>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Email (Login Username) *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="jordan@company.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                    {errors.email && <span className="text-[11px] text-red-400 mt-1 block">{errors.email}</span>}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Assign Login Password *
                                    </label>
                                    <div className="relative">
                                        <Lock className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                        <input
                                            type="password"
                                            required
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            placeholder="Minimum 6 characters"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                        />
                                    </div>
                                    {errors.password && <span className="text-[11px] text-red-400 mt-1 block">{errors.password}</span>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Role / Access Level
                                    </label>
                                    <select
                                        value={data.role}
                                        onChange={(e) => setData('role', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="technician">Field Technician (Mobile App)</option>
                                        <option value="dispatcher">Dispatcher / Staff (Web App)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Primary Specialty *
                                    </label>
                                    <select
                                        value={data.specialty}
                                        onChange={(e) => setData('specialty', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="Plumbing & Pipefitting">Plumbing & Pipefitting</option>
                                        <option value="HVAC & Refrigeration">HVAC & Refrigeration</option>
                                        <option value="Electrical & Wiring">Electrical & Wiring</option>
                                        <option value="General Contracting">General Contracting</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Work Labor Rate ($/hr)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.50"
                                        value={data.hourly_rate}
                                        onChange={(e) => setData('hourly_rate', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Travel Rate ($/hr)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.50"
                                        value={data.travel_rate}
                                        onChange={(e) => setData('travel_rate', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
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
                                    <span>{processing ? 'Registering...' : 'Register Team Member'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
