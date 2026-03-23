"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function HeroBackground() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {/* Dark Loading Overlay (Fades out after 1.5s) */}
            <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute inset-0 bg-[#000000] z-[50] flex flex-col items-center justify-center"
            >
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-16 h-16 border-t-2 border-r-2 border-white rounded-full animate-spin"
                />
            </motion.div>

            {/* Glowing Particles (Subtle stars/dust) */}
            <div className="absolute inset-0 opacity-40 mix-blend-screen">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_2px_rgba(255,255,255,0.8)]"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: Math.random() * window.innerHeight,
                            opacity: Math.random(),
                            scale: Math.random() * 0.5 + 0.5,
                        }}
                        animate={{
                            y: [null, Math.random() * -100],
                            opacity: [null, Math.random(), 0],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                ))}
            </div>

            {/* Rotating Globe Illustration Layer */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.15, scale: 1 }}
                transition={{ duration: 2, delay: 1, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20"
            >
                {/* SVG implementation of a wireframe globe spinning */}
                <motion.svg
                    animate={{ rotate: 360 }}
                    transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
                    viewBox="0 0 100 100"
                    className="w-full h-full text-white"
                >
                    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <ellipse cx="50" cy="50" rx="20" ry="48" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <ellipse cx="50" cy="50" rx="40" ry="48" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="12" y1="20" x2="88" y2="20" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="12" y1="80" x2="88" y2="80" stroke="currentColor" strokeWidth="0.5" />
                </motion.svg>
            </motion.div>

            {/* Animated Flight Routes over the globe */}
            <svg className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0px 0px 8px rgba(255,255,255,0.5))" }}>
                {/* Route 1 */}
                <motion.path
                    d="M 200,600 Q 500,200 800,400"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="1 1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.3 }}
                    transition={{ duration: 3, delay: 2, ease: "easeInOut" }}
                />
                <motion.circle
                    r="4" fill="#ffffff"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5 }}
                >
                    <animateMotion dur="3s" begin="2s" fill="freeze" path="M 200,600 Q 500,200 800,400" />
                </motion.circle>

                {/* Route 2 */}
                <motion.path
                    d="M 1200,700 Q 900,400 1000,200"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="1 1"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.3 }}
                    transition={{ duration: 2.5, delay: 2.5, ease: "easeInOut" }}
                />
            </svg>

            {/* Dark Gradient Overlay to blend sharp edges */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-[#000000] z-10" />
        </div>
    );
}
