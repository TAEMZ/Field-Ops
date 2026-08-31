import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

/**
 * Format elapsed seconds into HH:MM:SS
 */
export function formatDuration(seconds = 0) {
    const totalSecs = Math.max(0, Math.floor(seconds));
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

/**
 * Format minutes into readable "X hrs Y mins" or "X mins Y secs"
 */
export function formatHumanReadableTime(totalMinutes = 0) {
    if (!totalMinutes || totalMinutes <= 0) return '0 mins';
    
    const totalSeconds = Math.round(totalMinutes * 60);
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (hrs > 0) {
        return `${hrs} hr${hrs > 1 ? 's' : ''} ${mins} min${mins !== 1 ? 's' : ''}`;
    }
    if (mins > 0) {
        return secs > 0 ? `${mins}m ${secs}s` : `${mins} min${mins !== 1 ? 's' : ''}`;
    }
    return `${secs} sec${secs !== 1 ? 's' : ''}`;
}

export default function LiveTimer({ startedAt, isActive = true, className = '' }) {
    const [elapsed, setElapsed] = useState(() => {
        if (!startedAt) return 0;
        return Math.max(0, (Date.now() - new Date(startedAt).getTime()) / 1000);
    });

    useEffect(() => {
        if (!isActive || !startedAt) return;

        const interval = setInterval(() => {
            const secs = Math.max(0, (Date.now() - new Date(startedAt).getTime()) / 1000);
            setElapsed(secs);
        }, 1000);

        return () => clearInterval(interval);
    }, [startedAt, isActive]);

    if (!startedAt) return <span>00:00:00</span>;

    return (
        <div className={`inline-flex items-center gap-1.5 font-mono font-bold ${className}`}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span>{formatDuration(elapsed)}</span>
        </div>
    );
}
