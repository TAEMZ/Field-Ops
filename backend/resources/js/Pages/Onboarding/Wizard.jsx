import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { 
    Building2, 
    Wrench, 
    Zap, 
    Flame, 
    Hammer, 
    DollarSign, 
    User, 
    Check, 
    ArrowRight, 
    ArrowLeft, 
    Package,
    Image,
    Lock,
    Search,
    Plus,
    X,
    Layers,
    Sparkles
} from 'lucide-react';

export default function Wizard({ company, user, tradeCatalog = {}, defaultCategories = [], currencies = [] }) {
    const [step, setStep] = useState(1);
    const [searchSector, setSearchSector] = useState('');
    const [customSectorInput, setCustomSectorInput] = useState('');
    const [currencySearch, setCurrencySearch] = useState('');
    const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        company_name: company?.name || '',
        logo_url: company?.logo_url || '',
        industry: company?.industry || 'Plumbing & Pipefitting',
        currency: company?.currency || 'USD',
        currency_symbol: company?.currency_symbol || '$',
        service_categories: company?.service_categories && company.service_categories.length > 0 
            ? company.service_categories 
            : (defaultCategories.length > 0 ? defaultCategories : ['Commercial HVAC Rooftop Units (RTU)', 'Commercial Backflow Prevention & Testing']),
        phone: company?.phone || '',
        address: company?.address || '',
        default_hourly_rate: company?.default_hourly_rate || 35.00,
        default_travel_rate: company?.default_travel_rate || 20.00,
        first_technician_name: '',
        first_technician_email: '',
        first_technician_phone: '',
        first_technician_password: '',
    });

    const industries = [
        { id: 'Plumbing & Pipefitting', name: 'Plumbing & Drainage', icon: Wrench, desc: 'Pipes, fixtures, water heaters, backflow' },
        { id: 'HVAC & Refrigeration', name: 'HVAC & Climate Control', icon: Flame, desc: 'AC units, chillers, heat pumps, cold storage' },
        { id: 'Electrical & Wiring', name: 'Electrical & Power', icon: Zap, desc: 'Switchgear, EV chargers, solar arrays, panels' },
        { id: 'General Contracting', name: 'General Field Service', icon: Hammer, desc: 'Facilities maintenance, doors, multi-trade' },
    ];

    const toggleCategory = (category) => {
        if (data.service_categories.includes(category)) {
            setData('service_categories', data.service_categories.filter(c => c !== category));
        } else {
            setData('service_categories', [...data.service_categories, category]);
        }
    };

    const addCustomCategory = (e) => {
        e.preventDefault();
        const trimmed = customSectorInput.trim();
        if (trimmed && !data.service_categories.includes(trimmed)) {
            setData('service_categories', [...data.service_categories, trimmed]);
            setCustomSectorInput('');
        }
    };

    const submitComplete = (e) => {
        e.preventDefault();
        post('/onboarding/complete');
    };

    const steps = [
        { num: 1, label: 'Company Profile' },
        { num: 2, label: 'Trade Sectors (Optional)' },
        { num: 3, label: 'Workforce & Rates' },
        { num: 4, label: 'Review & Launch' }
    ];

    return (
        <div className="min-h-screen bg-[#070A12] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
            <Head title="Configure Organization - FieldOps" />

            <div className="w-full max-w-2xl">
                {/* Brand Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">
                        Organization Onboarding & Setup
                    </h1>
                    <p className="text-xs text-gray-400">
                        Set up your company profile, 200+ trade catalog sectors, and field workforce settings
                    </p>
                </div>

                {/* Stepper Header */}
                <div className="grid grid-cols-4 gap-2.5 mb-6">
                    {steps.map((s) => (
                        <div 
                            key={s.num}
                            className={`p-3 rounded-xl border text-center transition-all ${
                                step === s.num 
                                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-400' 
                                    : step > s.num 
                                        ? 'bg-white/5 border-emerald-500/30 text-emerald-400'
                                        : 'bg-white/5 border-white/10 text-gray-400'
                            }`}
                        >
                            <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5">
                                Step {s.num}
                            </div>
                            <div className="text-xs font-bold truncate">
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Form Card */}
                <div className="bg-[#0D1322] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
                    
                    {/* STEP 1: Company Profile & Industry */}
                    {step === 1 && (
                        <div className="space-y-5 animate-fade-in">
                            <div>
                                <h2 className="text-lg font-bold text-white mb-1">Company Profile</h2>
                                <p className="text-xs text-gray-400">Enter your contractor or field service company details</p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Company Legal Name</label>
                                <input 
                                    type="text"
                                    value={data.company_name}
                                    onChange={(e) => setData('company_name', e.target.value)}
                                    placeholder="e.g. Apex Mechanical Services"
                                    className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                />
                                {errors.company_name && <p className="text-[11px] text-red-400 mt-1">{errors.company_name}</p>}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Company Logo URL (Optional)</label>
                                <input 
                                    type="text"
                                    value={data.logo_url}
                                    onChange={(e) => setData('logo_url', e.target.value)}
                                    placeholder="https://example.com/logo.png"
                                    className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-300 mb-2">Primary Trade Discipline</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {industries.map((ind) => {
                                        const Icon = ind.icon;
                                        const isSelected = data.industry === ind.id;
                                        return (
                                            <button
                                                key={ind.id}
                                                type="button"
                                                onClick={() => setData('industry', ind.id)}
                                                className={`p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all ${
                                                    isSelected 
                                                        ? 'bg-amber-500/15 border-amber-500/50 text-white ring-1 ring-amber-500/50' 
                                                        : 'bg-[#121A2D] border-white/10 hover:border-white/20 text-gray-300'
                                                }`}
                                            >
                                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                                    isSelected ? 'bg-amber-500 text-black' : 'bg-white/5 text-gray-400'
                                                }`}>
                                                    <Icon className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="text-xs font-bold text-white">{ind.name}</div>
                                                    <div className="text-[10px] text-gray-400 mt-0.5">{ind.desc}</div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Operating Currency & Country Selector */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="block text-xs font-semibold text-gray-300">
                                        Operating Currency & Country
                                    </label>
                                    <span className="text-[11px] text-amber-400 font-bold">
                                        Selected: {data.currency} ({data.currency_symbol})
                                    </span>
                                </div>
                                <div className="relative">
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <Search className="w-3.5 h-3.5 absolute left-3.5 top-3 text-gray-400" />
                                            <input
                                                type="text"
                                                value={currencySearch}
                                                onFocus={() => setShowCurrencyDropdown(true)}
                                                onChange={(e) => {
                                                    setCurrencySearch(e.target.value);
                                                    setShowCurrencyDropdown(true);
                                                }}
                                                placeholder="Search by country, currency (e.g. Ethiopia, EUR, Naira, Rupee, Dollar)..."
                                                className="w-full bg-[#121A2D] border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                            />
                                        </div>
                                        <div className="bg-[#121A2D] border border-white/10 rounded-xl px-4 py-2.5 flex items-center justify-center font-bold text-amber-400 text-xs min-w-[70px]">
                                            {data.currency_symbol} {data.currency}
                                        </div>
                                    </div>

                                    {/* Filtered Dropdown */}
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
                                                            setData(prev => ({
                                                                ...prev,
                                                                currency: c.code,
                                                                currency_symbol: c.symbol,
                                                            }));
                                                            setCurrencySearch(`${c.country} - ${c.name} (${c.code})`);
                                                            setShowCurrencyDropdown(false);
                                                        }}
                                                        className={`w-full text-left p-2 rounded-lg flex items-center justify-between text-xs transition-colors ${
                                                            data.currency === c.code 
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

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">Dispatch Phone</label>
                                    <input 
                                        type="text"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        placeholder="+1 (555) 019-2834"
                                        className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">Headquarters Address</label>
                                    <input 
                                        type="text"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        placeholder="100 Commercial Blvd, Suite 400"
                                        className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-5 rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                                >
                                    <span>Next: Select Trade Sectors</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 2: Optional 200+ Trade Sectors & Categories */}
                    {step === 2 && (
                        <div className="space-y-5 animate-fade-in">
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20 mb-1">
                                        <Sparkles className="w-3 h-3" />
                                        <span>Optional Customization</span>
                                    </div>
                                    <h2 className="text-lg font-bold text-white">Select Trade Business Sectors</h2>
                                    <p className="text-xs text-gray-400">Choose all specialties your company performs from 200+ sectors or add your own</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                                    {data.service_categories.length} Selected
                                </span>
                            </div>

                            {/* Custom Tag Input */}
                            <form onSubmit={addCustomCategory} className="flex gap-2">
                                <input 
                                    type="text"
                                    value={customSectorInput}
                                    onChange={(e) => setCustomSectorInput(e.target.value)}
                                    placeholder="Add custom trade sector (e.g., Industrial Chiller Retrofits)..."
                                    className="flex-1 bg-[#121A2D] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                />
                                <button
                                    type="submit"
                                    className="flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-2 rounded-xl border border-white/15 transition-all"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Add</span>
                                </button>
                            </form>

                            {/* Active Selected Tags Badge Tray */}
                            {data.service_categories.length > 0 && (
                                <div>
                                    <label className="block text-[11px] font-semibold text-gray-400 mb-1.5">Selected Active Sectors:</label>
                                    <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 bg-black/30 rounded-xl border border-white/5">
                                        {data.service_categories.map((cat, idx) => (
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
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Search 200+ Master Directory */}
                            <div>
                                <div className="relative mb-3">
                                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                    <input 
                                        type="text"
                                        value={searchSector}
                                        onChange={(e) => setSearchSector(e.target.value)}
                                        placeholder="Search across 200+ trade sectors..."
                                        className="w-full bg-[#121A2D] border border-white/10 rounded-xl pl-8 pr-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                    />
                                </div>

                                {/* Catalog Accordion List */}
                                <div className="max-h-60 overflow-y-auto space-y-3 p-2 bg-black/40 rounded-xl border border-white/10 pr-2">
                                    {Object.entries(tradeCatalog).map(([group, sectors]) => {
                                        const filteredSectors = sectors.filter(s => 
                                            s.toLowerCase().includes(searchSector.toLowerCase()) ||
                                            group.toLowerCase().includes(searchSector.toLowerCase())
                                        );

                                        if (filteredSectors.length === 0) return null;

                                        return (
                                            <div key={group} className="space-y-1.5">
                                                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 pt-1">
                                                    <Layers className="w-3 h-3 text-amber-400" />
                                                    <span>{group}</span>
                                                </div>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {filteredSectors.map((sector) => {
                                                        const isSelected = data.service_categories.includes(sector);
                                                        return (
                                                            <button
                                                                key={sector}
                                                                type="button"
                                                                onClick={() => toggleCategory(sector)}
                                                                className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-all ${
                                                                    isSelected
                                                                        ? 'bg-amber-500 text-black border-amber-400 font-bold shadow-sm'
                                                                        : 'bg-[#121A2D] text-gray-300 border-white/10 hover:border-white/25 hover:text-white'
                                                                }`}
                                                            >
                                                                {isSelected ? '✓ ' : '+ '}{sector}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    <span>Back</span>
                                </button>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        className="text-xs font-semibold text-gray-400 hover:text-white px-3 py-2"
                                    >
                                        Skip for Now
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-5 rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                                    >
                                        <span>Continue to Workforce</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* STEP 3: Workforce & Wage Rates */}
                    {step === 3 && (
                        <div className="space-y-5 animate-fade-in">
                            <div>
                                <h2 className="text-lg font-bold text-white mb-1">Workforce & Rate Protection</h2>
                                <p className="text-xs text-gray-400">Set default hourly compensation rates and add your first field technician</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                                        Default On-Site Labor Rate ({data.currency_symbol}/hr)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-bold">{data.currency_symbol}</span>
                                        <input 
                                            type="number"
                                            step="0.50"
                                            value={data.default_hourly_rate}
                                            onChange={(e) => setData('default_hourly_rate', e.target.value)}
                                            className="w-full bg-[#121A2D] border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                                        Default Travel Rate ({data.currency_symbol}/hr)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs font-bold">{data.currency_symbol}</span>
                                        <input 
                                            type="number"
                                            step="0.50"
                                            value={data.default_travel_rate}
                                            onChange={(e) => setData('default_travel_rate', e.target.value)}
                                            className="w-full bg-[#121A2D] border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500/50"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-2">
                                <label className="block text-xs font-bold text-amber-400 mb-2">
                                    Provision First Field Technician (Optional)
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                                    <input 
                                        type="text"
                                        value={data.first_technician_name}
                                        onChange={(e) => setData('first_technician_name', e.target.value)}
                                        placeholder="Technician Full Name (e.g., Marcus Vance)"
                                        className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                    />
                                    <input 
                                        type="email"
                                        value={data.first_technician_email}
                                        onChange={(e) => setData('first_technician_email', e.target.value)}
                                        placeholder="technician@company.com"
                                        className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                    />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <input 
                                        type="text"
                                        value={data.first_technician_phone}
                                        onChange={(e) => setData('first_technician_phone', e.target.value)}
                                        placeholder="Phone (+1-555-0199)"
                                        className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                    />
                                    <input 
                                        type="password"
                                        value={data.first_technician_password}
                                        onChange={(e) => setData('first_technician_password', e.target.value)}
                                        placeholder="Password (default: password123)"
                                        className="w-full bg-[#121A2D] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    <span>Back</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setStep(4)}
                                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs py-2.5 px-5 rounded-xl shadow-lg shadow-amber-500/20 transition-all"
                                >
                                    <span>Next: Review & Launch</span>
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 4: Review & Complete */}
                    {step === 4 && (
                        <div className="space-y-5 animate-fade-in">
                            <div>
                                <h2 className="text-lg font-bold text-white mb-1">Review & Complete Setup</h2>
                                <p className="text-xs text-gray-400">Confirm your organization parameters before launching the operations dashboard</p>
                            </div>

                            <div className="bg-[#121A2D] border border-white/10 rounded-xl p-4 space-y-3 text-xs">
                                <div className="flex justify-between pb-2 border-b border-white/5">
                                    <span className="text-gray-400">Company Name:</span>
                                    <span className="font-bold text-white">{data.company_name}</span>
                                </div>
                                <div className="flex justify-between pb-2 border-b border-white/5">
                                    <span className="text-gray-400">Operating Currency:</span>
                                    <span className="font-bold text-amber-400">{data.currency} ({data.currency_symbol})</span>
                                </div>
                                <div className="flex justify-between pb-2 border-b border-white/5">
                                    <span className="text-gray-400">Primary Discipline:</span>
                                    <span className="font-bold text-white">{data.industry}</span>
                                </div>
                                <div className="flex justify-between pb-2 border-b border-white/5">
                                    <span className="text-gray-400">Active Trade Sectors:</span>
                                    <span className="font-bold text-cyan-400">{data.service_categories.length} sectors configured</span>
                                </div>
                                <div className="flex justify-between pb-2 border-b border-white/5">
                                    <span className="text-gray-400">Standard Labor Rate:</span>
                                    <span className="font-bold text-emerald-400">{data.currency_symbol}{data.default_hourly_rate}/hr</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400">Standard Travel Rate:</span>
                                    <span className="font-bold text-emerald-400">{data.currency_symbol}{data.default_travel_rate}/hr</span>
                                </div>
                            </div>

                            <form onSubmit={submitComplete}>
                                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                    <button
                                        type="button"
                                        onClick={() => setStep(3)}
                                        className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        <span>Back</span>
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="flex items-center gap-2 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-black font-extrabold text-xs py-3 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
                                    >
                                        <Check className="w-4 h-4" />
                                        <span>{processing ? 'Launching Workspace...' : 'Complete Setup & Open Dashboard'}</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
