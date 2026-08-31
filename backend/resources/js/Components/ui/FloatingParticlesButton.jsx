import React, { useState } from 'react';

/**
 * Floating Particles Button Component
 * Emits animated floating glowing particles on hover and click.
 */
export default function FloatingParticlesButton({
    children,
    onClick,
    className = "",
    particleCount = 12,
    color = "#F59E0B", // Amber / Gold
    ...props
}) {
    const [particles, setParticles] = useState([]);

    const triggerBurst = () => {
        const newParticles = Array.from({ length: particleCount }).map((_, i) => ({
            id: Date.now() + i,
            x: (Math.random() - 0.5) * 80,
            y: (Math.random() - 0.5) * 80 - 20,
            size: Math.random() * 4 + 2,
            duration: Math.random() * 0.6 + 0.4,
        }));

        setParticles(newParticles);
        setTimeout(() => setParticles([]), 1000);
    };

    const handleClick = (e) => {
        triggerBurst();
        if (onClick) onClick(e);
    };

    return (
        <div className="relative inline-block">
            {/* Particle Burst Layer */}
            {particles.map((p) => (
                <span
                    key={p.id}
                    className="pointer-events-none absolute rounded-full animate-out fade-out"
                    style={{
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        backgroundColor: color,
                        boxShadow: `0 0 8px ${color}`,
                        left: '50%',
                        top: '50%',
                        transform: `translate(${p.x}px, ${p.y}px)`,
                        transition: `all ${p.duration}s cubic-bezier(0, 0.9, 0.2, 1)`,
                    }}
                />
            ))}

            {/* Main Button */}
            <button
                onClick={handleClick}
                onMouseEnter={triggerBurst}
                className={`relative overflow-hidden bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all duration-200 cursor-pointer ${className}`}
                {...props}
            >
                {children}
            </button>
        </div>
    );
}
