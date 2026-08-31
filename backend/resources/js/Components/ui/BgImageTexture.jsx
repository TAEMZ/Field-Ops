import React from 'react';

/**
 * Clean, subtle, professional background texture
 */
export default function BgImageTexture({ 
    children, 
    className = "" 
}) {
    return (
        <div className={`relative min-h-screen bg-[#0B0F19] text-[#F9FAFB] ${className}`}>
            {/* Subtle high-end ambient top glow */}
            <div 
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(59, 130, 246, 0.04), transparent 70%)'
                }}
            />

            {/* Content Layer */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
