import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import TextureCard from '../../Components/ui/TextureCard';
import AnimatedNumber from '../../Components/ui/AnimatedNumber';
import { 
    Building2, 
    DollarSign, 
    Phone, 
    Mail, 
    MapPin, 
    ShieldCheck, 
    Check, 
    ArrowRight,
    Users,
    Briefcase,
    Image,
    Lock,
    KeyRound,
    Layers,
    Search,
    Plus,
    X,
    Sparkles
} from 'lucide-react';

export default function Index({ 
    company, 
    stats = { team_members: 0, active_jobs: 0, customers: 0 },
    tradeCatalog = {},
    activeCategories = [],
    currencies = []
}) {
    const [searchSector, setSearchSector] = useState('');
    const [customSectorInput, setCustomSectorInput] = useState('');
    const [currencySearch, setCurrencySearch] = useState('');
    const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

    // 1. Company Profile Form State
    const profileForm = useForm({
        name: company?.name || '',
        logo_url: company?.logo_url || '',
        industry: company?.industry || 'Plumbing & Pipefitting',
        currency: company?.currency || 'USD',
        currency_symbol: company?.currency_symbol || '$',
        service_categories: company?.service_categories && company.service_categories.length > 0 
            ? company.service_categories 
            : activeCategories,
        email: company?.email || '',
        phone: company?.phone || '',
        address: company?.address || '',
        default_hourly_rate: company?.default_hourly_rate || 35.00,
        default_travel_rate: company?.default_travel_rate || 20.00,
        timezone: company?.timezone || 'UTC',
    });

    const toggleCategory = (category) => {
        const current = profileForm.data.service_categories || [];
        if (current.includes(category)) {
            profileForm.setData('service_categories', current.filter(c => c !== category));
        } else {
            profileForm.setData('service_categories', [...current, category]);
        }
    };

    const addCustomCategory = (e) => {
        e.preventDefault();
        const trimmed = customSectorInput.trim();
        const current = profileForm.data.service_categories || [];
        if (trimmed && !current.includes(trimmed)) {
            profileForm.setData('service_categories', [...current, trimmed]);
            setCustomSectorInput('');
        }
    };

    // 2. Password Setter Form State
    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitProfile = (e) => {
        e.preventDefault();
        profileForm.put('/organization', {
            preserveScroll: true,
        });
    };

    const submitPassword = (e) => {
        e.preventDefault();
        passwordForm.put('/organization/password', {
            preserveScroll: true,
            onSuccess: () => passwordForm.reset(),
        });
    };

    return (
        <AppLayout
            title="Organization Profile & Settings"
            headerAction={
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span className="text-gray-400">Plan:</span>
                    <span className="font-bold text-white uppercase">{company.plan}</span>
                </div>
            }
        >
            <Head title="Organization Settings" />

            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Team Members</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <Users className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={stats.team_members} />
                    </div>
                    <div className="text-xs text-gray-400">Staff & field technicians</div>
                </TextureCard>

                <TextureCard glowColor="rgba(255, 255, 255, 0.08)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Active Work Orders</span>
                        <div className="w-8 h-8 rounded-xl bg-white/5 text-zinc-300 flex items-center justify-center border border-white/10">
                            <Briefcase className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-white mb-1">
                        <AnimatedNumber value={stats.active_jobs} />
                    </div>
                    <div className="text-xs text-gray-400">Dispatched in system</div>
                </TextureCard>

                <TextureCard glowColor="rgba(245, 158, 11, 0.15)">
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-semibold text-gray-400">Default Labor Rate</span>
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
                            <DollarSign className="w-4 h-4" />
                        </div>
                    </div>
                    <div className="text-3xl font-extrabold text-amber-400 mb-1">
                        {company.currency_symbol || '$'}{Number(company.default_hourly_rate || 35).toFixed(2)}/hr
                    </div>
                    <div className="text-xs text-gray-400">Standard technician labor rate</div>
                </TextureCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Side: Profile & Password Setter (2 Cols) */}
                <div className="lg:col-span-2 space-y-6">
                    {/* 1. Company Profile & Operational Defaults */}
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center gap-2 pb-4 border-b border-white/10 mb-6">
                            <Building2 className="w-5 h-5 text-amber-400" />
                            <div>
                                <h3 className="text-base font-bold text-white">Company Profile & Configuration</h3>
                                <p className="text-xs text-gray-400">Manage company identity, operating currency, and default wage rates</p>
                            </div>
                        </div>

                        <form onSubmit={submitProfile} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Company / Business Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={profileForm.data.name}
                                        onChange={(e) => profileForm.setData('name', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Primary Trade / Industry *
                                    </label>
                                    <select
                                        value={profileForm.data.industry}
                                        onChange={(e) => profileForm.setData('industry', e.target.value)}
                                        className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    >
                                        <option value="Plumbing & Pipefitting">Plumbing & Pipefitting</option>
                                        <option value="HVAC & Refrigeration">HVAC & Refrigeration</option>
                                        <option value="Electrical & Wiring">Electrical & Wiring</option>
                                        <option value="General Contracting">General Contracting</option>
                                    </select>
                                </div>
                            </div>

                            {/* Operating Currency & Country Selector */}
                            <div className="pt-2">
                                <div className="flex items-center justify-between mb-1">
                                    <label className="block text-xs font-semibold text-gray-300">
                                        Operating Currency & Country
                                    </label>
                                    <span className="text-[11px] text-amber-400 font-bold">
                                        Active: {profileForm.data.currency} ({profileForm.data.currency_symbol})
                                    </span>
                                </div>
                                <div className="relative">
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <Search className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-gray-400" />
                                            <input
                                                type="text"
                                                value={currencySearch}
                                                onFocus={() => setShowCurrencyDropdown(true)}
                                                onChange={(e) => {
                                                    setCurrencySearch(e.target.value);
                                                    setShowCurrencyDropdown(true);
                                                }}
                                                placeholder="Search country or currency (e.g. Ethiopia, EUR, Naira, Rupee, Dollar)..."
                                                className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                            />
                                        </div>
                                        <div className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 flex items-center justify-center font-bold text-amber-400 text-xs min-w-[70px]">
                                            {profileForm.data.currency_symbol} {profileForm.data.currency}
                                        </div>
                                    </div>

                                    {/* Dropdown Options */}
                                    {showCurrencyDropdown && (
                                        <div className="absolute z-50 left-0 right-0 mt-1.5 max-h-56 overflow-y-auto bg-[#0E1526] border border-white/15 rounded-xl shadow-2xl p-2 space-y-1">
                                            {(currencies.length > 0 ? currencies : [
                                                { code: 'USD', name: 'US Dollar', symbol: '$', country: 'United States' },
                                                { code: 'EUR', name: 'Euro', symbol: '€', country: 'European Union' },
                                                { code: 'ETB', name: 'Ethiopian Birr', symbol: 'Br', country: 'Ethiopia' },
                                                { code: 'GBP', name: 'British Pound', symbol: '£', country: 'United Kingdom' },
                                                { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', country: 'Canada' },
                                                { code: 'AUD', name: 'Australian Dollar', symbol: 'AU$', country: 'Australia' },
                                                { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', country: 'Kenya' },
                                                { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', country: 'Nigeria' },
                                                { code: 'INR', name: 'Indian Rupee', symbol: '₹', country: 'India' },
                                                { code: 'AED', name: 'UAE Dirham', symbol: 'AED', country: 'United Arab Emirates' },
                                                { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR', country: 'Saudi Arabia' },
                                                { code: 'ZAR', name: 'South African Rand', symbol: 'R', country: 'South Africa' },
                                            ])
                                                .filter(c => {
                                                    const q = currencySearch.toLowerCase();
                                                    return !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.country.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q);
                                                })
                                                .slice(0, 30)
                                                .map(c => (
                                                    <button
                                                        key={c.code}
                                                        type="button"
                                                        onClick={() => {
                                                            profileForm.setData(prev => ({
                                                                ...prev,
                                                                currency: c.code,
                                                                currency_symbol: c.symbol,
                                                            }));
                                                            setCurrencySearch(`${c.country} - ${c.name} (${c.code})`);
                                                            setShowCurrencyDropdown(false);
                                                        }}
                                                        className={`w-full text-left p-2 rounded-lg flex items-center justify-between text-xs transition-colors ${
                                                            profileForm.data.currency === c.code 
                                                                ? 'bg-amber-500/20 text-amber-300 font-bold' 
                                                                : 'hover:bg-white/5 text-gray-200'
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <span className="w-8 text-center font-bold text-amber-400 bg-white/5 rounded px-1 py-0.5 text-[11px]">
                                                                {c.symbol}
                                                            </span>
                                                            <div>
                                                                <span className="font-semibold text-white">{c.name}</span>
                                                                <span className="text-[10px] text-gray-400 ml-1.5 font-normal">({c.country})</span>
                                                            </div>
                                                        </div>
                                                        <span className="text-[11px] font-mono uppercase text-gray-400">
                                                            {c.code}
                                                        </span>
                                                    </button>
                                                ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Trade Sectors Management Section */}
                            <div className="pt-4 border-t border-white/5 space-y-3">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <label className="block text-xs font-bold text-white flex items-center gap-1.5">
                                            <Layers className="w-3.5 h-3.5 text-amber-400" />
                                            <span>Active Trade Sectors & Specialties ({profileForm.data.service_categories?.length || 0} Configured)</span>
                                        </label>
                                        <p className="text-[11px] text-gray-400">These categories appear directly on your Job Dispatch board dropdowns</p>
                                    </div>
                                </div>

                                {/* Custom Sector Input Form */}
                                <div className="flex gap-2">
                                    <input 
                                        type="text"
                                        value={customSectorInput}
                                        onChange={(e) => setCustomSectorInput(e.target.value)}
                                        placeholder="Add custom trade specialty..."
                                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                    />
                                    <button
                                        type="button"
                                        onClick={addCustomCategory}
                                        className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-white/15 transition-all flex items-center gap-1"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>Add Tag</span>
                                    </button>
                                </div>

                                {/* Active Selected Badges */}
                                <div className="flex flex-wrap gap-1.5 p-2.5 bg-black/40 rounded-xl border border-white/10 max-h-36 overflow-y-auto">
                                    {(profileForm.data.service_categories || []).map((cat, idx) => (
                                        <span 
                                            key={idx}
                                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-lg"
                                        >
                                            <span>{cat}</span>
                                            <button
                                                type="button"
                                                onClick={() => toggleCategory(cat)}
                                                className="text-amber-400 hover:text-white"
                                            >
                                                <X className="w-3.5 h-3.5" />
                                            </button>
                                        </span>
                                    ))}
                                </div>

                                {/* 200+ Master Directory Browser */}
                                <div>
                                    <div className="relative mb-2">
                                        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input 
                                            type="text"
                                            value={searchSector}
                                            onChange={(e) => setSearchSector(e.target.value)}
                                            placeholder="Filter 200+ master trade sectors catalog..."
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-3.5 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500"
                                        />
                                    </div>

                                    <div className="max-h-48 overflow-y-auto space-y-2.5 p-2 bg-black/20 rounded-xl border border-white/5 pr-1">
                                        {Object.entries(tradeCatalog).map(([group, sectors]) => {
                                            const filtered = sectors.filter(s => 
                                                s.toLowerCase().includes(searchSector.toLowerCase()) ||
                                                group.toLowerCase().includes(searchSector.toLowerCase())
                                            );
                                            if (filtered.length === 0) return null;
                                            return (
                                                <div key={group} className="space-y-1">
                                                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                                                        {group}
                                                    </div>
                                                    <div className="flex flex-wrap gap-1">
                                                        {filtered.map(sec => {
                                                            const isSelected = (profileForm.data.service_categories || []).includes(sec);
                                                            return (
                                                                <button
                                                                    key={sec}
                                                                    type="button"
                                                                    onClick={() => toggleCategory(sec)}
                                                                    className={`text-[10px] px-2 py-0.5 rounded-md border transition-all ${
                                                                        isSelected
                                                                            ? 'bg-amber-500 text-black border-amber-400 font-bold'
                                                                            : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/20'
                                                                    }`}
                                                                >
                                                                    {isSelected ? '✓ ' : '+ '}{sec}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-1">
                                    Company Logo URL (Optional)
                                </label>
                                <div className="relative">
                                    <Image className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="url"
                                        value={profileForm.data.logo_url}
                                        onChange={(e) => profileForm.setData('logo_url', e.target.value)}
                                        placeholder="https://your-domain.com/logo.png"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Official Business Email
                                    </label>
                                    <input
                                        type="email"
                                        value={profileForm.data.email}
                                        onChange={(e) => profileForm.setData('email', e.target.value)}
                                        placeholder="contact@company.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Dispatch Phone
                                    </label>
                                    <input
                                        type="text"
                                        value={profileForm.data.phone}
                                        onChange={(e) => profileForm.setData('phone', e.target.value)}
                                        placeholder="+1 (555) 000-0000"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-1">
                                    Headquarters Address
                                </label>
                                <input
                                    type="text"
                                    value={profileForm.data.address}
                                    onChange={(e) => profileForm.setData('address', e.target.value)}
                                    placeholder="104 Broadway St, New York, NY"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/5">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Default Work Labor Rate ({profileForm.data.currency_symbol || '$'}/hr) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.50"
                                        required
                                        value={profileForm.data.default_hourly_rate}
                                        onChange={(e) => profileForm.setData('default_hourly_rate', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                    <span className="text-[10px] text-gray-500 block mt-1">Default rate for new technicians</span>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Default Travel Driving Rate ({profileForm.data.currency_symbol || '$'}/hr) *
                                    </label>
                                    <input
                                        type="number"
                                        step="0.50"
                                        required
                                        value={profileForm.data.default_travel_rate}
                                        onChange={(e) => profileForm.setData('default_travel_rate', e.target.value)}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                    <span className="text-[10px] text-gray-500 block mt-1">Paid during transit to job sites</span>
                                </div>
                            </div>

                            <div className="flex justify-end pt-3 border-t border-white/10">
                                <button
                                    type="submit"
                                    disabled={profileForm.processing}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
                                >
                                    <Check className="w-4 h-4" />
                                    <span>{profileForm.processing ? 'Saving...' : 'Save Profile Changes'}</span>
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* 2. Password Setter & Account Security Card */}
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-6 shadow-sm">
                        <div className="flex items-center gap-2 pb-4 border-b border-white/10 mb-6">
                            <KeyRound className="w-5 h-5 text-amber-400" />
                            <div>
                                <h3 className="text-base font-bold text-white">Account Password & Security</h3>
                                <p className="text-xs text-gray-400">Change your login password and manage access security</p>
                            </div>
                        </div>

                        <form onSubmit={submitPassword} className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-1">
                                    Current Password *
                                </label>
                                <div className="relative">
                                    <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input
                                        type="password"
                                        required
                                        value={passwordForm.data.current_password}
                                        onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                                {passwordForm.errors.current_password && (
                                    <span className="text-[10px] text-red-400 mt-1 block">{passwordForm.errors.current_password}</span>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        New Password *
                                    </label>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                        <input
                                            type="password"
                                            required
                                            value={passwordForm.data.password}
                                            onChange={(e) => passwordForm.setData('password', e.target.value)}
                                            placeholder="Minimum 6 characters"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                        />
                                    </div>
                                    {passwordForm.errors.password && (
                                        <span className="text-[10px] text-red-400 mt-1 block">{passwordForm.errors.password}</span>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                                        Confirm New Password *
                                    </label>
                                    <div className="relative">
                                        <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                        <input
                                            type="password"
                                            required
                                            value={passwordForm.data.password_confirmation}
                                            onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                                            placeholder="Repeat new password"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-3 border-t border-white/10">
                                <button
                                    type="submit"
                                    disabled={passwordForm.processing}
                                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-amber-500/20 transition-all cursor-pointer disabled:opacity-50"
                                >
                                    <Check className="w-4 h-4" />
                                    <span>{passwordForm.processing ? 'Updating Password...' : 'Update Password'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right Side: Plan Quotas & Onboarding Launcher (1 Col) */}
                <div className="space-y-5">
                    <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-5 shadow-sm">
                        <div className="flex items-center gap-2 font-bold text-sm text-white mb-2">
                            <ShieldCheck className="w-4 h-4 text-amber-400" />
                            <span>Subscription Tier</span>
                        </div>
                        <p className="text-xs text-gray-400 mb-4">
                            Your organization is currently on the <strong className="text-amber-400 capitalize">{company.plan}</strong> plan.
                        </p>

                        <Link
                            href="/billing"
                            className="w-full flex items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 text-white font-bold text-xs py-2.5 rounded-xl border border-white/10 transition-all"
                        >
                            <span>Manage Subscription & Limits</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-5">
                        <h4 className="text-xs font-bold text-white mb-1">Need to re-run onboarding?</h4>
                        <p className="text-xs text-gray-400 mb-3">
                            Launch the setup wizard to re-seed trade inventory catalogs.
                        </p>
                        <Link
                            href="/onboarding"
                            className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300"
                        >
                            <span>Launch Setup Wizard &rarr;</span>
                        </Link>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
