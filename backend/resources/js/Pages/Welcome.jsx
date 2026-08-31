import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { TradeGridLogo } from '../Components/ui/CompanyLogo';
import CapabilitiesCarousel from '../Components/ui/CapabilitiesCarousel';
import HeroKineticScroll from '../Components/ui/HeroKineticScroll';
import HoverExpandShowcase from '../Components/ui/HoverExpandShowcase';
import { 
    Calendar, 
    Clock, 
    Package, 
    CreditCard, 
    ShieldCheck, 
    ArrowRight, 
    Check, 
    MapPin, 
    Wrench, 
    Car, 
    Users, 
    FileText, 
    Sparkles, 
    Lock, 
    Navigation,
    TrendingUp,
    TrendingDown,
    CheckCircle2,
    Layers,
    ChevronRight,
    ChevronDown,
    Info,
    Smartphone,
    BarChart3,
    CheckSquare,
    Cpu,
    Radio,
    Compass,
    Sliders,
    Search,
    Send
} from 'lucide-react';

export default function Welcome() {
    const [billingCycle, setBillingCycle] = useState('monthly');

    const pricingPlans = [
        {
            name: 'Starter Plan',
            tag: 'STARTER',
            price: billingCycle === 'monthly' ? 29 : 24,
            period: '/ vehicle / month',
            description: 'Essential tools to get your fleet organized and on the road.',
            badge: null,
            features: [
                'Up to 3 Fleet Administrators',
                'Unlimited Jobs & Checklists',
                'Live GPS Dispatch Board',
                'Technician Mobile Portal',
                'Standard Email Support',
            ],
            ctaText: 'Start Free Trial',
            ctaSub: '14-day free trial, no credit card',
            ctaLink: '/login?tab=register',
            popular: false,
        },
        {
            name: 'Growth Plan',
            tag: 'MOST POPULAR',
            price: billingCycle === 'monthly' ? 49 : 41,
            period: '/ vehicle / month',
            description: 'Designed for scaling operations that need automation and compliance.',
            badge: 'RECOMMENDED',
            features: [
                'Unlimited Team Members & Dispatchers',
                'Automated Workflows & Triggers',
                'Van Inventory & Stock Tracking',
                'Protected Payroll & Timesheet Exports',
                'Chapa Payment Gateway & Invoicing',
                'Priority Phone & Email Support',
            ],
            ctaText: 'Start Free Trial',
            ctaSub: '14-day free trial, no credit card',
            ctaLink: '/login?tab=register',
            popular: true,
        },
        {
            name: 'Enterprise Plan',
            tag: 'CUSTOM',
            price: billingCycle === 'monthly' ? 89 : 75,
            period: '/ vehicle / month',
            description: 'Custom configurations, SLA guarantees, and multi-tenant controls.',
            badge: null,
            features: [
                'Everything in Growth Plan',
                'Custom ERP / Accounting Integrations',
                'Dedicated Account Manager',
                '99.9% SLA & Uptime Guarantee',
                'Custom Compliance Checklists',
            ],
            ctaText: 'Contact Sales',
            ctaSub: 'Tailored enterprise deployment',
            ctaLink: '/login?tab=register',
            popular: false,
        },
    ];

    return (
        <div className="min-h-screen bg-[#070A12] text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-[#22D3EE] selection:text-black relative">
            <Head title="TradeGrid - The Operating System for Trade Contractors & Fleet Operations" />

            {/* 1. Header & Navigation Bar */}
            <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#070A12]/90 border-b border-white/10 px-6 lg:px-16 py-4 flex items-center justify-between">
                <TradeGridLogo size="md" />

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                    <a href="#product" className="hover:text-white transition-colors">Product</a>
                    <a href="#features" className="hover:text-white transition-colors">Features</a>
                    <a href="#mobile-app" className="hover:text-[#22D3EE] transition-colors flex items-center gap-1">
                        <span>Mobile App</span>
                    </a>
                    <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                    <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                        <span>Resources</span>
                        <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                    </div>
                </nav>

                <div className="flex items-center gap-3">
                    <a
                        href="/downloads/tradegrid-fieldops.apk"
                        download="tradegrid-fieldops.apk"
                        className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#22D3EE] bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 px-3.5 py-2 rounded-xl transition-all shadow-sm"
                        title="Download Android APK for Field Operators"
                    >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span>Download APK</span>
                    </a>

                    <Link 
                        href="/login" 
                        className="text-sm font-semibold text-gray-300 hover:text-white transition-colors px-2"
                    >
                        Log in
                    </Link>
                    <Link 
                        href="/login?tab=register" 
                        className="text-xs font-bold text-white bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-2 rounded-xl transition-all shadow-sm"
                    >
                        Get Started
                    </Link>
                </div>
            </header>

            {/* 2. Hero Section (Split Layout with Kinetic Scroll + Slanted 3D Tablet) */}
            <section className="relative pt-16 pb-24 px-6 lg:px-16 max-w-7xl mx-auto z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    
                    {/* Hero Left Content */}
                    <div className="lg:col-span-6 space-y-6 text-left">
                        {/* Skiper 31 Kinetic Character Scroll Headline */}
                        <HeroKineticScroll />

                        {/* CTAs with Lime-to-Cyan Gradient */}
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link 
                                href="/login?tab=register"
                                className="flex items-center gap-2 bg-gradient-to-r from-[#BEF264] to-[#22D3EE] hover:from-[#d4fc79] hover:to-[#67e8f9] text-black font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 transition-all cursor-pointer"
                            >
                                <span>Start 14-Day Free Trial</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <a 
                                href="#features"
                                className="bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-white/10 transition-all"
                            >
                                Book a Demo
                            </a>
                        </div>

                        {/* Clean Trust Badges */}
                        <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-gray-400">
                            <div className="flex items-center gap-1.5">
                                <Check className="w-4 h-4 text-[#BEF264]" />
                                <span>No credit card required</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Check className="w-4 h-4 text-[#BEF264]" />
                                <span>Cancel anytime</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Check className="w-4 h-4 text-[#BEF264]" />
                                <span>Setup in 5 min</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Right Visual: Authentic Isometric Slanted 3D Tablet Mockup with Lime-Cyan Accents */}
                    <div className="lg:col-span-6 relative perspective-[1400px]">
                        <div className="relative rounded-2xl bg-[#0D1322] border border-cyan-500/20 p-5 shadow-[0_30px_70px_rgba(0,0,0,0.8)] [transform:perspective(1400px)_rotateY(-18deg)_rotateX(12deg)_rotateZ(2deg)] hover:[transform:perspective(1400px)_rotateY(-8deg)_rotateX(6deg)_rotateZ(1deg)] transition-transform duration-500">
                            
                            {/* Tablet Header Bar */}
                            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                                <div className="flex items-center gap-2 text-xs font-semibold text-gray-300">
                                    <Compass className="w-4 h-4 text-[#22D3EE]" />
                                    <span>Overview</span>
                                </div>
                                <span className="text-[10px] font-mono text-[#22D3EE] bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20 font-bold">
                                    LIVE DISPATCH
                                </span>
                            </div>

                            {/* Simulated Live Fleet Map Card */}
                            <div className="relative bg-[#11182B] rounded-xl border border-white/10 p-4 mb-4 overflow-hidden h-48 flex flex-col justify-between">
                                {/* Map Grid Graphic */}
                                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#22D3EE_1px,transparent_1px)] [background-size:16px_16px]" />
                                
                                {/* Map Vector Path Line in Cyan */}
                                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50">
                                    <path d="M 40 140 Q 120 60 220 100 T 360 40" fill="none" stroke="#22D3EE" strokeWidth="2.5" strokeDasharray="4 4" />
                                </svg>

                                <div className="relative z-10 flex justify-between items-start">
                                    <div>
                                        <span className="text-xs font-bold text-white block">Live Fleet</span>
                                        <span className="text-[10px] text-gray-400">21 vehicles on the road</span>
                                    </div>
                                    <div className="flex gap-2 text-[10px] text-gray-300 bg-black/60 px-2.5 py-1 rounded-lg border border-white/10 font-mono">
                                        <span>Houston</span>
                                        <span>Dallas</span>
                                        <span>Phoenix</span>
                                    </div>
                                </div>

                                {/* Vehicle Pin Markers */}
                                <div className="relative z-10 flex justify-between items-center px-4">
                                    <div className="bg-gradient-to-r from-[#BEF264] to-[#22D3EE] text-black p-1.5 rounded-lg shadow-lg shadow-cyan-500/30 flex items-center gap-1.5 text-[10px] font-bold">
                                        <Car className="w-3.5 h-3.5" />
                                        <span>Unit 18 (ETA 12m)</span>
                                    </div>
                                    <div className="bg-slate-800 text-white p-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 text-[10px] font-bold">
                                        <Wrench className="w-3.5 h-3.5 text-[#BEF264]" />
                                        <span>Tech Lola (On-Site)</span>
                                    </div>
                                </div>
                            </div>

                            {/* 3 Live KPI Cards */}
                            <div className="grid grid-cols-3 gap-3 mb-4">
                                <div className="bg-[#11182B] border border-white/5 p-3 rounded-xl">
                                    <span className="text-[10px] text-gray-400 block mb-1">Jobs Today</span>
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-lg font-bold text-white">19</span>
                                        <span className="text-[10px] text-[#BEF264] font-bold">+12%</span>
                                    </div>
                                </div>

                                <div className="bg-[#11182B] border border-white/5 p-3 rounded-xl">
                                    <span className="text-[10px] text-gray-400 block mb-1">On Time</span>
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-lg font-bold text-white">92%</span>
                                        <span className="text-[10px] text-[#22D3EE] font-bold">+4%</span>
                                    </div>
                                </div>

                                <div className="bg-[#11182B] border border-white/5 p-3 rounded-xl">
                                    <span className="text-[10px] text-gray-400 block mb-1">Active Crews</span>
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-lg font-bold text-white">36</span>
                                        <span className="text-[10px] text-slate-300 font-bold">Full Duty</span>
                                    </div>
                                </div>
                            </div>

                            {/* Activity Feed */}
                            <div className="bg-[#11182B] border border-white/5 rounded-xl p-3 space-y-2 text-xs">
                                <div className="flex items-center justify-between text-gray-300">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-white">Site inspection completed</span>
                                    </div>
                                    <span className="text-[10px] text-gray-500 font-mono">2m ago</span>
                                </div>
                                <div className="flex items-center justify-between text-gray-300">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-white">Maintenance due (Truck 23)</span>
                                    </div>
                                    <span className="text-[10px] text-gray-500 font-mono">1h ago</span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </section>

            {/* 3. Metric Stats Proof Bar */}
            <section className="py-12 border-y border-white/10 bg-[#0A0F1A] relative z-10">
                <div className="max-w-6xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-3xl sm:text-4xl font-extrabold text-white">99.9%</span>
                            <Info className="w-3.5 h-3.5 text-gray-500" />
                        </div>
                        <span className="text-xs text-gray-400">Fleet Uptime</span>
                    </div>

                    <div>
                        <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-3xl sm:text-4xl font-extrabold text-white">100%</span>
                            <Info className="w-3.5 h-3.5 text-gray-500" />
                        </div>
                        <span className="text-xs text-gray-400">Compliance Ready</span>
                    </div>

                    <div>
                        <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-3xl sm:text-4xl font-extrabold text-white">2.4x</span>
                            <Info className="w-3.5 h-3.5 text-gray-500" />
                        </div>
                        <span className="text-xs text-gray-400">Faster Job Completion</span>
                    </div>

                    <div>
                        <div className="flex items-center gap-1.5 mb-1">
                            <span className="text-3xl sm:text-4xl font-extrabold text-white">0 mins</span>
                            <Info className="w-3.5 h-3.5 text-gray-500" />
                        </div>
                        <span className="text-xs text-gray-400">Manual Data Entry</span>
                    </div>
                </div>
            </section>

            {/* 4. Tailored For Your Team (Hover-Expand Accordion Showcase) */}
            <section id="product" className="py-20 px-6 lg:px-16 max-w-7xl mx-auto relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#22D3EE] block mb-2">TAILORED FOR YOUR TEAM</span>
                    <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                        Built specifically for high-velocity field teams
                    </h2>
                </div>

                <HoverExpandShowcase />
            </section>

            {/* 5. Powerful Capabilities (3D Coverflow Carousel) */}
            <section id="features" className="py-20 px-6 lg:px-16 max-w-7xl mx-auto border-t border-white/10 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-10">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#22D3EE] block mb-2">POWERFUL CAPABILITIES</span>
                    <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
                        Engineered for dispatchers, admins & field crews
                    </h2>
                </div>

                <CapabilitiesCarousel />
            </section>

            {/* 6. Separate Protected Workspaces Banner */}
            <section className="py-12 px-6 lg:px-16 max-w-7xl mx-auto relative z-10">
                <div className="relative rounded-3xl bg-[#0D1322] border border-white/10 p-8 sm:p-12 overflow-hidden shadow-2xl">
                    <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                        <div className="max-w-xl space-y-2">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#22D3EE] block">WORK BETTER, TOGETHER</span>
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                                Separate, protected workspaces for every team member
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                                Keep your data secure and your team focused. TradeGrid gives every role the right access, tools, and visibility they need.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
                            <Link
                                href="/login?tab=register"
                                className="bg-gradient-to-r from-[#BEF264] to-[#22D3EE] hover:from-[#d4fc79] hover:to-[#67e8f9] text-black font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 text-center transition-all cursor-pointer"
                            >
                                Start 14-Day Free Trial
                            </Link>
                            <a
                                href="#pricing"
                                className="bg-white/5 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-white/10 text-center transition-all"
                            >
                                Book a Demo
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Simple, Transparent Pricing Section */}
            <section id="pricing" className="py-20 px-6 lg:px-16 max-w-7xl mx-auto relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#22D3EE] block mb-2">PRICING</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
                        Simple, transparent pricing.
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-400 mb-8">
                        Choose the plan that works for your business today.
                    </p>

                    {/* Monthly / Annual Toggle */}
                    <div className="inline-flex items-center bg-[#0D1322] border border-white/10 p-1.5 rounded-full shadow-inner">
                        <button
                            onClick={() => setBillingCycle('monthly')}
                            className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                billingCycle === 'monthly' 
                                    ? 'bg-gradient-to-r from-[#BEF264] to-[#22D3EE] text-black shadow-md' 
                                    : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            Monthly billing
                        </button>
                        <button
                            onClick={() => setBillingCycle('annual')}
                            className={`px-5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                                billingCycle === 'annual' 
                                    ? 'bg-gradient-to-r from-[#BEF264] to-[#22D3EE] text-black shadow-md' 
                                    : 'text-gray-400 hover:text-white'
                            }`}
                        >
                            <span>Annual billing</span>
                            <span className="text-[10px] bg-cyan-400/20 text-[#22D3EE] px-1.5 py-0.2 rounded-full font-bold">Save 15%</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {pricingPlans.map((plan, idx) => (
                        <div 
                            key={idx}
                            className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all ${
                                plan.popular 
                                    ? 'bg-[#0D1322] border-2 border-cyan-400/80 shadow-2xl shadow-cyan-950/40' 
                                    : 'bg-[#0A0F1A] border border-white/10 hover:border-white/20'
                            }`}
                        >
                            {plan.badge && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#BEF264] to-[#22D3EE] text-black text-[9px] font-black tracking-widest uppercase px-3 py-1 rounded-full shadow-md">
                                    {plan.badge}
                                </div>
                            )}

                            <div>
                                <div className="mb-6">
                                    <span className="text-[10px] font-mono font-bold text-gray-400 tracking-wider block mb-1">
                                        {plan.tag}
                                    </span>
                                    <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                                    <p className="text-xs text-gray-400 min-h-[36px]">{plan.description}</p>
                                </div>

                                <div className="flex items-baseline gap-1.5 mb-8">
                                    <span className="text-4xl font-extrabold text-white">${plan.price}</span>
                                    <span className="text-xs text-gray-400">{plan.period}</span>
                                </div>

                                <div className="space-y-3.5 mb-8 text-xs">
                                    {plan.features.map((feat, fIdx) => (
                                        <div key={fIdx} className="flex items-center gap-2.5 text-gray-300">
                                            <div className="w-4 h-4 rounded-full bg-cyan-400/15 text-[#22D3EE] flex items-center justify-center shrink-0">
                                                <Check className="w-2.5 h-2.5" />
                                            </div>
                                            <span>{feat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <Link
                                    href={plan.ctaLink}
                                    className={`w-full block text-center py-3 rounded-xl text-xs font-bold transition-all ${
                                        plan.popular
                                            ? 'bg-gradient-to-r from-[#BEF264] to-[#22D3EE] hover:from-[#d4fc79] hover:to-[#67e8f9] text-black font-extrabold shadow-lg shadow-cyan-500/20'
                                            : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                                    }`}
                                >
                                    {plan.ctaText}
                                </Link>
                                {plan.ctaSub && (
                                    <span className="text-[10px] text-gray-500 block text-center mt-2">
                                        {plan.ctaSub}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 7.5 Mobile App Download Showcase for Field Operators */}
            <section id="mobile-app" className="py-20 px-6 lg:px-16 max-w-7xl mx-auto relative z-10">
                <div className="relative rounded-3xl bg-gradient-to-br from-[#0C121E] via-[#090E18] to-[#060910] border border-cyan-500/30 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl shadow-cyan-950/30">
                    {/* Ambient Glow Elements */}
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
                        {/* Left Column: Details & Download Actions */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/30 px-3.5 py-1.5 rounded-full">
                                <Smartphone className="w-3.5 h-3.5 text-[#22D3EE]" />
                                <span className="text-[10px] font-mono font-bold tracking-widest text-[#22D3EE] uppercase">
                                    FIELD TECHNICIAN SUITE • V1.0.0
                                </span>
                            </div>

                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                                Empower your field operators on every job.
                            </h2>

                            <p className="text-sm text-gray-300 leading-relaxed max-w-xl">
                                Equip your mobile crew with instant work order dispatch, van inventory scanning, live timesheet stopwatches, and digital customer invoicing directly from the field.
                            </p>

                            {/* Feature Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                                <div className="flex items-start gap-3 bg-white/5 border border-white/10 p-3.5 rounded-2xl">
                                    <Navigation className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="text-xs font-bold text-white">Live GPS Dispatch</h4>
                                        <p className="text-[11px] text-gray-400">Turn-by-turn routing and ETA updates.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-white/5 border border-white/10 p-3.5 rounded-2xl">
                                    <Clock className="w-4 h-4 text-[#BEF264] shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="text-xs font-bold text-white">Wage-Protected Timer</h4>
                                        <p className="text-[11px] text-gray-400">Accurate labor and travel tracking.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-white/5 border border-white/10 p-3.5 rounded-2xl">
                                    <Package className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="text-xs font-bold text-white">Van Inventory Scanner</h4>
                                        <p className="text-[11px] text-gray-400">Track parts used on every invoice.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 bg-white/5 border border-white/10 p-3.5 rounded-2xl">
                                    <ShieldCheck className="w-4 h-4 text-[#BEF264] shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="text-xs font-bold text-white">Role Data Isolation</h4>
                                        <p className="text-[11px] text-gray-400">Encrypted technician session access.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Download Action Bar */}
                            <div className="pt-4 flex flex-wrap items-center gap-4">
                                <a
                                    href="/downloads/tradegrid-fieldops.apk"
                                    download="tradegrid-fieldops.apk"
                                    className="inline-flex items-center gap-3 bg-gradient-to-r from-[#BEF264] to-[#22D3EE] hover:from-[#d4fc79] hover:to-[#67e8f9] text-black font-extrabold text-sm px-6 py-3.5 rounded-2xl shadow-xl shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
                                >
                                    <Smartphone className="w-4 h-4 text-black" />
                                    <span>Download for Android (.APK)</span>
                                </a>

                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-bold text-xs px-5 py-3.5 rounded-2xl border border-white/10 transition-all"
                                >
                                    <span>Open Web Portal</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>

                                <span className="text-[11px] text-gray-400 font-mono">
                                    Size: ~2.4 MB • Android 8.0+
                                </span>
                            </div>
                        </div>

                        {/* Right Column: Phone Mockup Visual */}
                        <div className="lg:col-span-5 flex justify-center">
                            <div className="w-full max-w-[300px] bg-[#070A11] rounded-[36px] border-4 border-[#1A2333] shadow-2xl p-4 relative overflow-hidden">
                                {/* Top Speaker / Camera Notch */}
                                <div className="w-24 h-4 bg-[#1A2333] rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-cyan-500/40" />
                                </div>

                                {/* App UI Screen Simulation */}
                                <div className="space-y-3 text-xs">
                                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center">
                                                <Smartphone className="w-3 h-3 text-[#22D3EE]" />
                                            </div>
                                            <span className="font-bold text-white text-[11px]">TradeGrid Ops</span>
                                        </div>
                                        <span className="text-[9px] bg-emerald-500/20 text-[#BEF264] border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                                            ON JOB
                                        </span>
                                    </div>

                                    {/* Active Job Card */}
                                    <div className="bg-[#0C111C] border border-white/10 p-3 rounded-xl space-y-2">
                                        <span className="text-[9px] font-mono text-cyan-400 font-bold block">JOB-8921</span>
                                        <p className="text-[11px] font-bold text-white">Chiller Diagnostic & Repair</p>
                                        <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                                            <MapPin className="w-3 h-3 text-gray-400" />
                                            <span>742 Evergreen Terrace</span>
                                        </div>
                                    </div>

                                    {/* Wage Tracking Pill */}
                                    <div className="bg-gradient-to-r from-cyan-950/40 to-emerald-950/40 border border-emerald-500/30 p-2.5 rounded-xl flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-3.5 h-3.5 text-[#BEF264]" />
                                            <span className="text-[10px] text-gray-300 font-medium">Labor Elapsed</span>
                                        </div>
                                        <span className="font-mono text-xs font-bold text-[#BEF264]">01:24:18</span>
                                    </div>

                                    {/* Parts Picker Pill */}
                                    <div className="bg-[#0C111C] border border-white/10 p-2.5 rounded-xl flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Package className="w-3.5 h-3.5 text-[#22D3EE]" />
                                            <span className="text-[10px] text-gray-300">Van Parts Logged</span>
                                        </div>
                                        <span className="text-[10px] font-bold text-white">2 Items</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Pre-Footer Ready CTA Banner */}
            <section className="py-12 px-6 lg:px-16 max-w-7xl mx-auto border-t border-white/10 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-6">
                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">Ready to take control of your fleet?</h3>
                        <p className="text-xs sm:text-sm text-gray-400">Join thousands of contractors who run smarter with TradeGrid.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <a 
                            href="#pricing"
                            className="bg-white/5 hover:bg-white/10 text-gray-300 font-semibold text-xs px-4 py-2.5 rounded-xl border border-white/10 transition-all"
                        >
                            Book a Demo
                        </a>
                        <Link 
                            href="/login?tab=register"
                            className="bg-gradient-to-r from-[#BEF264] to-[#22D3EE] hover:from-[#d4fc79] hover:to-[#67e8f9] text-black font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-cyan-500/25 transition-all"
                        >
                            Start Free Trial
                        </Link>
                    </div>
                </div>
            </section>

            {/* 9. Four-Column Enterprise Footer */}
            <footer className="bg-[#05080E] border-t border-white/10 px-6 lg:px-16 py-14 relative z-10">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 text-xs">
                    
                    {/* Col 1: Brand Info */}
                    <div className="md:col-span-2 space-y-4">
                        <TradeGridLogo size="md" showTagline={true} />
                        <p className="text-gray-400 max-w-sm leading-relaxed">
                            The operating system for trade contractors and fleet operations.
                        </p>
                    </div>

                    {/* Col 2: Product */}
                    <div className="space-y-3">
                        <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Product</h4>
                        <div className="space-y-2 text-gray-400 flex flex-col">
                            <a href="#features" className="hover:text-white transition-colors">Features</a>
                            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                            <a href="#product" className="hover:text-white transition-colors">Integrations</a>
                        </div>
                    </div>

                    {/* Col 3: Company */}
                    <div className="space-y-3">
                        <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Company</h4>
                        <div className="space-y-2 text-gray-400 flex flex-col">
                            <a href="#" className="hover:text-white transition-colors">About Us</a>
                            <a href="#" className="hover:text-white transition-colors">Careers</a>
                            <a href="#" className="hover:text-white transition-colors">Contact</a>
                        </div>
                    </div>

                    {/* Col 4: Resources & Stay Up to Date */}
                    <div className="space-y-3">
                        <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Stay up to date</h4>
                        <p className="text-gray-400 text-[11px]">Get product updates and industry insights straight to your inbox.</p>
                        
                        <div className="flex items-center bg-[#0D1322] border border-white/10 rounded-xl overflow-hidden p-1">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="bg-transparent text-xs text-white px-2.5 py-1 w-full focus:outline-none placeholder-gray-500"
                            />
                            <button className="bg-white/10 hover:bg-white/20 p-1.5 rounded-lg text-gray-300 transition-colors">
                                <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                </div>

                {/* Bottom Legal Bar */}
                <div className="max-w-7xl mx-auto pt-10 mt-10 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                    <span>&copy; {new Date().getFullYear()} TradeGrid. All rights reserved.</span>
                    
                    <div className="flex items-center gap-6">
                        <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-gray-400 transition-colors">Security</a>
                    </div>
                </div>
            </footer>

        </div>
    );
}
