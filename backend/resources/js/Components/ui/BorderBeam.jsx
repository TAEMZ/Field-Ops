import React from 'react';

/**
 * Cult UI BorderBeam Component
 * Adds an animated glowing light beam that travels along the perimeter of any card or button.
 */
export default function BorderBeam({
    className = "",
    size = 150,
    duration = 8,
    borderWidth = 1.5,
    colorFrom = "#3B82F6", // Blue
    colorTo = "#06B6D4",   // Cyan
}) {
    return (
        <div
            className={`pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden ${className}`}
            style={{ padding: `${borderWidth}px` }}
        >
            <div
                className="absolute inset-0 rounded-[inherit]"
                style={{
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    padding: `${borderWidth}px`,
                }}
            >
                <div
                    className="absolute aspect-square animate-[spin_8s_linear_infinite]"
                    style={{
                        width: `${size}px`,
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)',
                        background: `conic-gradient(from 0deg, transparent 0 340deg, ${colorFrom} 350deg, ${colorTo} 360deg)`,
                    }}
                />
            </div>
        </div>
    );
}
