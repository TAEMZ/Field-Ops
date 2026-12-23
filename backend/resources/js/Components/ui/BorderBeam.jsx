import React from 'react';
import { motion } from 'framer-motion';

/**
 * Magic UI BorderBeam Component (adapted for React + JSX + Framer Motion)
 * Renders an animated light beam that accurately follows the rounded perimeter of its container.
 */
export default function BorderBeam({
    className = '',
    size = 120,
    duration = 7,
    delay = 0,
    borderWidth = 1,
    colorFrom = 'rgba(148, 163, 184, 0.7)',
    colorTo = 'rgba(34, 211, 238, 0.85)',
    reverse = false,
}) {
    return (
        <div
            className={`pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)] ${className}`}
            style={{
                borderWidth: `${borderWidth}px`,
            }}
        >
            <motion.div
                className="absolute aspect-square"
                style={{
                    width: size,
                    offsetPath: `rect(0 auto auto 0 round ${size}px)`,
                    background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
                }}
                initial={{ offsetDistance: reverse ? '100%' : '0%' }}
                animate={{
                    offsetDistance: reverse ? ['100%', '0%'] : ['0%', '100%'],
                }}
                transition={{
                    repeat: Infinity,
                    ease: 'linear',
                    duration,
                    delay: -delay,
                }}
            />
        </div>
    );
}
