"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOCATIONS = [
    { id: "new-york", name: "New York", country: "USA", x: "28%", y: "40%", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80" },
    { id: "paris", name: "Paris", country: "France", x: "48%", y: "35%", image: "https://images.unsplash.com/photo-1502602898657-3e9076113854?w=800&q=80" },
    { id: "kyoto", name: "Kyoto", country: "Japan", x: "82%", y: "45%", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80" },
    { id: "sydney", name: "Sydney", country: "Australia", x: "88%", y: "75%", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80" }
];

export default function InteractiveMap() {
    const [selected, setSelected] = useState<typeof LOCATIONS[0] | null>(null);
    const [flying, setFlying] = useState(false);

    const handleSelect = (loc: typeof LOCATIONS[0]) => {
        if (selected?.id === loc.id) return;
        setFlying(true);
        // Start from New York if no previous, else previous location
        setTimeout(() => {
            setSelected(loc);
            setFlying(false);
        }, 1500); // Wait for flight animation
    };

    return (
        <section className="py-32 px-6 relative bg-black overflow-hidden border-t border-white/5">
            <div className="max-w-6xl mx-auto text-center mb-16 relative z-10">
                <span className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4 block">Global Explorer</span>
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-4 tracking-tight">
                    Where to Next?
                </h2>
                <p className="text-white/50 text-lg max-w-xl mx-auto font-light">
                    Interact with the map to discover premium destinations and plan your next journey.
                </p>
            </div>

            <div className="relative w-full max-w-5xl mx-auto h-[600px] bg-white/5 border border-white/10 rounded-3xl overflow-hidden glass shadow-2xl">
                {/* SVG Silhouette World Map */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')",
                    backgroundSize: '80%',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    filter: "invert(1) drop-shadow(0 0 10px rgba(255,255,255,0.5))"
                }} />

                {/* Location Pins */}
                {LOCATIONS.map((loc) => (
                    <div
                        key={loc.id}
                        className="absolute group z-20 cursor-pointer"
                        style={{ left: loc.x, top: loc.y, transform: "translate(-50%, -50%)" }}
                        onClick={() => handleSelect(loc)}
                    >
                        {/* Pulse Ring */}
                        <div className="absolute inset-0 rounded-full w-8 h-8 -left-3 -top-3 bg-blue-500/20 animate-ping" />

                        {/* Pin Dot */}
                        <motion.div
                            whileHover={{ scale: 1.5 }}
                            className={`relative w-4 h-4 rounded-full border-2 border-white transition-colors duration-300 shadow-[0_0_10px_#fff] ${selected?.id === loc.id ? 'bg-primary scale-125' : 'bg-transparent group-hover:bg-white/50'}`}
                        />

                        {/* Hover Tooltip */}
                        <div className="absolute top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 text-white text-sm pointer-events-none">
                            {loc.name}
                        </div>
                    </div>
                ))}

                {/* SVG Flight Path Tracing */}
                {flying && selected && (
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                        <motion.path
                            d={`M ${parseFloat(selected.x) * 10},${parseFloat(selected.y) * 6} Q 500,200 ${parseFloat(selected.x) * 10 + 20},${parseFloat(selected.y) * 6 + 20}`} // Simplified curve simulation, would calculate exact SVG coordinates for true curves based on ref positions
                            fill="none"
                            stroke="rgba(255,255,255,0.8)"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                        />
                    </svg>
                )}

                {/* Destination Detail Card Reveal */}
                <AnimatePresence>
                    {selected && !flying && (
                        <motion.div
                            initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
                            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                            exit={{ opacity: 0, rotateY: -90, scale: 0.8 }}
                            transition={{ type: "spring", stiffness: 200, damping: 20 }}
                            className="absolute bottom-8 right-8 w-72 rounded-2xl overflow-hidden glass-strong border border-white/20 shadow-2xl z-30"
                            style={{ perspective: 1000 }}
                        >
                            <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url('${selected.image}')` }} />
                            <div className="p-5 bg-black/80 backdrop-blur-xl">
                                <h3 className="text-xl font-display text-white mb-1">{selected.name}</h3>
                                <p className="text-white/50 text-sm mb-4">{selected.country}</p>
                                <button className="w-full py-2 bg-white text-black text-sm font-medium rounded-lg hover:bg-white/90 transition-colors">
                                    Start Planning
                                </button>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); setSelected(null); }}
                                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black transition-colors"
                            >
                                ✕
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
