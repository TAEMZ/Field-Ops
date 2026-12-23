import React, { useCallback, useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

/**
 * Magic UI MagicCard Component (adapted for React + JSX + Framer Motion)
 * Subtle cursor-tracking radial spotlight for enterprise SaaS cards and panels.
 */
export default function MagicCard({
    children,
    className = '',
    gradientSize = 260,
    gradientColor = 'rgba(148, 163, 184, 0.08)',
    gradientOpacity = 1,
    style = {},
    onMouseEnter,
    onMouseLeave,
    onClick,
}) {
    const mouseX = useMotionValue(-gradientSize);
    const mouseY = useMotionValue(-gradientSize);

    const handleReset = useCallback(() => {
        mouseX.set(-gradientSize);
        mouseY.set(-gradientSize);
    }, [gradientSize, mouseX, mouseY]);

    const handlePointerMove = useCallback(
        (e) => {
            const { left, top } = e.currentTarget.getBoundingClientRect();
            mouseX.set(e.clientX - left);
            mouseY.set(e.clientY - top);
        },
        [mouseX, mouseY]
    );

    useEffect(() => {
        handleReset();
    }, [handleReset]);

    const background = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 75%)`;

    return (
        <div
            className={`relative overflow-hidden ${className}`}
            style={style}
            onPointerMove={handlePointerMove}
            onPointerLeave={(e) => {
                handleReset();
                if (onMouseLeave) onMouseLeave(e);
            }}
            onPointerEnter={onMouseEnter}
            onClick={onClick}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300"
                style={{
                    background,
                    opacity: gradientOpacity,
                }}
            />
            {children}
        </div>
    );
}
