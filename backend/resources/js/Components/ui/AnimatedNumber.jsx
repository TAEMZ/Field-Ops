import React, { useEffect, useState } from 'react';

/**
 * Cult UI AnimatedNumber Component
 * Smoothly rolls up from 0 to the target number like a digital odometer.
 */
export default function AnimatedNumber({ 
    value = 0, 
    duration = 1000, 
    prefix = '', 
    suffix = '',
    decimals = 0,
    className = "" 
}) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        let startTime = null;
        const startValue = displayValue;
        const targetValue = Number(value) || 0;

        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            // Ease out quad
            const easeProgress = 1 - (1 - progress) * (1 - progress);
            const current = startValue + (targetValue - startValue) * easeProgress;
            
            setDisplayValue(current);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [value, duration]);

    return (
        <span className={className}>
            {prefix}
            {displayValue.toLocaleString('en-US', {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals,
            })}
            {suffix}
        </span>
    );
}
