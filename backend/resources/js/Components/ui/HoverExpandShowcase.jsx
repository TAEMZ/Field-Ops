import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Calendar,
    MapPin,
    FileText,
    Clock,
    ArrowRight,
    ShieldCheck,
    CreditCard,
    CheckCircle2,
    Navigation,
} from 'lucide-react';
import { Link } from '@inertiajs/react';
import BorderBeam from './BorderBeam';
import MagicCard from './MagicCard';

const COARSE_GRAIN_URI =
    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")";

const SPRING_TRANSITION = {
    type: 'spring',
    stiffness: 260,
    damping: 32,
    mass: 0.9,
};

function PaneFrame({ title, meta, children }) {
    return (
        <div
            className="rounded-lg border border-white/[0.09] bg-[#0A0D12] overflow-hidden"
            style={{
                boxShadow:
                    'inset 0 2px 6px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
        >
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.07] bg-gradient-to-b from-[#171B25] to-[#11151D]">
                <span className="text-[11px] font-medium text-slate-200 tracking-[-0.01em]">
                    {title}
                </span>
                <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                    {meta}
                </span>
            </div>
            <div className="divide-y divide-white/[0.06]">{children}</div>
        </div>
    );
}

function MetricRow({ items }) {
    return (
        <div
            className="grid grid-cols-3 divide-x divide-white/[0.06] rounded-lg border border-white/[0.08] bg-[#090C11] overflow-hidden"
            style={{
                boxShadow:
                    'inset 0 2px 5px rgba(0, 0, 0, 0.6), 0 1px 0 rgba(255, 255, 255, 0.04)',
            }}
        >
            {items.map((item) => (
                <div key={item.label} className="px-3 py-2">
                    <span className="text-[9px] font-mono uppercase tracking-[0.12em] text-slate-500 block">
                        {item.label}
                    </span>
                    <span
                        className={`mt-0.5 text-[12px] font-mono font-semibold tabular-nums block ${
                            item.financial ? 'text-emerald-400' : 'text-slate-200'
                        }`}
                    >
                        {item.value}
                    </span>
                </div>
            ))}
        </div>
    );
}

function DispatchPreview() {
    return (
        <div className="space-y-2.5">
            <PaneFrame title="Active Dispatch Queue" meta="2 ORDERS">
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[13px] font-medium text-slate-100 truncate">
                                Excavation: 1200ft Ridge Site
                            </span>
                            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-white/[0.10]">
                                In Progress
                            </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-400">
                            <span>Tech Alex</span>
                            <span className="text-slate-600">/</span>
                            <span>Austin, TX</span>
                        </div>
                    </div>
                    <span className="text-[13px] font-mono font-semibold text-emerald-400 shrink-0 tabular-nums">
                        $1,450.00
                    </span>
                </div>

                <div className="px-3.5 py-2.5 flex items-center justify-between gap-3 bg-[#0C0F16]">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[13px] font-medium text-slate-200 truncate">
                                HVAC Industrial Install: Unit 32B
                            </span>
                            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#141821] text-slate-400 border border-white/[0.08]">
                                Scheduled 2:00 PM
                            </span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-400">
                            <span>Tech Marcus</span>
                            <span className="text-slate-600">/</span>
                            <span>Dallas, TX</span>
                        </div>
                    </div>
                    <span className="text-[13px] font-mono font-semibold text-emerald-400/90 shrink-0 tabular-nums">
                        $850.00
                    </span>
                </div>
            </PaneFrame>

            <MetricRow
                items={[
                    { label: 'Active Crews', value: '14 Crews' },
                    { label: 'Conflicts', value: '0 Found' },
                    { label: 'Queued Value', value: '$2,300.00', financial: true },
                ]}
            />
        </div>
    );
}

function FleetTrackingPreview() {
    return (
        <div className="space-y-2.5">
            <PaneFrame title="Fleet Telemetry" meta="UNIT 18">
                <div className="relative h-28 overflow-hidden bg-[#080A0F]">
                    <img
                        src="/images/hero-fleet-map.jpg"
                        alt="Live fleet route preview"
                        className="w-full h-full object-cover object-center scale-110 opacity-90"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14]/90 via-transparent to-[#0B0E14]/20 pointer-events-none" />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1.5 font-mono text-slate-200 bg-[#0B0D11]/85 backdrop-blur-sm border border-white/[0.12] px-2 py-0.5 rounded">
                            <Navigation className="w-3 h-3 text-teal-300" />
                            48 mph
                        </span>
                        <span className="font-mono text-slate-200 bg-[#0B0D11]/85 backdrop-blur-sm border border-white/[0.12] px-2 py-0.5 rounded tabular-nums">
                            ETA 12 min
                        </span>
                    </div>
                </div>
                <div className="px-3.5 py-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-200 font-medium truncate">
                        En route to Austin South Commercial
                    </span>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-white/[0.10] shrink-0 ml-2">
                        On Route
                    </span>
                </div>
            </PaneFrame>

            <MetricRow
                items={[
                    { label: 'Vehicles Active', value: '21 Units' },
                    { label: 'Route Status', value: 'Optimal' },
                    { label: 'Next Stop', value: '4.2 mi' },
                ]}
            />
        </div>
    );
}

function InvoicingPreview() {
    return (
        <div className="space-y-2.5">
            <PaneFrame title="Work Order Invoice" meta="INV-4092">
                <div className="px-3.5 py-2 flex items-center justify-between text-[12px]">
                    <span className="text-slate-300">Base Labor Rate (4.0 hrs)</span>
                    <span className="font-mono text-slate-100 tabular-nums">$300.00</span>
                </div>
                <div className="px-3.5 py-2 flex items-center justify-between text-[12px]">
                    <span className="text-slate-300">Copper Coupling (2x at $14.00)</span>
                    <span className="font-mono text-slate-100 tabular-nums">$28.00</span>
                </div>
                <div className="px-3.5 py-2.5 flex items-center justify-between bg-[#10141C]">
                    <span className="text-[12px] font-semibold text-white">Total Customer Invoice</span>
                    <span className="font-mono text-[15px] font-semibold text-emerald-400 tabular-nums">
                        $328.00
                    </span>
                </div>
            </PaneFrame>

            <MetricRow
                items={[
                    { label: 'Gateway', value: 'Chapa Pay' },
                    { label: 'Line Items', value: '2 Logged' },
                    { label: 'Checkout', value: 'Ready' },
                ]}
            />
        </div>
    );
}

function WageProtectionPreview() {
    return (
        <div className="space-y-2.5">
            <PaneFrame title="Labor Timesheet" meta="SESSION ACTIVE">
                <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <span className="text-[13px] font-medium text-slate-100 block">
                            Verified Labor Hours
                        </span>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] font-mono text-slate-400 tabular-nums">
                            <span>03h 24m logged</span>
                            <span className="text-slate-600">/</span>
                            <span>$35.00/hr rate</span>
                        </div>
                    </div>
                    <div className="text-right shrink-0">
                        <span className="text-[15px] font-mono font-semibold text-emerald-400 block tabular-nums">
                            $119.00
                        </span>
                        <span className="text-[10px] text-slate-400">Protected wage</span>
                    </div>
                </div>
                <div className="px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] bg-[#0C0F16]">
                    <div className="flex items-center gap-2 text-slate-300 min-w-0">
                        <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">Parts billed to client invoice, never deducted from pay</span>
                    </div>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-white/[0.10] shrink-0">
                        Isolated
                    </span>
                </div>
            </PaneFrame>

            <MetricRow
                items={[
                    { label: 'Parts Deduction', value: '$0.00', financial: true },
                    { label: 'Access Scope', value: 'Self Only' },
                    { label: 'Export', value: 'Payroll CSV' },
                ]}
            />
        </div>
    );
}

const SHOWCASE_CARDS = [
    {
        id: 0,
        index: '01',
        icon: Calendar,
        tag: 'DISPATCH & JOBS',
        title: 'Visual Dispatch Board',
        subtitle: 'Instant conflict detection and drag-and-drop calendar assignments for field crews.',
        renderContent: () => <DispatchPreview />,
    },
    {
        id: 1,
        index: '02',
        icon: MapPin,
        tag: 'GPS & TELEMATICS',
        title: 'Live Fleet Tracking',
        subtitle: 'Turn-by-turn vehicle routing, live ETA calculations, and clean dispatch geofencing.',
        renderContent: () => <FleetTrackingPreview />,
    },
    {
        id: 2,
        index: '03',
        icon: FileText,
        tag: 'WORK ORDERS & INVOICES',
        title: 'Itemized Parts Invoicing',
        subtitle: 'Automatic bill of materials calculation paired with direct Chapa card checkout.',
        renderContent: () => <InvoicingPreview />,
    },
    {
        id: 3,
        index: '04',
        icon: Clock,
        tag: 'FIELD PAYROLL',
        title: 'Technician Wage Protection',
        subtitle: 'Isolated timesheet stopwatches with labor and travel billed independently of parts.',
        renderContent: () => <WageProtectionPreview />,
    },
];

export default function HoverExpandShowcase({ className = '' }) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className={`relative w-full max-w-6xl mx-auto ${className}`}>
            <div className="flex flex-col lg:flex-row items-stretch gap-3 w-full lg:h-[404px]">
                {SHOWCASE_CARDS.map((card, index) => {
                    const isExpanded = activeIndex === index;
                    const Icon = card.icon;

                    return (
                        <motion.div
                            key={card.id}
                            onClick={() => setActiveIndex(index)}
                            onHoverStart={() => setActiveIndex(index)}
                            animate={{
                                flexGrow: isExpanded ? 4 : 0.72,
                            }}
                            transition={SPRING_TRANSITION}
                            className={`relative rounded-[14px] border overflow-hidden cursor-pointer select-none min-w-0 lg:flex-1 transition-colors duration-300 ${
                                isExpanded
                                    ? 'border-white/[0.17]'
                                    : 'border-white/[0.09] hover:border-white/[0.16]'
                            }`}
                            style={{
                                flexBasis: '0%',
                                background: isExpanded
                                    ? 'linear-gradient(160deg, #191E28 0%, #11151D 52%, #0B0E14 100%)'
                                    : 'linear-gradient(175deg, #141821 0%, #0E1117 65%, #0A0D12 100%)',
                                boxShadow: isExpanded
                                    ? 'inset 0 1px 0 rgba(255, 255, 255, 0.13), inset 0 -1px 0 rgba(0, 0, 0, 0.65), 0 5px 0 rgba(7, 9, 13, 0.96), 0 26px 56px -14px rgba(0, 0, 0, 0.88)'
                                    : 'inset 0 1px 0 rgba(255, 255, 255, 0.06), inset 0 -1px 0 rgba(0, 0, 0, 0.55), 0 4px 0 rgba(7, 9, 13, 0.95), 0 16px 32px -12px rgba(0, 0, 0, 0.8)',
                            }}
                        >
                            {/* Coarse bead-blasted anodized aluminum micro-grain */}
                            <div
                                className="pointer-events-none absolute inset-0 opacity-[0.085] mix-blend-overlay z-[1]"
                                style={{
                                    backgroundImage: COARSE_GRAIN_URI,
                                    backgroundSize: '130px 130px',
                                }}
                            />

                            {/* Subtle brushed directional metallic sheen */}
                            <div
                                className="pointer-events-none absolute inset-0 opacity-[0.045] z-[1]"
                                style={{
                                    backgroundImage:
                                        'repeating-linear-gradient(90deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 3px)',
                                }}
                            />

                            <MagicCard
                                className="h-full w-full relative z-[2]"
                                gradientSize={280}
                                gradientColor={
                                    isExpanded
                                        ? 'rgba(45, 212, 191, 0.08)'
                                        : 'rgba(148, 163, 184, 0.06)'
                                }
                            >
                                {/* Machined top specular bevel */}
                                <div
                                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                                        isExpanded ? 'via-teal-200/45' : 'via-white/15'
                                    } to-transparent transition-opacity duration-300`}
                                />

                                {/* Subtle hero-matched Magic UI BorderBeam strictly on active pane */}
                                {isExpanded && (
                                    <BorderBeam
                                        size={155}
                                        duration={9}
                                        borderWidth={1}
                                        colorFrom="rgba(148, 163, 184, 0.35)"
                                        colorTo="rgba(45, 212, 191, 0.72)"
                                    />
                                )}

                                {/* DESKTOP COLLAPSED STRIP */}
                                <motion.div
                                    initial={false}
                                    animate={{
                                        opacity: isExpanded ? 0 : 1,
                                    }}
                                    transition={{ duration: 0.18 }}
                                    className={`hidden lg:flex absolute inset-0 flex-col items-center justify-between py-6 px-2 ${
                                        isExpanded ? 'pointer-events-none' : 'pointer-events-auto'
                                    }`}
                                >
                                    <div className="flex flex-col items-center gap-3 w-full">
                                        <Icon className="w-4 h-4 text-slate-300 shrink-0" strokeWidth={1.65} />
                                        <div className="w-6 h-px bg-white/[0.11] shadow-[0_1px_0_rgba(0,0,0,0.6)]" />
                                    </div>

                                    <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-medium tracking-[0.14em] uppercase text-slate-300/85 whitespace-nowrap">
                                        {card.title}
                                    </span>

                                    <div className="flex flex-col items-center gap-3 w-full">
                                        <div className="w-6 h-px bg-white/[0.11] shadow-[0_1px_0_rgba(0,0,0,0.6)]" />
                                        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                                            {card.index}
                                        </span>
                                    </div>
                                </motion.div>

                                {/* MOBILE HEADER */}
                                <div className="flex lg:hidden items-center justify-between px-5 py-4 gap-3">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <span className="text-[11px] font-mono text-slate-500 tabular-nums shrink-0">
                                            {card.index}
                                        </span>
                                        <Icon
                                            className={`w-4 h-4 shrink-0 ${
                                                isExpanded ? 'text-teal-300' : 'text-slate-400'
                                            }`}
                                            strokeWidth={1.65}
                                        />
                                        <span
                                            className={`text-sm font-medium truncate ${
                                                isExpanded ? 'text-white' : 'text-slate-300'
                                            }`}
                                        >
                                            {card.title}
                                        </span>
                                    </div>
                                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 shrink-0">
                                        {isExpanded ? 'Open' : 'View'}
                                    </span>
                                </div>

                                {/* EXPANDED CONTENT (fixed desktop width prevents any reflow jitter) */}
                                <motion.div
                                    initial={false}
                                    animate={{
                                        opacity: isExpanded ? 1 : 0,
                                        x: isExpanded ? 0 : 12,
                                    }}
                                    transition={{
                                        duration: 0.24,
                                        ease: [0.22, 1, 0.36, 1],
                                        delay: isExpanded ? 0.08 : 0,
                                    }}
                                    className={`relative z-10 lg:absolute lg:inset-0 flex flex-col justify-between p-5 pt-0 lg:p-6 ${
                                        isExpanded
                                            ? 'block pointer-events-auto'
                                            : 'hidden lg:flex lg:pointer-events-none'
                                    }`}
                                >
                                    <div className="lg:min-w-[460px] lg:max-w-[580px]">
                                        <div className="hidden lg:flex items-center justify-between mb-3.5">
                                            <div className="flex items-center gap-2 text-[10px] font-mono font-medium uppercase tracking-[0.16em] text-slate-300">
                                                <Icon className="w-3.5 h-3.5 text-teal-300" strokeWidth={1.75} />
                                                <span>{card.tag}</span>
                                            </div>
                                            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                                                {card.index} / 04
                                            </span>
                                        </div>

                                        <h3 className="hidden lg:block text-[25px] font-semibold tracking-[-0.03em] text-[#F5F7FA] leading-tight">
                                            {card.title}
                                        </h3>
                                        <p className="text-[13px] text-slate-400 mt-0 lg:mt-1 leading-relaxed max-w-lg">
                                            {card.subtitle}
                                        </p>

                                        <div className="mt-4">
                                            {card.renderContent()}
                                        </div>
                                    </div>

                                    <div className="pt-3.5 mt-4 border-t border-white/[0.08] flex items-center justify-between lg:min-w-[460px] lg:max-w-[580px] shadow-[inset_0_1px_0_rgba(0,0,0,0.45)]">
                                        <span className="text-[11px] text-slate-500">
                                            Included in every TradeGrid workspace
                                        </span>
                                        <Link
                                            href="/login?tab=register"
                                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-teal-300 transition-colors shrink-0"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <span>Explore workspace</span>
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </motion.div>
                            </MagicCard>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
