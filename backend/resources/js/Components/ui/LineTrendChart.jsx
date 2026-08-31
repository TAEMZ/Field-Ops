import React, { useState } from 'react';
import { TrendingUp, DollarSign } from 'lucide-react';

export default function LineTrendChart({ data = [], title = "7-Day Revenue Velocity" }) {
    const [hoveredPoint, setHoveredPoint] = useState(null);

    if (!data || data.length === 0) return null;

    const values = data.map((d) => Number(d.revenue) || 0);
    const maxVal = Math.max(...values, 100);
    const minVal = Math.min(...values, 0);

    const width = 650;
    const height = 180;
    const padding = 35;

    const points = data.map((d, i) => {
        const x = padding + (i * ((width - padding * 2) / (data.length - 1)));
        const normalizedY = (Number(d.revenue) - minVal) / (maxVal - minVal || 1);
        const y = height - padding - (normalizedY * (height - padding * 2));
        return { x, y, ...d };
    });

    // Generate smooth SVG curve path
    const pathD = points.reduce((acc, point, i, arr) => {
        if (i === 0) return `M ${point.x},${point.y}`;
        const prev = arr[i - 1];
        const cpX1 = prev.x + (point.x - prev.x) / 2;
        const cpY1 = prev.y;
        const cpX2 = prev.x + (point.x - prev.x) / 2;
        const cpY2 = point.y;
        return `${acc} C ${cpX1},${cpY1} ${cpX2},${cpY2} ${point.x},${point.y}`;
    }, "");

    const areaD = `${pathD} L ${points[points.length - 1].x},${height - padding} L ${points[0].x},${height - padding} Z`;

    const totalPeriodRevenue = values.reduce((a, b) => a + b, 0);

    return (
        <div className="bg-[#0E1422] border border-white/10 rounded-2xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">
                        Performance Velocity
                    </span>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-amber-400" />
                        <span>{title}</span>
                    </h3>
                </div>

                <div className="text-right">
                    <span className="text-xs text-gray-400 block">7-Day Run Rate:</span>
                    <span className="text-base font-black text-amber-400">
                        ${totalPeriodRevenue.toFixed(2)}
                    </span>
                </div>
            </div>

            {/* SVG Interactive Line Graph */}
            <div className="relative w-full overflow-hidden">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-44 overflow-visible"
                >
                    <defs>
                        <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
                        </linearGradient>
                    </defs>

                    {/* Horizontal Grid lines */}
                    {[0, 0.5, 1].map((pct, idx) => {
                        const y = height - padding - (pct * (height - padding * 2));
                        return (
                            <g key={idx}>
                                <line
                                    x1={padding}
                                    y1={y}
                                    x2={width - padding}
                                    y2={y}
                                    stroke="rgba(255, 255, 255, 0.05)"
                                    strokeDasharray="4 4"
                                />
                            </g>
                        );
                    })}

                    {/* Gradient Area Fill */}
                    <path d={areaD} fill="url(#amberGradient)" />

                    {/* Smooth Line Stroke */}
                    <path
                        d={pathD}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                    />

                    {/* Interactive Data Nodes */}
                    {points.map((p, idx) => (
                        <g key={idx}>
                            <circle
                                cx={p.x}
                                cy={p.y}
                                r={hoveredPoint?.date === p.date ? "6" : "4"}
                                fill="#0E1422"
                                stroke="#F59E0B"
                                strokeWidth="2.5"
                                className="cursor-pointer transition-all"
                                onMouseEnter={() => setHoveredPoint(p)}
                                onMouseLeave={() => setHoveredPoint(null)}
                            />

                            {/* Day Label on X Axis */}
                            <text
                                x={p.x}
                                y={height - 10}
                                textAnchor="middle"
                                fill="rgba(156, 163, 175, 0.8)"
                                fontSize="10"
                                fontWeight="bold"
                            >
                                {p.day}
                            </text>
                        </g>
                    ))}
                </svg>

                {/* Floating Tooltip */}
                {hoveredPoint && (
                    <div 
                        className="absolute bg-[#111827] border border-amber-500/40 p-2.5 rounded-xl text-xs shadow-xl pointer-events-none transform -translate-x-1/2 -translate-y-12"
                        style={{
                            left: `${(hoveredPoint.x / width) * 100}%`,
                            top: `${(hoveredPoint.y / height) * 100}%`,
                        }}
                    >
                        <div className="font-bold text-white">{hoveredPoint.date}</div>
                        <div className="text-amber-400 font-extrabold">${Number(hoveredPoint.revenue).toFixed(2)}</div>
                        <div className="text-[10px] text-gray-400">{hoveredPoint.jobs} jobs logged</div>
                    </div>
                )}
            </div>
        </div>
    );
}
