import React from 'react';
import { 
    Calendar, 
    Sliders, 
    Radio, 
    Smartphone, 
    ShieldCheck, 
    BarChart3, 
    CheckSquare, 
    Cpu,
    ChevronLeft,
    ChevronRight,
    ArrowRight
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function CapabilitiesCarousel({ className = '' }) {
    const capabilities = [
        {
            icon: Calendar,
            tag: 'DISPATCH',
            title: 'Visual Dispatch Board',
            description: 'Drag, drop, and assign work orders in real time across trade crews with immediate calendar conflict detection.',
            metric: '99.9% On-Time Dispatch',
            accent: 'from-[#BEF264]/20 via-[#22D3EE]/5 to-transparent',
            badgeColor: 'text-[#BEF264] border-[#BEF264]/30 bg-[#BEF264]/10',
        },
        {
            icon: Sliders,
            tag: 'AUTOMATION',
            title: 'Automated Workflows',
            description: 'Trigger automated status notifications, vehicle assignments, and travel-to-labor stopwatch transitions.',
            metric: '0 mins Manual Entry',
            accent: 'from-cyan-400/20 via-cyan-400/5 to-transparent',
            badgeColor: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
        },
        {
            icon: Radio,
            tag: 'FLEET GPS',
            title: 'Real-Time Fleet Overview',
            description: 'Track live technician vehicles and work orders on high-precision interactive Google Maps with turn-by-turn routing.',
            metric: 'Live GPS Pin Isolation',
            accent: 'from-emerald-400/20 via-emerald-400/5 to-transparent',
            badgeColor: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
        },
        {
            icon: Smartphone,
            tag: 'MOBILE PORTAL',
            title: 'Mobile-First Experience',
            description: 'Purpose-built for field technicians. One-click map directions, parts catalog, and isolated timesheet earnings.',
            metric: '1-Click Field Actions',
            accent: 'from-sky-400/20 via-sky-400/5 to-transparent',
            badgeColor: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
        },
        {
            icon: ShieldCheck,
            tag: 'PROTECTION',
            title: 'Compliance & Wage Protection',
            description: 'Strict role data boundaries. Parts and materials are billed to clients and 100% protected from worker labor payroll.',
            metric: '100% Wage Protection',
            accent: 'from-[#BEF264]/20 via-[#22D3EE]/5 to-transparent',
            badgeColor: 'text-[#BEF264] border-[#BEF264]/30 bg-[#BEF264]/10',
        },
        {
            icon: BarChart3,
            tag: 'ANALYTICS',
            title: 'Reports & Revenue Insights',
            description: 'Real-time financial revenue tracking, technician utilization rates, and job completion speed analytics.',
            metric: '2.4x Faster Settlement',
            accent: 'from-purple-400/20 via-purple-400/5 to-transparent',
            badgeColor: 'text-purple-300 border-purple-400/30 bg-purple-400/10',
        },
        {
            icon: CheckSquare,
            tag: 'VAN STOCK',
            title: 'Custom Van Stock Catalog',
            description: 'Log valves, fittings, and replacement equipment directly on-site. Auto-deducts inventory and adds to customer invoices.',
            metric: 'Real-Time Inventory Sync',
            accent: 'from-teal-400/20 via-teal-400/5 to-transparent',
            badgeColor: 'text-teal-300 border-teal-400/30 bg-teal-400/10',
        },
        {
            icon: Cpu,
            tag: 'PAYMENTS',
            title: 'Chapa Secured Gateway',
            description: 'Instant PDF invoices with itemized bills of materials, connected directly to Chapa encrypted online card checkout.',
            metric: 'Instant Card Settlements',
            accent: 'from-cyan-400/20 via-sky-400/5 to-transparent',
            badgeColor: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
        },
    ];

    const swiperStyles = `
    .capabilities-swiper {
        width: 100%;
        padding-top: 20px;
        padding-bottom: 55px !important;
    }
    
    .capabilities-swiper .swiper-slide {
        width: 320px;
        height: auto;
        transition: transform 0.3s ease, opacity 0.3s ease;
    }

    .capabilities-swiper .swiper-pagination-bullet {
        background-color: #22D3EE !important;
        opacity: 0.25;
        width: 8px;
        height: 8px;
        transition: all 0.3s ease;
    }

    .capabilities-swiper .swiper-pagination-bullet-active {
        opacity: 1;
        width: 24px;
        border-radius: 4px;
    }
    `;

    return (
        <div className={`relative w-full max-w-6xl mx-auto px-4 ${className}`}>
            <style>{swiperStyles}</style>

            <Swiper
                effect="coverflow"
                grabCursor={true}
                centeredSlides={true}
                slidesPerView="auto"
                loop={true}
                autoplay={{
                    delay: 2800,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                coverflowEffect={{
                    rotate: 30,
                    stretch: 0,
                    depth: 100,
                    modifier: 1,
                    slideShadows: false,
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
                {capabilities.map((cap, idx) => {
                    const Icon = cap.icon;
                    return (
                        <SwiperSlide key={idx}>
                            <div className="h-full bg-[#0D1322] border border-white/10 hover:border-cyan-400/40 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_15px_35px_rgba(0,0,0,0.6)] backdrop-blur-xl relative overflow-hidden group transition-all">
                                {/* Ambient Gradient Glow */}
                                <div className={`absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br ${cap.accent} rounded-full blur-2xl pointer-events-none`} />

                                <div>
                                    {/* Top Row: Icon + Category Badge */}
                                    <div className="flex items-center justify-between mb-5">
                                        <div className="w-12 h-12 rounded-2xl bg-[#141C30] border border-white/10 flex items-center justify-center text-[#22D3EE] shadow-inner group-hover:scale-105 transition-transform">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <span className={`text-[9px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-lg border ${cap.badgeColor}`}>
                                            {cap.tag}
                                        </span>
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="text-base font-bold text-white mb-2 group-hover:text-cyan-200 transition-colors">
                                        {cap.title}
                                    </h3>
                                    <p className="text-xs text-gray-400 leading-relaxed min-h-[58px]">
                                        {cap.description}
                                    </p>
                                </div>

                                {/* Bottom Metric Bar */}
                                <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                                    <span className="text-[11px] font-mono font-semibold text-gray-300">
                                        {cap.metric}
                                    </span>
                                    <ArrowRight className="w-4 h-4 text-[#22D3EE] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                </div>
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>

            {/* Custom Navigation Chevrons */}
            <div className="flex items-center justify-center gap-4 mt-2">
                <button 
                    type="button" 
                    className="swiper-nav-prev w-10 h-10 rounded-full bg-[#0D1322] border border-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
                    aria-label="Previous capability"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                    type="button" 
                    className="swiper-nav-next w-10 h-10 rounded-full bg-[#0D1322] border border-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
                    aria-label="Next capability"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
}
