import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

/**
 * Cult UI inspired Expandable Card Component
 * Smooth disclosure card with collapsed summary and animated expanded details.
 */
export default function ExpandableCard({
    title,
    subtitle,
    badge,
    badgeColor = 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    icon: Icon,
    children,
    defaultExpanded = false,
    className = "",
    actionButton,
    footer
}) {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    return (
        <div 
            className={`bg-[#111827]/90 border border-white/10 hover:border-white/20 rounded-2xl transition-all duration-300 overflow-hidden shadow-sm ${
                isExpanded ? 'ring-1 ring-blue-500/30 shadow-lg shadow-black/40' : ''
            } ${className}`}
        >
            {/* Header / Summary View */}
            <div 
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-5 flex items-center justify-between gap-4 cursor-pointer select-none hover:bg-white/[0.02] transition-colors"
            >
                <div className="flex items-center gap-3.5 min-w-0">
                    {Icon && (
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 shrink-0">
                            <Icon className="w-5 h-5" />
                        </div>
                    )}
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-0.5">
                            <h3 className="text-sm font-bold text-white truncate">{title}</h3>
                            {badge && (
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize ${badgeColor}`}>
                                    {badge}
                                </span>
                            )}
                        </div>
                        {subtitle && (
                            <p className="text-xs text-gray-400 truncate">{subtitle}</p>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    {actionButton && (
                        <div onClick={(e) => e.stopPropagation()}>
                            {actionButton}
                        </div>
                    )}
                    <button 
                        type="button"
                        aria-label={isExpanded ? "Collapse" : "Expand"}
                        className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-transform duration-300"
                    >
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-blue-400' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Expandable Content Area */}
            <div 
                className={`grid transition-all duration-300 ease-in-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden">
                    <div className="p-5 pt-0 border-t border-white/5 space-y-4">
                        <div className="pt-4 text-xs text-gray-300 leading-relaxed">
                            {children}
                        </div>

                        {footer && (
                            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                                {footer}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
