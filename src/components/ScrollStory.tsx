"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollStory() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Scene 1: Mountains (0 to 0.33)
    const mntY = useTransform(scrollYProgress, [0, 0.33], ["50%", "-10%"]);
    const mntOpacity = useTransform(scrollYProgress, [0, 0.1, 0.25, 0.33], [0, 1, 1, 0]);

    // Scene 2: Ocean (0.33 to 0.66)
    const oceanY = useTransform(scrollYProgress, [0.33, 0.66], ["50%", "-10%"]);
    const oceanOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.66], [0, 1, 1, 0]);

    // Scene 3: Cities (0.66 to 1)
    const cityY = useTransform(scrollYProgress, [0.66, 1], ["50%", "-10%"]);
    const cityOpacity = useTransform(scrollYProgress, [0.6, 0.75, 0.9, 1], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-black">
            {/* Sticky viewport frame */}
            <div className="sticky top-0 left-0 w-full h-[100vh] overflow-hidden flex items-center justify-center">

                {/* SCENE 1: MOUNTAINS */}
                <motion.div style={{ opacity: mntOpacity }} className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                    <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?w=1920&q=80')" }} />
                    <motion.div style={{ y: mntY }} className="relative z-10 text-center px-6">
                        <span className="text-sm uppercase tracking-[0.5em] text-white/50 mb-4 block">The Ascent</span>
                        <h2 className="text-5xl md:text-7xl font-display font-medium text-white tracking-tighter mix-blend-plus-lighter">
                            Breathe in the Altitude.
                        </h2>
                    </motion.div>
                </motion.div>

                {/* SCENE 2: OCEAN */}
                <motion.div style={{ opacity: oceanOpacity }} className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                    <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1920&q=80')" }} />
                    <motion.div style={{ y: oceanY }} className="relative z-10 text-center px-6">
                        <span className="text-sm uppercase tracking-[0.5em] text-white/50 mb-4 block">The Deep</span>
                        <h2 className="text-5xl md:text-7xl font-display font-medium text-white tracking-tighter mix-blend-plus-lighter">
                            Discover the Horizon.
                        </h2>
                    </motion.div>
                </motion.div>

                {/* SCENE 3: CITIES */}
                <motion.div style={{ opacity: cityOpacity }} className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                    <div className="absolute inset-0 bg-cover bg-center opacity-30 filter contrast-125" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=1920&q=80')" }} />
                    <motion.div style={{ y: cityY }} className="relative z-10 text-center px-6">
                        <span className="text-sm uppercase tracking-[0.5em] text-white/50 mb-4 block">The Pulse</span>
                        <h2 className="text-5xl md:text-7xl font-display font-medium text-white tracking-tighter mix-blend-plus-lighter">
                            Feel the Neon Energy.
                        </h2>
                    </motion.div>
                </motion.div>

            </div>
        </section>
    );
}
