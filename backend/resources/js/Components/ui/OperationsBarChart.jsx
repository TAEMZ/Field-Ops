import React, { useState } from 'react';
import TextureCard from './TextureCard';
import { BarChart3, Users, Wrench, CheckCircle, Activity, Sparkles } from 'lucide-react';

export default function OperationsBarChart({ 
    data = [], 
    title = 'Operational Volume & Categories' 
}) {
    const [hoveredIdx, setHoveredIdx] = useState(null);

    // Compute max value for proportional bar scaling (minimum baseline of 4 for nice visuals)
    const maxValue = Math.max(...data.map(d => d.count || 0), 4);

    return (
        <TextureCard glowColor="rgba(6, 182, 212, 0.1)" className="p-5 h-full flex flex-col justify-between">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                        <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-bold text-white tracking-tight">{title}</h3>
                        <p className="text-[11px] text-gray-400">Headcount, live work orders & trade job volume</p>
                    </div>
                </div>

                <span className="text-[10px] font-mono font-bold text-gray-400 bg-white/5 px-2 py-1 rounded-md border border-white/10">
                    Live Counts
                </span>
            </div>

            {/* Vertical Bar Chart Container */}
            <div className="flex-1 flex flex-col justify-end min-h-[190px] pt-4 pb-2 px-1 relative">
                
                {/* Horizontal Background Reference Gridlines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 pb-8 pt-2">
                    <div className="w-full border-b border-dashed border-gray-400"></div>
                    <div className="w-full border-b border-dashed border-gray-400"></div>
                    <div className="w-full border-b border-dashed border-gray-400"></div>
                </div>

                {/* Bars Row */}
                <div className="grid grid-cols-6 gap-2 sm:gap-3 items-end h-[140px] z-10 relative">
                    {data.map((item, idx) => {
                        const count = item.count || 0;
                        const heightPercent = Math.max(Math.round((count / maxValue) * 100), 8);
                        const isHovered = hoveredIdx === idx;

                        return (
                            <div 
                                key={idx} 
                                className="flex flex-col items-center h-full justify-end group cursor-pointer"
                                onMouseEnter={() => setHoveredIdx(idx)}
                                onMouseLeave={() => setHoveredIdx(null)}
                            >
                                {/* Top Number Badge */}
                                <div className={`text-[11px] font-mono font-bold mb-1.5 transition-all duration-200 ${
                                    isHovered ? 'scale-110 text-white' : 'text-gray-300'
                                }`}>
                                    {count}
                                </div>

                                {/* Scaled Vertical Bar */}
                                <div className="w-full max-w-[36px] bg-black/40 rounded-t-lg overflow-hidden p-0.5 border border-white/10 flex items-end h-full">
                                    <div 
                                        className="w-full rounded-t-md transition-all duration-500 relative group-hover:brightness-125"
                                        style={{ 
                                            height: `${heightPercent}%`, 
                                            backgroundColor: item.color,
                                            boxShadow: isHovered ? `0 0 12px ${item.color}88` : `0 0 6px ${item.color}44`
                                        }}
                                    />
                                </div>

                                {/* X-Axis Category / Label */}
                                <div className="mt-2 text-center w-full">
                                    <span className="text-[10px] font-bold text-gray-300 block truncate transition-colors group-hover:text-white">
                                        {item.shortLabel || item.label}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Sub-Legend Footer */}
            <div className="pt-3 border-t border-white/5 grid grid-cols-3 gap-2 text-[10px] text-gray-400">
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <span className="truncate">Accounts</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span className="truncate">Technicians</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span className="truncate">Work Orders</span>
                </div>
            </div>
        </TextureCard>
    );
}
