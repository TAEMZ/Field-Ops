import React from 'react';

/**
 * Cult UI TextureCard Component
 * Tactile glassmorphic card with subtle depth and ambient hover glow.
 */
export default function TextureCard({
    children,
    className = "",
    glowColor = "rgba(59, 130, 246, 0.12)",
}) {
    return (
        <div 
            className={`group relative bg-[#111827]/90 border border-white/10 hover:border-white/25 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`}
        >
            {/* Ambient Corner Glow on Hover */}
            <div 
                className="pointer-events-none absolute -top-12 -right-12 w-28 h-28 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                style={{ background: glowColor }}
            />

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
