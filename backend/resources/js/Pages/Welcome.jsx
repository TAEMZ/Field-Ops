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
        <div className="min-h-screen bg-[#0B0D11] text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-slate-200 selection:text-[#0B0D11] relative">
            <Head title="TradeGrid | The Operating System for Trade Contractors & Fleet Operations" />

            {/* 1. Header & Navigation Bar */}
            <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B0D11]/85 border-b border-white/[0.08] px-6 lg:px-16 h-16 flex items-center justify-between">
                <TradeGridLogo size="md" />

                <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-400">
                    <a href="#product" className="hover:text-slate-100 transition-colors">Product</a>
                    <a href="#features" className="hover:text-slate-100 transition-colors">Features</a>
                    <a href="#mobile-app" className="hover:text-slate-100 transition-colors">Mobile App</a>
                    <a href="#pricing" className="hover:text-slate-100 transition-colors">Pricing</a>
                    <div className="flex items-center gap-1 hover:text-slate-100 transition-colors cursor-pointer">
                        <span>Resources</span>
                        <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                    </div>
                </nav>

                <div className="flex items-center gap-2.5">
                    <a
                        href="/downloads/tradegrid-fieldops.apk"
                        download="tradegrid-fieldops.apk"
                        className="hidden sm:inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-200 bg-[#141821] hover:bg-[#1A1F2B] border border-white/[0.10] px-3 py-1.5 rounded-lg transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                        title="Download Android APK for Field Operators"
                    >
                        <Smartphone className="w-3.5 h-3.5 text-slate-400" />
                        <span>Download APK</span>
                    </a>

                    <Link 
                        href="/login" 
                        className="text-[13px] font-medium text-slate-300 hover:text-white transition-colors px-2.5 py-1.5"
                    >
                        Log in
                    </Link>
                    <Link 
                        href="/login?tab=register" 
                        className="text-[12px] font-semibold text-[#0B0D11] bg-[#F5F7FA] hover:bg-white border border-white/20 px-3.5 py-1.5 rounded-lg transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_1px_2px_rgba(0,0,0,0.4)]"
                    >
                        Get Started
                    </Link>
                </div>
            </header>

            {/* 2. Hero Section (Split Layout with Kinetic Scroll + Blended Fleet Route Map) */}
            <section className="relative pt-14 pb-16 lg:pt-20 lg:pb-20 px-6 lg:px-16 max-w-7xl mx-auto z-10 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
                    
                    {/* Hero Left Content */}
                    <div className="lg:col-span-5 space-y-6 text-left relative z-10">
                        {/* Skiper 31 Kinetic Character Scroll Headline */}
                        <HeroKineticScroll />

                        {/* Sturdy Desktop CTAs */}
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Link 
                                href="/login?tab=register"
                                className="inline-flex items-center gap-2 bg-[#F5F7FA] hover:bg-white text-[#0B0D11] font-semibold text-[13px] px-5 py-2.5 rounded-lg border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_8px_rgba(0,0,0,0.35)] transition-colors cursor-pointer"
                            >
                                <span>Start 14-Day Free Trial</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            <a 
                                href="#features"
                                className="inline-flex items-center bg-[#141821] hover:bg-[#1B202C] text-slate-200 font-medium text-[13px] px-5 py-2.5 rounded-lg border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors"
                            >
                                Book a Demo
                            </a>
                        </div>

                        {/* Clean Trust Notes */}
                        <div className="flex flex-wrap items-center gap-5 pt-2 text-[12px] text-slate-400">
                            <div className="flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-slate-300" />
                                <span>No credit card required</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-slate-300" />
                                <span>Cancel anytime</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Check className="w-3.5 h-3.5 text-slate-300" />
                                <span>Setup in 5 min</span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Right Visual: Edge-Blended Live Fleet Route Map */}
                    <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
                        <div className="relative w-full lg:w-[110%] lg:-mr-10 aspect-[16/10] select-none pointer-events-none">
                            {/* Subtle ambient depth behind map center */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(148,163,184,0.07),transparent_62%)] blur-2xl" />

                            <img
                                src="/images/hero-fleet-map.jpg"
                                alt="Field Team active dispatch route map showing Task Assigned and On Site statuses"
                                className="relative w-full h-full object-cover object-center rounded-xl lg:rounded-none"
                                style={{
                                    WebkitMaskImage:
                                        'radial-gradient(ellipse 88% 84% at 52% 52%, #000 56%, transparent 100%)',
                                    maskImage:
                                        'radial-gradient(ellipse 88% 84% at 52% 52%, #000 56%, transparent 100%)',
                                }}
                            />

                            {/* Seamless directional fades into #0B0D11 */}
                            <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#0B0D11] to-transparent" />
                            <div className="absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#0B0D11] to-transparent" />
                            <div className="absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-[#0B0D11] to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-[#0B0D11] to-transparent" />
                        </div>
                    </div>

                </div>
            </section>

            {/* 3. Segmented Desktop Metric Proof Bar */}
            <section className="px-6 lg:px-16 max-w-7xl mx-auto relative z-10 pb-6">
                <div className="rounded-xl border border-white/[0.09] bg-[#101319] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_40px_-20px_rgba(0,0,0,0.8)] overflow-hidden">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/[0.07]">
                        <div className="px-6 py-5 lg:py-6 sm:border-r lg:border-r-0 sm:border-b lg:border-b-0 border-white/[0.07]">
                            <span className="text-[10px] font-mono font-medium uppercase tracking-[0.14em] text-slate-500 block">
                                Fleet Uptime
                            </span>
                            <span className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[#F5F7FA] tabular-nums block">
                                99.9%
                            </span>
                            <span className="mt-1 text-[12px] text-slate-400 block">
                                Continuous dispatch availability
                            </span>
                        </div>

                        <div className="px-6 py-5 lg:py-6 sm:border-b lg:border-b-0 border-white/[0.07]">
                            <span className="text-[10px] font-mono font-medium uppercase tracking-[0.14em] text-slate-500 block">
                                Compliance Ready
                            </span>
                            <span className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[#F5F7FA] tabular-nums block">
                                100%
                            </span>
                            <span className="mt-1 text-[12px] text-slate-400 block">
                                Role-isolated audit records
                            </span>
                        </div>

                        <div className="px-6 py-5 lg:py-6 sm:border-r lg:border-r-0 border-white/[0.07]">
                            <span className="text-[10px] font-mono font-medium uppercase tracking-[0.14em] text-slate-500 block">
                                Job Completion
                            </span>
                            <span className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[#F5F7FA] tabular-nums block">
                                2.4x
                            </span>
                            <span className="mt-1 text-[12px] text-slate-400 block">
                                Faster field-to-invoice turnaround
                            </span>
                        </div>

                        <div className="px-6 py-5 lg:py-6">
                            <span className="text-[10px] font-mono font-medium uppercase tracking-[0.14em] text-slate-500 block">
                                Manual Data Entry
                            </span>
                            <span className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-[#F5F7FA] tabular-nums block">
                                0 mins
                            </span>
                            <span className="mt-1 text-[12px] text-slate-400 block">
                                Automated timesheet and parts sync
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Tailored For Your Team (Hover-Expand Desktop Pane Showcase) */}
            <section id="product" className="py-20 px-6 lg:px-16 max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 max-w-6xl mx-auto">
                    <div className="max-w-xl">
                        <span className="text-[10px] font-mono font-medium uppercase tracking-[0.16em] text-slate-400 block mb-2.5">
                            TAILORED FOR YOUR TEAM
                        </span>
                        <h2 className="text-3xl sm:text-[2.35rem] font-semibold text-[#F5F7FA] tracking-[-0.035em] leading-[1.12] text-balance">
                            Built for modern <span className="bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">field service teams</span>
                        </h2>
                    </div>
                    <p className="text-[13px] text-slate-400 max-w-sm leading-relaxed md:text-right">
                        Hover or select any workspace module to inspect how dispatch, fleet routing, invoicing, and payroll fit together.
                    </p>
                </div>

                <HoverExpandShowcase />
            </section>

            {/* 5. Powerful Capabilities (3D Coverflow Carousel) */}
            <section id="features" className="py-20 px-6 lg:px-16 max-w-7xl mx-auto border-t border-white/[0.08] relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-10">
                    <span className="text-[10px] font-mono font-medium uppercase tracking-[0.16em] text-slate-400 block mb-2.5">
                        POWERFUL CAPABILITIES
                    </span>
                    <h2 className="text-3xl sm:text-[2.35rem] font-semibold text-[#F5F7FA] tracking-[-0.035em] leading-[1.12] text-balance">
                        Engineered for dispatchers, admins &amp; <span className="whitespace-nowrap bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">field crews</span>
                    </h2>
                </div>

                <CapabilitiesCarousel />
            </section>

            {/* 6. Separate Protected Workspaces Banner */}
            <section className="py-12 px-6 lg:px-16 max-w-7xl mx-auto relative z-10">
                <div className="relative rounded-xl bg-[#101319] border border-white/[0.10] p-8 sm:p-10 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_20px_48px_-20px_rgba(0,0,0,0.85)]">
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                    <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                        <div className="max-w-xl space-y-2">
                            <span className="text-[10px] font-mono font-medium uppercase tracking-[0.16em] text-slate-400 block">
                                WORK BETTER, TOGETHER
                            </span>
                            <h3 className="text-2xl sm:text-[1.85rem] font-semibold text-[#F5F7FA] tracking-[-0.03em] leading-tight text-balance">
                                Separate, protected workspaces for every team member
                            </h3>
                            <p className="text-[13px] text-slate-400 leading-relaxed">
                                Keep your data secure and your team focused. TradeGrid gives every role the right access, tools, and visibility they need.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
                            <Link
                                href="/login?tab=register"
                                className="bg-[#F5F7FA] hover:bg-white text-[#0B0D11] font-semibold text-[13px] px-5 py-2.5 rounded-lg border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_2px_8px_rgba(0,0,0,0.35)] text-center transition-colors cursor-pointer"
                            >
                                Start 14-Day Free Trial
                            </Link>
                            <a
                                href="#pricing"
                                className="bg-[#141821] hover:bg-[#1B202C] text-slate-200 font-medium text-[13px] px-5 py-2.5 rounded-lg border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] text-center transition-colors"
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
                <div
                    className="relative rounded-[16px] border border-white/[0.11] p-8 sm:p-12 lg:p-14 overflow-hidden"
                    style={{
                        background:
                            'linear-gradient(158deg, #171C26 0%, #10141C 52%, #0B0E14 100%)',
                        boxShadow:
                            'inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.65), 0 5px 0 rgba(7, 9, 13, 0.96), 0 28px 60px -16px rgba(0, 0, 0, 0.88)',
                    }}
                >
                    {/* Coarse bead-blasted 3D micro-grain overlay */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-[0.075] mix-blend-overlay"
                        style={{
                            backgroundImage:
                                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
                            backgroundSize: '130px 130px',
                        }}
                    />

                    {/* Subtle hero-matched teal top rim glow */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/45 to-transparent" />
                    <div className="pointer-events-none absolute -top-24 right-8 w-80 h-80 bg-[radial-gradient(circle,rgba(45,212,191,0.11),transparent_68%)]" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
                        {/* Left Column: Details & Download Actions */}
                        <div className="lg:col-span-7 space-y-6">
                            <div className="inline-flex items-center gap-2 bg-teal-500/[0.08] border border-teal-400/20 px-3 py-1 rounded-md shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                                <Smartphone className="w-3.5 h-3.5 text-teal-300" strokeWidth={1.75} />
                                <span className="text-[10px] font-mono font-medium tracking-[0.14em] text-teal-200 uppercase">
                                    FIELD TECHNICIAN SUITE / V1.0.0
                                </span>
                            </div>

                            <h2 className="text-3xl sm:text-[2.35rem] font-semibold text-[#F5F7FA] tracking-[-0.035em] leading-[1.12] text-balance">
                                Empower your <span className="bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">field operators</span> on every job.
                            </h2>

                            <p className="text-[14px] text-slate-300/85 leading-relaxed max-w-xl">
                                Equip your mobile crew with instant work order dispatch, van inventory scanning, live timesheet stopwatches, and digital customer invoicing directly from the field.
                            </p>

                            {/* Recessed Hardware Feature Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                <div
                                    className="flex items-start gap-3 bg-[#0A0D12]/90 border border-white/[0.08] p-3.5 rounded-lg"
                                    style={{
                                        boxShadow:
                                            'inset 0 2px 5px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.04)',
                                    }}
                                >
                                    <Navigation className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" strokeWidth={1.75} />
                                    <div>
                                        <h4 className="text-[13px] font-medium text-slate-100">Live GPS Dispatch</h4>
                                        <p className="text-[11px] text-slate-400 mt-0.5">Turn-by-turn routing and ETA updates.</p>
                                    </div>
                                </div>
                                <div
                                    className="flex items-start gap-3 bg-[#0A0D12]/90 border border-white/[0.08] p-3.5 rounded-lg"
                                    style={{
                                        boxShadow:
                                            'inset 0 2px 5px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.04)',
                                    }}
                                >
                                    <Clock className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" strokeWidth={1.75} />
                                    <div>
                                        <h4 className="text-[13px] font-medium text-slate-100">Wage-Protected Timer</h4>
                                        <p className="text-[11px] text-slate-400 mt-0.5">Accurate labor and travel tracking.</p>
                                    </div>
                                </div>
                                <div
                                    className="flex items-start gap-3 bg-[#0A0D12]/90 border border-white/[0.08] p-3.5 rounded-lg"
                                    style={{
                                        boxShadow:
                                            'inset 0 2px 5px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.04)',
                                    }}
                                >
                                    <Package className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" strokeWidth={1.75} />
                                    <div>
                                        <h4 className="text-[13px] font-medium text-slate-100">Van Inventory Scanner</h4>
                                        <p className="text-[11px] text-slate-400 mt-0.5">Track parts used on every invoice.</p>
                                    </div>
                                </div>
                                <div
                                    className="flex items-start gap-3 bg-[#0A0D12]/90 border border-white/[0.08] p-3.5 rounded-lg"
                                    style={{
                                        boxShadow:
                                            'inset 0 2px 5px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.04)',
                                    }}
                                >
                                    <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" strokeWidth={1.75} />
                                    <div>
                                        <h4 className="text-[13px] font-medium text-slate-100">Role Data Isolation</h4>
                                        <p className="text-[11px] text-slate-400 mt-0.5">Encrypted technician session access.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Download Action Bar */}
                            <div className="pt-3 flex flex-wrap items-center gap-3.5">
                                <a
                                    href="/downloads/tradegrid-fieldops.apk"
                                    download="tradegrid-fieldops.apk"
                                    className="inline-flex items-center gap-2.5 bg-[#F5F7FA] hover:bg-white text-[#0B0D11] font-semibold text-[13px] px-5 py-2.5 rounded-lg border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_3px_0_rgba(148,163,184,0.35),0_10px_22px_-8px_rgba(0,0,0,0.7)] transition-colors"
                                >
                                    <Smartphone className="w-4 h-4 text-[#0B0D11]" strokeWidth={1.9} />
                                    <span>Download for Android (.APK)</span>
                                </a>

                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 bg-[#141821] hover:bg-[#1B202C] text-slate-200 font-medium text-[13px] px-4 py-2.5 rounded-lg border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_0_rgba(0,0,0,0.6)] transition-colors"
                                >
                                    <span>Open Web Portal</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </Link>

                                <span className="text-[11px] text-slate-400 font-mono tabular-nums">
                                    Size: ~2.4 MB / Android 8.0+
                                </span>
                            </div>
                        </div>

                        {/* Right Column: Machined 3D Titanium Phone Mockup */}
                        <div className="lg:col-span-5 flex justify-center">
                            <div
                                className="w-full max-w-[292px] rounded-[36px] p-[6px] relative"
                                style={{
                                    background:
                                        'linear-gradient(155deg, #334155 0%, #1E2430 42%, #0F131A 100%)',
                                    boxShadow:
                                        'inset 0 1px 1px rgba(255,255,255,0.28), 0 8px 0 rgba(7,9,13,0.95), 0 32px 64px -12px rgba(0,0,0,0.9)',
                                }}
                            >
                                <div className="w-full bg-[#090C11] rounded-[30px] border border-black/80 p-4 relative overflow-hidden shadow-[inset_0_2px_10px_rgba(0,0,0,0.85)]">
                                    {/* Top Speaker / Camera Pill */}
                                    <div className="w-20 h-4 bg-[#141821] rounded-full mx-auto mb-5 flex items-center justify-center border border-white/[0.06]">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-500/60" />
                                    </div>

                                    {/* App UI Screen Simulation */}
                                    <div className="space-y-3 text-xs">
                                        <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
                                            <div className="flex items-center gap-2">
                                                <Smartphone className="w-3.5 h-3.5 text-teal-300" strokeWidth={1.75} />
                                                <span className="font-semibold text-slate-100 text-[12px] tracking-[-0.01em]">
                                                    TradeGrid Ops
                                                </span>
                                            </div>
                                            <span className="text-[9px] font-mono font-medium tracking-wider bg-slate-800 text-slate-200 border border-white/[0.12] px-2 py-0.5 rounded">
                                                ON JOB
                                            </span>
                                        </div>

                                        {/* Active Job Card */}
                                        <div
                                            className="bg-[#0F131B] border border-white/[0.09] p-3.5 rounded-xl space-y-1.5"
                                            style={{
                                                boxShadow:
                                                    'inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 10px -4px rgba(0,0,0,0.7)',
                                            }}
                                        >
                                            <span className="text-[10px] font-mono text-teal-300 font-medium block">
                                                JOB-8921
                                            </span>
                                            <p className="text-[12px] font-semibold text-white">
                                                Chiller Diagnostic &amp; Repair
                                            </p>
                                            <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                                                <MapPin className="w-3 h-3 text-slate-500" />
                                                <span>742 Evergreen Terrace</span>
                                            </div>
                                        </div>

                                        {/* Wage Tracking Row */}
                                        <div
                                            className="bg-[#0F131B] border border-white/[0.09] p-3 rounded-xl flex items-center justify-between"
                                            style={{
                                                boxShadow:
                                                    'inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 10px -4px rgba(0,0,0,0.7)',
                                            }}
                                        >
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-3.5 h-3.5 text-slate-300" strokeWidth={1.75} />
                                                <span className="text-[11px] text-slate-300 font-medium">
                                                    Labor Elapsed
                                                </span>
                                            </div>
                                            <span className="font-mono text-[12px] font-semibold text-slate-100 tabular-nums">
                                                01:24:18
                                            </span>
                                        </div>

                                        {/* Parts Picker Row */}
                                        <div
                                            className="bg-[#0F131B] border border-white/[0.09] p-3 rounded-xl flex items-center justify-between"
                                            style={{
                                                boxShadow:
                                                    'inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 10px -4px rgba(0,0,0,0.7)',
                                            }}
                                        >
                                            <div className="flex items-center gap-2">
                                                <Package className="w-3.5 h-3.5 text-teal-300" strokeWidth={1.75} />
                                                <span className="text-[11px] text-slate-300">
                                                    Van Parts Logged
                                                </span>
                                            </div>
                                            <span className="text-[11px] font-mono font-semibold text-slate-100">
                                                2 Items
                                            </span>
                                        </div>

                                        {/* Bottom Home Indicator Bar */}
                                        <div className="pt-4 pb-1 flex justify-center">
                                            <div className="w-24 h-1 rounded-full bg-white/[0.16]" />
                                        </div>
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
