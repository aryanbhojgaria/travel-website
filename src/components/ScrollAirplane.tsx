"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollAirplane() {
    const { scrollYProgress } = useScroll();

    // Smooth the scroll progress so it doesn't jump instantly
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Map the scroll progress [0, 1] to the height of the screen to move the plane
    // We start a bit below the top and end a bit above the bottom
    const yTransform = useTransform(smoothProgress, [0, 1], ["5vh", "85vh"]);

    // Map progress to the dashed line fill
    const pathLength = useTransform(smoothProgress, [0, 1], [0, 1]);

    return (
        <div className="fixed right-4 md:right-8 top-0 bottom-0 w-8 pointer-events-none z-[90] hidden md:block">
            {/* The dashed line route */}
            <div className="absolute left-1/2 -translate-x-1/2 w-[2px] h-full top-0 bottom-0 opacity-20">
                <svg width="2" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <line x1="1" y1="0" x2="1" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6 6" />
                </svg>
            </div>

            {/* The filled solid line trailing the plane */}
            <div className="absolute left-1/2 -translate-x-1/2 w-[2px] h-full top-0 bottom-0 opacity-80">
                <svg width="2" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <motion.line
                        x1="1" y1="0" x2="1" y2="100%"
                        stroke="url(#gradientMain)"
                        strokeWidth="2"
                        strokeDasharray="1 0"
                        style={{ pathLength, strokeDashoffset: 0 }}
                    />
                    <defs>
                        <linearGradient id="gradientMain" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            {/* The Airplane Object itself */}
            <motion.div
                className="absolute left-[3px] -translate-x-1/2 text-2xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                style={{ y: yTransform }}
            >
                {/* Rotate the plane downward slightly to look like it's flying. Rotate it along the Z axis (flat to screen) */}
                <motion.div
                    animate={{ rotate: 180 }}
                    className="mt-[-12px]" // Offset so the nose centers on the line
                >
                    ✈️
                </motion.div>
            </motion.div>
        </div>
    );
}
