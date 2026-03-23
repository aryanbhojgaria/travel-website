"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingHeroElements() {
    const [mounted, setMounted] = useState(false);

    // Mouse Parallax Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
    const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            // Normalize mouse position between -1 and 1
            const x = (e.clientX / window.innerWidth) * 2 - 1;
            const y = (e.clientY / window.innerHeight) * 2 - 1;
            mouseX.set(x);
            mouseY.set(y);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    // Parallax transforms for different depth layers
    const layer1X = useTransform(smoothX, [-1, 1], [-20, 20]);
    const layer1Y = useTransform(smoothY, [-1, 1], [-20, 20]);

    const layer2X = useTransform(smoothX, [-1, 1], [-40, 40]);
    const layer2Y = useTransform(smoothY, [-1, 1], [-40, 40]);

    const layer3X = useTransform(smoothX, [-1, 1], [-80, 80]);
    const layer3Y = useTransform(smoothY, [-1, 1], [-80, 80]);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
            {/* ─── CLOUDS (Slow floating, pushed by mouse) ─── */}
            <motion.div
                style={{ x: layer1X, y: layer1Y }}
                className="absolute top-1/4 left-10 opacity-30 blur-[2px]"
                animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            >
                <span className="text-6xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]">☁️</span>
            </motion.div>

            <motion.div
                style={{ x: layer2X, y: layer2Y }}
                className="absolute bottom-1/3 right-12 opacity-20 blur-[4px] scale-150"
                animate={{ y: [0, -30, 0] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 1 }}
            >
                <span className="text-8xl filter drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]">☁️</span>
            </motion.div>

            {/* ─── FLOATING TRAVEL CARDS ─── */}
            <motion.div
                style={{ x: layer3X, y: layer3Y }}
                initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: -10, y: [0, -15, 0] }}
                transition={{ opacity: { duration: 1, delay: 2 }, scale: { duration: 1, delay: 2 }, y: { repeat: Infinity, duration: 6, ease: "easeInOut" } }}
                className="absolute top-[20%] right-[15%] w-48 p-3 rounded-2xl glass-strong border border-white/20 shadow-2xl hidden md:block"
            >
                <div className="w-full h-24 rounded-xl bg-cover bg-center mb-3" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80')" }} />
                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-xs text-white/50">Santorini</p>
                        <p className="font-bold text-sm text-white">Greece</p>
                    </div>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full">⭐ 4.9</span>
                </div>
            </motion.div>

            <motion.div
                style={{ x: layer2X, y: layer2Y }}
                initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
                animate={{ opacity: 1, scale: 1, rotate: 5, y: [0, 15, 0] }}
                transition={{ opacity: { duration: 1, delay: 2.5 }, scale: { duration: 1, delay: 2.5 }, y: { repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 } }}
                className="absolute bottom-[20%] left-[10%] w-40 p-3 rounded-2xl glass-strong border border-white/20 shadow-2xl hidden md:block"
            >
                <div className="w-full h-20 rounded-xl bg-cover bg-center mb-3" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80')" }} />
                <p className="font-bold text-sm text-white">Kyoto, Japan</p>
            </motion.div>

            {/* ─── LOCATION PINS & AIRPLANE ─── */}
            <motion.div
                style={{ x: layer3X, y: layer3Y }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{ opacity: { delay: 3 }, scale: { delay: 3, type: "spring" }, y: { repeat: Infinity, duration: 4, ease: "easeInOut" } }}
                className="absolute top-[40%] left-[20%] text-4xl filter drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]"
            >
                📍
            </motion.div>

            <motion.div
                style={{ x: layer2X, y: layer2Y }}
                initial={{ opacity: 0, x: -100, y: 100 }}
                animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
                transition={{ opacity: { delay: 3.5 }, x: { delay: 3.5, type: "spring", stiffness: 50 }, y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 } }}
                className="absolute bottom-[40%] right-[25%] text-5xl filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]"
            >
                ✈️
            </motion.div>
        </div>
    );
}
