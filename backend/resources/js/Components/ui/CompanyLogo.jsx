import React, { useState } from 'react';

export function TradeGridMark({ size = 'md', className = '' }) {
    const sizeClasses = {
        sm: 'w-7 h-7',
        md: 'w-9 h-9',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16',
    };

    return (
        <div className={`shrink-0 relative flex items-center justify-center ${sizeClasses[size] || sizeClasses.md} ${className}`}>
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                {/* Globe Sphere Outer Ring */}
                <circle 
                    cx="23" 
                    cy="23" 
                    r="16" 
                    stroke="url(#tgGradSphere)" 
                    strokeWidth="2.2" 
                    strokeDasharray="1.5 0"
                    opacity="0.85"
                />

                {/* Inner Meridian Longitude Curves */}
                <ellipse 
                    cx="23" 
                    cy="23" 
                    rx="8.5" 
                    ry="15.5" 
                    stroke="url(#tgGradSphere)" 
                    strokeWidth="1.6" 
                    opacity="0.6"
                />

                {/* Latitude Horizontal Curve */}
                <path 
                    d="M 8 20 C 13 25 33 25 38 20" 
                    stroke="url(#tgGradSphere)" 
                    strokeWidth="1.5" 
                    opacity="0.6"
                />

                {/* Connection Node Dots */}
                <circle cx="15" cy="18" r="2" fill="#FFFFFF" />
                <circle cx="23" cy="13" r="1.8" fill="#A3E635" />
                <circle cx="27" cy="27" r="2" fill="#FFFFFF" />
                <circle cx="34" cy="20" r="1.8" fill="#06B6D4" />
                <circle cx="19" cy="33" r="2.2" fill="#38BDF8" />

                {/* Dynamic Ascending Orbit Swoosh with Arrowhead */}
                <path 
                    d="M 9 32 C 8 36 12 39 19 38 C 28 36 34 26 37 13" 
                    stroke="url(#tgGradArrow)" 
                    strokeWidth="3.2" 
                    strokeLinecap="round"
                />

                {/* Arrowhead */}
                <path 
                    d="M 33 13 L 38 12 L 39 17 Z" 
                    fill="#A3E635" 
                    stroke="#A3E635"
                    strokeWidth="1"
                    strokeLinejoin="round"
                />

                {/* Gradient Definitions */}
                <defs>
                    <linearGradient id="tgGradSphere" x1="8" y1="8" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#A3E635" />
                        <stop offset="0.45" stopColor="#10B981" />
                        <stop offset="0.8" stopColor="#06B6D4" />
                        <stop offset="1" stopColor="#0284C7" />
                    </linearGradient>
                    <linearGradient id="tgGradArrow" x1="9" y1="38" x2="38" y2="12" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0284C7" />
                        <stop offset="0.3" stopColor="#06B6D4" />
                        <stop offset="0.7" stopColor="#10B981" />
                        <stop offset="1" stopColor="#A3E635" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );
}

export function TradeGridLogo({ size = 'md', showTagline = false, className = '' }) {
    const textSizes = {
        sm: 'text-base',
        md: 'text-lg',
        lg: 'text-2xl',
        xl: 'text-3xl',
    };

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <TradeGridMark size={size} />
            <div>
                <div className={`font-black tracking-tight leading-none ${textSizes[size] || textSizes.md}`}>
                    <span className="text-white">Trade</span>
                    <span className="text-[#06B6D4]">Grid</span>
                </div>
                {showTagline && (
                    <div className="text-[8px] font-mono font-bold tracking-[0.25em] text-gray-400 uppercase mt-1">
                        FIND &bull; CONNECT &bull; GET IT DONE
                    </div>
                )}
            </div>
        </div>
    );
}

export default function CompanyLogo({ 
    name = 'TradeGrid', 
    src = null, 
    size = 'md', 
    className = '' 
}) {
    const [imgError, setImgError] = useState(false);

    const sizeClasses = {
        sm: 'w-7 h-7',
        md: 'w-9 h-9',
        lg: 'w-12 h-12',
    };

    if (src && !imgError) {
        return (
            <div className={`shrink-0 overflow-hidden rounded-xl bg-white/5 border border-white/10 p-1 ${sizeClasses[size] || sizeClasses.md} ${className}`}>
                <img
                    src={src}
                    alt={name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-contain"
                />
            </div>
        );
    }

    return <TradeGridMark size={size} className={className} />;
}
