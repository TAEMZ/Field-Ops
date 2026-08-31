import React, { useState } from 'react';
import { Activity, ShieldCheck, ChevronRight, Zap } from 'lucide-react';
import { Link } from '@inertiajs/react';

/**
 * Cult UI DynamicIsland Component
 * Floating, morphing status pill that expands on hover or click to show active system context.
 */
export default function DynamicIsland({
    activeJobs = 0,
    planName = 'Starter Plan',
    className = ""
}) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`transition-all duration-300 ease-out bg-[#111827]/90 backdrop-blur-xl border border-white/15 rounded-full shadow-xl shadow-black/40 overflow-hidden cursor-pointer ${
                isHovered ? 'px-4 py-2 ring-1 ring-zinc-500/40' : 'px-3 py-1.5'
            } ${className}`}
        >
            <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-zinc-300 shrink-0" />

                {/* Compact Content */}
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <span className="text-gray-400">Operations:</span>
                    <span className="text-zinc-200 font-bold">{activeJobs} Active Jobs</span>
                </div>

                {/* Expanded Details on Hover */}
                {isHovered && (
                    <div className="flex items-center gap-3 pl-2 border-l border-white/10 text-xs animate-in fade-in duration-200">
                        <span className="text-[11px] font-mono text-amber-400">{planName}</span>
                        <Link 
                            href="/jobs"
                            className="text-gray-300 hover:text-white flex items-center gap-0.5 text-[11px] font-bold"
                        >
                            <span>Live Board</span>
                            <ChevronRight className="w-3 h-3" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
