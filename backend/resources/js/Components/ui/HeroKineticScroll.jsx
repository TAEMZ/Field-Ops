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
                    ? 'bg-gradient-to-r from-[#BEF264] via-[#22D3EE] to-[#38BDF8] bg-clip-text text-transparent' 
                    : 'text-white'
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

export default function HeroKineticScroll({ className = '' }) {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const line1 = 'The Operating System for';
    const line2 = 'Trade Contractors';
    const line3 = '& Fleet Operations';

    const chars1 = line1.split('');
    const chars2 = line2.split('');
    const chars3 = line3.split('');

    const center1 = Math.floor(chars1.length / 2);
    const center2 = Math.floor(chars2.length / 2);
    const center3 = Math.floor(chars3.length / 2);

    return (
        <div ref={containerRef} className={`relative max-w-xl select-none ${className}`}>
            <div 
                className="font-black tracking-tight leading-[1.12] text-3xl sm:text-5xl lg:text-[3.25rem]"
                style={{ perspective: '600px' }}
            >
                {/* Line 1 */}
                <div className="flex flex-wrap items-center">
                    {chars1.map((char, index) => (
                        <CharacterV1
                            key={`c1-${index}`}
                            char={char}
                            index={index}
                            centerIndex={center1}
                            scrollYProgress={scrollYProgress}
                            isGradient={false}
                        />
                    ))}
                </div>

                {/* Line 2 with Lime-to-Cyan gradient */}
                <div className="flex flex-wrap items-center my-1 sm:my-1.5">
                    {chars2.map((char, index) => (
                        <CharacterV1
                            key={`c2-${index}`}
                            char={char}
                            index={index}
                            centerIndex={center2}
                            scrollYProgress={scrollYProgress}
                            isGradient={true}
                        />
                    ))}
                </div>

                {/* Line 3 */}
                <div className="flex flex-wrap items-center text-slate-100">
                    {chars3.map((char, index) => (
                        <CharacterV1
                            key={`c3-${index}`}
                            char={char}
                            index={index}
                            centerIndex={center3}
                            scrollYProgress={scrollYProgress}
                            isGradient={false}
                        />
                    ))}
                </div>
            </div>

            {/* Sub-headline */}
            <p className="mt-6 text-sm sm:text-base text-gray-300 max-w-lg leading-relaxed font-normal">
                Bring your crew, assets, and workflow together in one platform. Work smarter, stay compliant, and get more done every day.
            </p>
        </div>
    );
}
