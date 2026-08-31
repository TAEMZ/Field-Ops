import React, { useState } from 'react';

/**
 * Illustrated SVG Avatar Component
 * Uses DiceBear Avatar Library (Lorelei / Avataaars) to generate deterministic, modern illustrated profile avatars.
 */
export default function Avatar({ 
    name = 'User', 
    src = null, 
    size = 'md', 
    style = 'lorelei', // 'lorelei' | 'avataaars' | 'thumbs'
    className = '' 
}) {
    const [imgError, setImgError] = useState(false);

    const sizeClasses = {
        sm: 'w-7 h-7',
        md: 'w-9 h-9',
        lg: 'w-11 h-11',
        xl: 'w-14 h-14',
    };

    const safeName = encodeURIComponent(name || 'FieldOpsUser');
    
    // DiceBear Illustrated SVG Avatar Library URL
    const libraryAvatarUrl = `https://api.dicebear.com/7.x/${style}/svg?seed=${safeName}&backgroundColor=090D15,18181B,27272A`;

    const finalSrc = (!imgError && src) ? src : libraryAvatarUrl;

    return (
        <div className={`relative shrink-0 overflow-hidden rounded-xl bg-[#090D15] border border-white/15 shadow-sm ${sizeClasses[size] || sizeClasses.md} ${className}`}>
            <img
                src={finalSrc}
                alt={name}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
                loading="lazy"
            />
        </div>
    );
}
