import React from 'react';

/**
 * Cult UI Official BackgroundImageTexture Component
 * Supports multiple texture variants (grid-noise, fabric-of-squares, inflicted, groovepaper)
 * with dynamic opacity and ambient lighting overlays.
 */
export default function BackgroundImageTexture({
    children,
    variant = "grid-noise", // 'grid-noise' | 'fabric-of-squares' | 'inflicted' | 'groovepaper'
    opacity = 0.06,
    overlayGradient = "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(59, 130, 246, 0.05), transparent 70%)",
    className = "",
}) {
    // Cult UI High-Fidelity SVG Texture Patterns
    const textures = {
        'grid-noise': `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path d="M0 .5H31.5V32" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/><circle cx="0" cy="0" r="1" fill="rgba(255,255,255,0.4)"/></svg>`,
        'fabric-of-squares': `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><rect x="0" y="0" width="10" height="10" fill="rgba(255,255,255,0.06)"/><rect x="10" y="10" width="10" height="10" fill="rgba(255,255,255,0.06)"/></svg>`,
        'inflicted': `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/></filter><rect width="60" height="60" filter="url(%23n)" opacity="0.35"/></svg>`,
        'groovepaper': `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><line x1="0" y1="0" x2="40" y2="40" stroke="rgba(255,255,255,0.08)" stroke-width="1"/><line x1="0" y1="40" x2="40" y2="0" stroke="rgba(255,255,255,0.08)" stroke-width="1"/></svg>`,
    };

    const selectedPattern = textures[variant] || textures['grid-noise'];

    return (
        <div className={`relative min-h-screen bg-[#070A12] text-[#F9FAFB] ${className}`}>
            {/* 1. Cult UI Ambient Overlay Lighting */}
            {overlayGradient && (
                <div 
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{ background: overlayGradient }}
                />
            )}

            {/* 2. Cult UI Background Image Texture Layer */}
            <div 
                className="pointer-events-none absolute inset-0 z-0 bg-repeat mix-blend-screen"
                style={{
                    backgroundImage: `url("${selectedPattern}")`,
                    opacity: opacity,
                }}
            />

            {/* 3. Page Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
