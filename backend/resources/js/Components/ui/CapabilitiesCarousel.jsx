import React from 'react';
import {
    Calendar,
    Sliders,
    Radio,
    Smartphone,
    ShieldCheck,
    BarChart3,
    CheckSquare,
    CreditCard,
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const COARSE_GRAIN_URI =
    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

const CAPABILITIES = [
    {
        index: '01',
        icon: Calendar,
        tag: 'DISPATCH',
        title: 'Visual Dispatch Board',
        description:
            'Drag, drop, and assign work orders in real time across trade crews with immediate calendar conflict detection.',
        metric: '99.9% On-Time Dispatch',
        iconColor: 'text-teal-300',
    },
    {
        index: '02',
        icon: Sliders,
        tag: 'AUTOMATION',
        title: 'Automated Workflows',
        description:
            'Trigger automated status notifications, vehicle assignments, and travel-to-labor stopwatch transitions.',
        metric: '0 mins Manual Entry',
        iconColor: 'text-cyan-300',
    },
    {
        index: '03',
        icon: Radio,
        tag: 'FLEET GPS',
        title: 'Real-Time Fleet Overview',
        description:
            'Track technician vehicles and work orders on interactive maps with turn-by-turn routing.',
        metric: 'Live GPS Pin Isolation',
        iconColor: 'text-emerald-300',
    },
    {
        index: '04',
        icon: Smartphone,
        tag: 'MOBILE PORTAL',
        title: 'Mobile-First Experience',
        description:
            'Purpose-built for field technicians with one-tap map directions, parts catalog, and isolated timesheet earnings.',
        metric: '1-Click Field Actions',
        iconColor: 'text-sky-300',
    },
    {
        index: '05',
        icon: ShieldCheck,
        tag: 'PROTECTION',
        title: 'Compliance & Wage Protection',
        description:
            'Strict role data boundaries. Parts and materials are billed to clients and 100% protected from worker labor payroll.',
        metric: '100% Wage Protection',
        iconColor: 'text-emerald-300',
    },
    {
        index: '06',
        icon: BarChart3,
        tag: 'ANALYTICS',
        title: 'Reports & Revenue Insights',
        description:
            'Financial revenue tracking, technician utilization rates, and job completion turnaround analytics.',
        metric: '2.4x Faster Settlement',
        iconColor: 'text-teal-300',
    },
    {
        index: '07',
        icon: CheckSquare,
        tag: 'VAN STOCK',
        title: 'Custom Van Stock Catalog',
        description:
            'Log valves, fittings, and replacement equipment directly on-site. Auto-deducts inventory and updates invoices.',
        metric: 'Real-Time Inventory Sync',
        iconColor: 'text-cyan-300',
    },
    {
        index: '08',
        icon: CreditCard,
        tag: 'PAYMENTS',
        title: 'Chapa Secured Gateway',
        description:
            'PDF invoices with itemized bills of materials connected directly to Chapa encrypted online checkout.',
        metric: 'Instant Card Settlements',
        iconColor: 'text-sky-300',
    },
];

const swiperStyles = `
.capabilities-swiper {
    width: 100%;
    padding-top: 22px;
    padding-bottom: 54px !important;
    perspective: 1400px;
}

.capabilities-swiper .swiper-slide {
    width: 326px;
    height: auto;
    opacity: 0.62;
    transition: opacity 0.35s ease, transform 0.35s ease;
}

.capabilities-swiper .swiper-slide-active {
    opacity: 1;
}

.capabilities-swiper .swiper-slide-prev,
.capabilities-swiper .swiper-slide-next {
    opacity: 0.85;
}

.capabilities-swiper .swiper-slide-active .capability-card {
    border-color: rgba(45, 212, 191, 0.32);
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.14),
        inset 0 -1px 0 rgba(0, 0, 0, 0.6),
        0 4px 0 rgba(10, 14, 20, 0.95),
        0 26px 52px -12px rgba(0, 0, 0, 0.9),
        0 0 38px -18px rgba(45, 212, 191, 0.42);
}

.capabilities-swiper .swiper-slide-active .capability-sheen {
    opacity: 1;
}

.capabilities-swiper .swiper-slide-active .capability-glow {
    opacity: 0.85;
}

.capabilities-swiper .swiper-pagination-bullet {
    background-color: rgba(148, 163, 184, 0.32) !important;
    opacity: 1;
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    transition: all 0.25s ease;
}

.capabilities-swiper .swiper-pagination-bullet-active {
    background: linear-gradient(90deg, #34D399, #2DD4BF) !important;
    width: 24px;
    border-radius: 9999px;
}

.capabilities-swiper .swiper-slide-shadow-left,
.capabilities-swiper .swiper-slide-shadow-right {
    border-radius: 14px;
}
`;

export default function CapabilitiesCarousel({ className = '' }) {
    return (
        <div className={`relative w-full max-w-6xl mx-auto px-2 ${className}`}>
            <style>{swiperStyles}</style>

            <Swiper
                effect="coverflow"
                grabCursor={true}
                centeredSlides={true}
                slidesPerView="auto"
                loop={true}
                autoplay={{
                    delay: 3200,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                coverflowEffect={{
                    rotate: 28,
                    stretch: -6,
                    depth: 130,
                    modifier: 1,
                    slideShadows: true,
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={{
                    nextEl: '.swiper-nav-next',
                    prevEl: '.swiper-nav-prev',
                }}
                modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
                className="capabilities-swiper"
            >
                {CAPABILITIES.map((cap) => {
                    const Icon = cap.icon;
                    return (
                        <SwiperSlide key={cap.index}>
                            <div
                                className="capability-card h-full rounded-[14px] border border-white/[0.11] hover:border-teal-400/35 p-6 flex flex-col justify-between relative overflow-hidden group transition-all duration-300"
                                style={{
                                    background:
                                        'linear-gradient(165deg, #171C26 0%, #10141C 52%, #0B0E14 100%)',
                                    boxShadow:
                                        'inset 0 1px 0 rgba(255, 255, 255, 0.09), inset 0 -1px 0 rgba(0, 0, 0, 0.55), 0 4px 0 rgba(8, 10, 15, 0.95), 0 22px 44px -14px rgba(0, 0, 0, 0.85)',
                                }}
                            >
                                {/* Coarse bead-blasted 3D micro-grain overlay */}
                                <div
                                    className="pointer-events-none absolute inset-0 opacity-[0.065] mix-blend-overlay"
                                    style={{
                                        backgroundImage: COARSE_GRAIN_URI,
                                        backgroundSize: '140px 140px',
                                    }}
                                />

                                {/* Subtle hero-matched emerald-teal upper depth lighting */}
                                <div className="capability-glow pointer-events-none absolute -top-16 -right-12 w-44 h-44 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.16),transparent_68%)] opacity-45 transition-opacity duration-300" />

                                {/* Top specular edge highlight */}
                                <div className="capability-sheen pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/55 to-transparent opacity-35 transition-opacity duration-300" />

                                {/* Subtle bottom recessed edge lip */}
                                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/[0.04]" />

                                <div className="relative z-10">
                                    {/* Top Row: Tinted Minimal Icon + Index + Refined Micro-Tag */}
                                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08] shadow-[0_1px_0_rgba(0,0,0,0.4)]">
                                        <div className="flex items-center gap-2.5">
                                            <Icon
                                                className={`w-[18px] h-[18px] ${cap.iconColor} drop-shadow-[0_0_8px_rgba(45,212,191,0.22)] transition-transform duration-300 group-hover:scale-105`}
                                                strokeWidth={1.75}
                                            />
                                            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                                                {cap.index}
                                            </span>
                                        </div>
                                        <span className="text-[9px] font-mono font-medium tracking-[0.14em] uppercase px-2 py-0.5 rounded bg-teal-500/[0.08] text-teal-200/90 border border-teal-400/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                                            {cap.tag}
                                        </span>
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#F5F7FA] mb-2">
                                        {cap.title}
                                    </h3>
                                    <p className="text-[13px] text-slate-300/80 leading-relaxed min-h-[64px]">
                                        {cap.description}
                                    </p>
                                </div>

                                {/* Recessed Bottom Metric Bar */}
                                <div className="relative z-10 mt-5 -mx-6 -mb-6 px-6 py-3.5 border-t border-white/[0.07] bg-[#0B0E14]/75 flex items-center justify-between shadow-[inset_0_2px_6px_rgba(0,0,0,0.35)]">
                                    <span className="text-[11px] font-mono font-medium text-teal-200/85 tabular-nums">
                                        {cap.metric}
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-teal-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </div>
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>

            {/* Sturdy 3D Tactile Navigation Controls */}
            <div className="flex items-center justify-center gap-2.5 mt-1">
                <button
                    type="button"
                    className="swiper-nav-prev w-9 h-9 rounded-lg bg-[#12161F] border border-white/[0.12] hover:border-teal-400/35 hover:bg-[#181D29] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_2px_0_rgba(0,0,0,0.85)]"
                    aria-label="Previous capability"
                >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                    type="button"
                    className="swiper-nav-next w-9 h-9 rounded-lg bg-[#12161F] border border-white/[0.12] hover:border-teal-400/35 hover:bg-[#181D29] text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_2px_0_rgba(0,0,0,0.85)]"
                    aria-label="Next capability"
                >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
            </div>
        </div>
    );
}
