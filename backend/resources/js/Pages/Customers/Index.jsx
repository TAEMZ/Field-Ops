import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import Avatar from '../../Components/ui/Avatar';
import { 
    Contact, 
    Plus, 
    Search, 
    X, 
    Phone, 
    Mail, 
    MapPin, 
    Navigation, 
    Check, 
    AlertCircle 
} from 'lucide-react';

export default function Index({ customers = [], filters = {} }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const customersList = Array.isArray(customers) ? customers : (customers?.data || []);
    const paginationLinks = customers?.links || [];

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/customers', { search }, { preserveState: true });
    };

    const { data, setData, post, processing, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        address: '',
        city: 'Springfield',
        postal_code: '97477',
        notes: '',
    });

    const submitCustomer = (e) => {
        e.preventDefault();
        post('/customers', {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            }
        });
    };

    return (
        <AppLayout
            title="Customer & Client Directory"
            headerAction={
                <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-extrabold py-2.5 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add New Customer</span>
                </button>
            }
        >
            <Head title="Customers CRM" />

            {/* Search Bar */}
            <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-4 mb-6 shadow-sm">
                <form onSubmit={handleSearch} className="flex gap-3">
                    <div className="relative flex-1">
                        <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input 
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by customer name, email, phone, or address..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
                    >
                        Search
                    </button>
                    {search && (
                        <button
                            type="button"
                            onClick={() => { setSearch(''); router.get('/customers'); }}
                            className="flex items-center gap-1 text-red-400 hover:text-red-300 text-xs font-semibold px-3 py-2"
                        >
                            <X className="w-3.5 h-3.5" />
                            <span>Clear</span>
                        </button>
                    )}
                </form>
            </div>

            {/* Customer Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {customersList.length === 0 ? (
                    <div className="col-span-full text-center py-12 text-gray-500 text-sm">
                        No customers found. Add your first customer to get started!
                    </div>
                ) : (
                    customersList.map((c) => (
                        <div 
                            key={c.id} 
                            className="bg-[#111827] border border-white/10 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <Avatar 
                                        name={c.name} 
                                        size="md" 
                                        variant="initials" 
                                    />
                                    <div>
                                        <h3 className="text-sm font-bold text-white leading-snug">{c.name}</h3>
                                        <span className="text-[11px] text-gray-500 font-medium">
                                            {c.service_jobs_count || 0} Total Work Orders
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2 text-xs mb-4">
                                    <div className="flex items-center gap-2 text-blue-400 font-semibold">
                                        <Phone className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                                        <span>{c.phone}</span>
                                    </div>
                                    {c.email && (
                                        <div className="flex items-center gap-2 text-gray-400">
                                            <Mail className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                                            <span>{c.email}</span>
                                        </div>
                                    )}
                                    <div className="flex items-start gap-2 text-gray-300">
                                        <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                                        <span>{c.address}, {c.city}</span>
                                    </div>
                                </div>

                                {c.notes && (
                                    <div className="text-[11px] text-amber-200 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20 mb-4">
                                        {c.notes}
                                    </div>
                                )}
                            </div>

                            <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs">
                                <a
                                    href={`https://maps.google.com/?q=${encodeURIComponent(`${c.address} ${c.city}`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-white flex items-center gap-1 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5"
                                >
                                    <Navigation className="w-3 h-3" />
                                    <span>Map</span>
                                </a>
                                <Link
                                    href={`/jobs?search=${encodeURIComponent(c.name)}`}
                                    className="text-blue-400 hover:text-blue-300 font-semibold"
                                >
                                    View Jobs &rarr;
                                </Link>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Modal: Add Customer */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-[#111827] border border-white/10 rounded-2xl w-full max-w-lg p-6 shadow-2xl">
                        <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-5">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <Contact className="w-5 h-5 text-emerald-400" />
                                <span>Add New Customer</span>
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submitCustomer} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Customer / Business Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="e.g. Apex Dental Clinic or John Doe"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        placeholder="+1 (555) 000-0000"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="client@domain.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Street Address *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.address}
                                    onChange={(e) => setData('address', e.target.value)}
                                    placeholder="1040 NW Healthcare Way, Suite 200"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">City</label>
                                    <input
                                        type="text"
                                        value={data.city}
                                        onChange={(e) => setData('city', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-400 mb-1">Zip Code</label>
                                    <input
                                        type="text"
                                        value={data.postal_code}
                                        onChange={(e) => setData('postal_code', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-400 mb-1">
                                    Access Instructions / Notes
                                </label>
                                <textarea
                                    rows="2"
                                    value={data.notes}
                                    onChange={(e) => setData('notes', e.target.value)}
                                    placeholder="Gate codes, parking instructions..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg shadow-emerald-600/30 transition-all disabled:opacity-50"
                                >
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Save Customer</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
