import React from 'react';

/**
 * Cult UI inspired 5x5 Dot Matrix Radar / Status Indicator
 */
export default function DotMatrixLoader({ 
    size = 5, 
    status = 'active', // active, pulse, idle
    color = '#06B6D4', // Electric Cyan
    label = 'FLEET RADAR'
}) {
    // 5x5 Grid coordinates
    const dots = Array.from({ length: size * size });

    return (
        <div className="inline-flex items-center gap-3 bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2">
            {/* 5x5 Dot Matrix */}
            <div 
                className="grid gap-1"
                style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
            >
                {dots.map((_, i) => {
                    const row = Math.floor(i / size);
                    const col = i % size;
                    const isCenter = row === 2 && col === 2;
                    const isInnerRing = Math.abs(row - 2) <= 1 && Math.abs(col - 2) <= 1;

                    return (
                        <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-700 ${
                                isCenter
                                    ? 'animate-ping bg-cyan-400 opacity-100'
                                    : isInnerRing
                                    ? 'bg-cyan-500/60'
                                    : 'bg-white/20'
                            }`}
                        />
                    );
                })}
            </div>

            {/* Label and Status */}
            {label && (
                <div className="flex flex-col">
                    <span className="text-[9px] uppercase font-mono font-bold text-gray-400 tracking-wider">
                        {label}
                    </span>
                    <span className="text-[10px] font-mono font-extrabold text-cyan-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        <span>LIVE 24/7</span>
                    </span>
                </div>
            )}
        </div>
    );
}
