import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function CharacterV1({ char, index, centerIndex, scrollYProgress, isGradient = false }) {
    const isSpace = char === ' ';
    const distanceFromCenter = index - centerIndex;

    const x = useTransform(
        scrollYProgress,
        [0, 0.5],
        [0, distanceFromCenter * 8]
    );
    const rotateX = useTransform(
        scrollYProgress,
        [0, 0.5],
        [0, distanceFromCenter * 6]
    );
    const scale = useTransform(
        scrollYProgress,
        [0, 0.5],
        [1, 0.96]
    );
    const opacity = useTransform(
        scrollYProgress,
        [0, 0.7, 1],
        [1, 0.95, 0.6]
    );

    return (
        <motion.span
            className={`inline-block ${isSpace ? 'w-2 sm:w-3' : ''} ${
                isGradient 
                    ? 'bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent' 
                    : 'text-[#F5F7FA]'
            }`}
            style={{
                x,
                rotateX,
                scale,
                opacity,
                transformOrigin: 'center center',
            }}
        >
            {char}
        </motion.span>
    );
}

function AnimatedLine({ text, scrollYProgress, isGradient = false }) {
    const chars = text.split('');
    const centerIndex = Math.floor(chars.length / 2);
    const words = text.split(' ');
    let runningIndex = 0;

    return (
        <div className="flex flex-wrap items-center gap-x-[0.26em]">
            {words.map((word, wordIdx) => {
                const startIndex = runningIndex;
                runningIndex += word.length + 1;
                return (
                    <span key={`w-${wordIdx}`} className="inline-flex whitespace-nowrap">
                        {word.split('').map((char, charIdx) => (
                            <CharacterV1
                                key={`c-${wordIdx}-${charIdx}`}
                                char={char}
                                index={startIndex + charIdx}
                                centerIndex={centerIndex}
                                scrollYProgress={scrollYProgress}
                                isGradient={isGradient}
                            />
                        ))}
                    </span>
                );
            })}
        </div>
    );
}

export default function HeroKineticScroll({ className = '' }) {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const line1 = 'The Operating System for';
    const line2 = 'Trade Contractors';
    const line3 = '& Fleet Operations';

    return (
        <div ref={containerRef} className={`relative max-w-xl select-none ${className}`}>
            <div 
                className="font-black tracking-tight leading-[1.12] text-3xl sm:text-5xl lg:text-[3.1rem]"
                style={{ perspective: '600px' }}
            >
                {/* Line 1 */}
                <AnimatedLine text={line1} scrollYProgress={scrollYProgress} isGradient={false} />

            {/* Line 2 with subtle titanium gradient */}
                <div className="my-1 sm:my-1.5">
                    <AnimatedLine text={line2} scrollYProgress={scrollYProgress} isGradient={true} />
                </div>

                {/* Line 3 */}
                <div className="text-slate-100">
                    <AnimatedLine text={line3} scrollYProgress={scrollYProgress} isGradient={false} />
                </div>
            </div>

            {/* Sub-headline */}
            <p className="mt-6 text-[15px] text-slate-400 max-w-md leading-relaxed font-normal tracking-[-0.01em]">
                Bring your crew, assets, and workflow together in one platform. Work smarter, stay compliant, and get more done every day.
            </p>
        </div>
    );
}
