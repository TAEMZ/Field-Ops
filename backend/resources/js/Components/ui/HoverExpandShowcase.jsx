import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Calendar, 
    MapPin, 
    FileText, 
    Smartphone, 
    ArrowRight, 
    Check, 
    Clock, 
    Car, 
    Wrench, 
    ShieldCheck, 
    CreditCard 
} from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function HoverExpandShowcase({ className = '' }) {
    const [activeIndex, setActiveIndex] = useState(0);

    const showcaseCards = [
        {
            id: 0,
            icon: Calendar,
            tag: 'DISPATCH & JOBS',
            title: 'Visual Dispatch Board',
            sub: 'Instant conflict detection & live calendar drag-and-drop assignments.',
            accent: 'from-[#BEF264]/20 via-[#22D3EE]/10 to-transparent',
            badgeColor: 'text-[#BEF264] border-[#BEF264]/30 bg-[#BEF264]/10',
            renderContent: () => (
                <div className="space-y-3 mt-4">
                    <div className="bg-[#11182B] p-3.5 rounded-xl border border-white/10 flex items-center justify-between shadow-inner">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-white">Excavation – 1200ft Ridge Site</span>
                                <span className="text-[9px] bg-cyan-400/20 text-[#22D3EE] px-2 py-0.5 rounded font-bold">In Progress</span>
                            </div>
                            <span className="text-[10px] text-gray-400">Assigned: Tech Alex &bull; Austin, TX</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#BEF264]">$1,450.00</span>
                    </div>

                    <div className="bg-[#11182B] p-3.5 rounded-xl border border-white/10 flex items-center justify-between shadow-inner">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-white">HVAC Industrial Install – Unit 32B</span>
                                <span className="text-[9px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-medium">Scheduled 2:00 PM</span>
                            </div>
                            <span className="text-[10px] text-gray-400">Assigned: Tech Marcus &bull; Dallas, TX</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-300">$850.00</span>
                    </div>
                </div>
            ),
        },
        {
            id: 1,
            icon: MapPin,
            tag: 'GPS & TELEMATICS',
            title: 'Live Fleet Tracking',
            sub: 'Turn-by-turn vehicle routing, ETA calculations, and dispatch geofencing.',
            accent: 'from-[#22D3EE]/20 via-[#38BDF8]/10 to-transparent',
            badgeColor: 'text-[#22D3EE] border-cyan-400/30 bg-cyan-400/10',
            renderContent: () => (
                <div className="mt-4 space-y-3">
                    <div className="bg-[#11182B] p-3.5 rounded-xl border border-white/10 relative overflow-hidden h-28 flex items-center justify-center">
                        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#22D3EE_1px,transparent_1px)] [background-size:12px_12px]" />
                        <svg className="w-full h-full relative z-10">
                            <path d="M 20 65 Q 80 15 160 45 T 260 25" fill="none" stroke="#22D3EE" strokeWidth="2.5" strokeDasharray="3 3" />
                            <circle cx="20" cy="65" r="4" fill="#BEF264" />
                            <circle cx="260" cy="25" r="5" fill="#22D3EE" />
                        </svg>
                        <div className="absolute bottom-2 left-3 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-mono text-[#22D3EE] border border-white/10">
                            Unit 18 &bull; Speed 48 mph
                        </div>
                    </div>
                    <div className="flex items-center justify-between text-xs px-1">
                        <span className="text-gray-300 font-semibold">En route to Austin South Commercial</span>
                        <span className="text-[10px] font-mono text-[#BEF264] font-bold">ETA 12 min</span>
                    </div>
                </div>
            ),
        },
        {
            id: 2,
            icon: FileText,
            tag: 'WORK ORDERS & INVOICES',
            title: 'Itemized Parts Invoicing',
            sub: 'Automatic parts bill of materials calculation with instant Chapa card payments.',
            accent: 'from-[#BEF264]/20 via-[#10B981]/10 to-transparent',
            badgeColor: 'text-[#BEF264] border-[#BEF264]/30 bg-[#BEF264]/10',
            renderContent: () => (
                <div className="mt-4 space-y-3">
                    <div className="bg-[#11182B] p-3.5 rounded-xl border border-white/10 space-y-2">
                        <div className="flex justify-between text-xs text-gray-300">
                            <span>Base Labor Rate (4.0 hrs)</span>
                            <span className="font-mono text-white">$300.00</span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-300">
                            <span>Copper Coupling (2x @ $14.00)</span>
                            <span className="font-mono text-white">$28.00</span>
                        </div>
                        <div className="pt-2 border-t border-white/10 flex justify-between text-xs font-bold">
                            <span className="text-[#22D3EE]">Total Customer Invoice</span>
                            <span className="font-mono text-[#BEF264] text-sm">$328.00</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 px-1">
                        <CreditCard className="w-3.5 h-3.5 text-[#22D3EE]" />
                        <span>Instant Chapa payment link generated automatically</span>
                    </div>
                </div>
            ),
        },
        {
            id: 3,
            icon: Smartphone,
            tag: 'FIELD MOBILE APP',
            title: 'Technician Wage Protection',
            sub: 'Isolated timesheet stopwatches and protected wages billed independently of parts.',
            accent: 'from-[#38BDF8]/20 via-[#818CF8]/10 to-transparent',
            badgeColor: 'text-[#38BDF8] border-sky-400/30 bg-sky-400/10',
            renderContent: () => (
                <div className="mt-4 space-y-3">
                    <div className="bg-[#11182B] p-3.5 rounded-xl border border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-cyan-400/10 text-[#22D3EE] flex items-center justify-center border border-cyan-400/20">
                                <Clock className="w-4 h-4" />
                            </div>
                            <div>
                                <span className="text-xs font-bold text-white block">Active Work Timer</span>
                                <span className="text-[10px] font-mono text-[#BEF264]">03h 24m &bull; $35.00/hr</span>
                            </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-white bg-black/50 px-2.5 py-1 rounded-lg border border-white/10">
                            $119.00 Earned
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-400 px-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#BEF264]" />
                        <span>Parts costs are 100% excluded from technician labor payroll</span>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className={`relative w-full max-w-6xl mx-auto ${className}`}>
            <div className="flex flex-col lg:flex-row items-stretch gap-3.5 w-full min-h-[360px]">
                {showcaseCards.map((card, index) => {
                    const isExpanded = activeIndex === index;
                    const Icon = card.icon;

                    return (
                        <motion.div
                            key={card.id}
                            layout
                            onClick={() => setActiveIndex(index)}
                            onHoverStart={() => setActiveIndex(index)}
                            className={`relative rounded-3xl border transition-colors cursor-pointer overflow-hidden backdrop-blur-xl ${
                                isExpanded
                                    ? 'bg-[#0D1322] border-cyan-500/40 shadow-[0_20px_45px_rgba(0,0,0,0.7)] flex-[3.5] p-7'
                                    : 'bg-[#0A0F1B] border-white/10 hover:border-white/20 flex-[1] p-5 flex flex-col justify-between items-center'
                            }`}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        >
                            {/* Ambient Glow on Expanded Card */}
                            {isExpanded && (
                                <div className={`absolute -top-16 -right-16 w-52 h-52 bg-gradient-to-br ${card.accent} rounded-full blur-3xl pointer-events-none`} />
                            )}

                            {/* COLLAPSED STATE */}
                            {!isExpanded && (
                                <div className="h-full w-full flex flex-col items-center justify-between py-2 select-none">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-white">
                                        <Icon className="w-5 h-5" />
                                    </div>

                                    {/* Vertical Text Label */}
                                    <div className="[writing-mode:vertical-rl] rotate-180 font-bold text-xs tracking-wider text-gray-400 uppercase py-4">
                                        {card.title}
                                    </div>

                                    <span className="text-[10px] font-mono text-gray-500">0{index + 1}</span>
                                </div>
                            )}

                            {/* EXPANDED STATE */}
                            <AnimatePresence>
                                {isExpanded && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="h-full flex flex-col justify-between select-none relative z-10"
                                    >
                                        <div>
                                            {/* Header */}
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-12 h-12 rounded-2xl bg-[#141C30] border border-white/10 flex items-center justify-center text-[#22D3EE] shadow-inner">
                                                    <Icon className="w-6 h-6" />
                                                </div>
                                                <span className={`text-[9px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-lg border ${card.badgeColor}`}>
                                                    {card.tag}
                                                </span>
                                            </div>

                                            <h3 className="text-xl font-extrabold text-white tracking-tight">
                                                {card.title}
                                            </h3>
                                            <p className="text-xs text-gray-400 mt-1 max-w-md leading-relaxed">
                                                {card.sub}
                                            </p>

                                            {/* Interactive Custom Component Preview */}
                                            {card.renderContent()}
                                        </div>

                                        {/* Bottom Action Link */}
                                        <div className="pt-5 mt-4 border-t border-white/5 flex items-center justify-between">
                                            <span className="text-[11px] text-gray-400">
                                                Built into all TradeGrid workspaces
                                            </span>
                                            <Link 
                                                href="/login?tab=register" 
                                                className="flex items-center gap-1.5 text-xs font-bold text-[#22D3EE] hover:text-[#67e8f9] transition-colors"
                                            >
                                                <span>Explore workspace</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </Link>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
