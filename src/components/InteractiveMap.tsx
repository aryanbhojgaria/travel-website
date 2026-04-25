"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const LOCATIONS = [
    { id: "tokyo", name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, emoji: "🇯🇵", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80" },
    { id: "paris", name: "Paris", country: "France", lat: 48.8566, lng: 2.3522, emoji: "🇫🇷", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80" },
    { id: "bali", name: "Bali", country: "Indonesia", lat: -8.3405, lng: 115.092, emoji: "🇮🇩", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80" },
    { id: "dubai", name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, emoji: "🇦🇪", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80" },
    { id: "newyork", name: "New York", country: "USA", lat: 40.7128, lng: -74.006, emoji: "🇺🇸", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80" },
    { id: "santorini", name: "Santorini", country: "Greece", lat: 36.3932, lng: 25.4615, emoji: "🇬🇷", image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80" },
    { id: "istanbul", name: "Istanbul", country: "Turkey", lat: 41.0082, lng: 28.9784, emoji: "🇹🇷", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&q=80" },
    { id: "london", name: "London", country: "UK", lat: 51.5074, lng: -0.1278, emoji: "🇬🇧", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80" },
    { id: "sydney", name: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, emoji: "🇦🇺", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&q=80" },
    { id: "bangkok", name: "Bangkok", country: "Thailand", lat: 13.7563, lng: 100.5018, emoji: "🇹🇭", image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80" },
    { id: "maldives", name: "Maldives", country: "Maldives", lat: 3.2028, lng: 73.2207, emoji: "🇲🇻", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80" },
    { id: "cancun", name: "Cancún", country: "Mexico", lat: 21.1619, lng: -86.8515, emoji: "🇲🇽", image: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=600&q=80" },
    { id: "mumbai", name: "Mumbai", country: "India", lat: 19.076, lng: 72.8777, emoji: "🇮🇳", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80" },
    { id: "jaipur", name: "Jaipur", country: "India", lat: 26.9124, lng: 75.7873, emoji: "🇮🇳", image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&q=80" },
    { id: "goa", name: "Goa", country: "India", lat: 15.2993, lng: 74.124, emoji: "🇮🇳", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80" },
    { id: "capetown", name: "Cape Town", country: "South Africa", lat: -33.9249, lng: 18.4241, emoji: "🇿🇦", image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80" },
    { id: "marrakech", name: "Marrakech", country: "Morocco", lat: 31.6295, lng: -7.9811, emoji: "🇲🇦", image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=600&q=80" },
    { id: "nairobi", name: "Nairobi", country: "Kenya", lat: -1.2921, lng: 36.8219, emoji: "🇰🇪", image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=600&q=80" },
    { id: "rome", name: "Rome", country: "Italy", lat: 41.9028, lng: 12.4964, emoji: "🇮🇹", image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80" },
    { id: "reykjavik", name: "Reykjavik", country: "Iceland", lat: 64.1466, lng: -21.9426, emoji: "🇮🇸", image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=600&q=80" },
];

const toXY = (lat: number, lng: number) => ({
    x: ((lng + 180) / 360) * 900,
    y: ((90 - lat) / 180) * 450,
});

export default function InteractiveMap() {
    const [selected, setSelected] = useState<string | null>(null);
    const selectedLoc = LOCATIONS.find((l) => l.id === selected) || null;

    return (
        <section className="py-32 px-6 relative bg-black overflow-hidden border-t border-white/5">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto text-center mb-16 relative z-10">
                <span className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4 block">Global Explorer</span>
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-4 tracking-tight">
                    Where to Next?
                </h2>
                <p className="text-white/50 text-lg max-w-xl mx-auto font-light">
                    Interact with the map to discover premium destinations and plan your next journey.
                </p>
            </div>

            <div className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden glass-strong border border-white/10 shadow-2xl">
                {/* Top bar — same as world-map page */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                    <div className="px-3 py-1.5 rounded-full glass text-xs text-slate-400 backdrop-blur-xl border border-white/10">
                        {selectedLoc ? `📍 ${selectedLoc.name}, ${selectedLoc.country}` : "🌍 Click a pin to explore"}
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] text-white/30 uppercase tracking-wider">{LOCATIONS.length} destinations</span>
                        <div className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                    </div>
                </div>

                {/* Map — exact same as world-map page */}
                <div className="relative w-full" style={{ aspectRatio: "2/1" }}>
                    {/* Real world map image background */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute inset-0" style={{
                            backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')",
                            backgroundSize: "92% auto",
                            backgroundPosition: "center 55%",
                            backgroundRepeat: "no-repeat",
                            filter: "invert(1) brightness(0.35) sepia(1) hue-rotate(180deg) saturate(3)",
                            opacity: 0.6,
                        }} />
                        <div className="absolute inset-0 bg-gradient-to-b from-sky-900/10 via-transparent to-cyan-900/10 mix-blend-overlay" />
                    </div>

                    {/* SVG overlay for pins, arcs, grid */}
                    <svg viewBox="0 0 900 450" className="absolute inset-0 w-full h-full" style={{ filter: "drop-shadow(0 0 20px rgba(56,189,248,0.1))" }}>
                        <defs>
                            <radialGradient id="lp-pinGlow" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="rgba(56,189,248,0.8)" />
                                <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                            </radialGradient>
                            <radialGradient id="lp-pinGlowActive" cx="50%" cy="50%" r="50%">
                                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                                <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                            </radialGradient>
                            <filter id="lp-glow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                        </defs>

                        {/* Subtle grid */}
                        <g stroke="rgba(56,189,248,0.03)" strokeWidth="0.5">
                            {Array.from({ length: 9 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 50} x2="900" y2={i * 50} />)}
                            {Array.from({ length: 18 }, (_, i) => <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" />)}
                        </g>

                        {/* Flight arcs when selected */}
                        {selected && LOCATIONS.map((loc) => {
                            if (loc.id === selected) return null;
                            const from = toXY(LOCATIONS.find(l => l.id === selected)!.lat, LOCATIONS.find(l => l.id === selected)!.lng);
                            const to = toXY(loc.lat, loc.lng);
                            const midX = (from.x + to.x) / 2;
                            const midY = Math.min(from.y, to.y) - 50;
                            return (
                                <path key={`arc-${loc.id}`} d={`M${from.x},${from.y} Q${midX},${midY} ${to.x},${to.y}`}
                                    fill="none" stroke="rgba(56,189,248,0.25)" strokeWidth="1.5" strokeDasharray="6,4">
                                    <animate attributeName="stroke-dashoffset" values="0;-20" dur="1.5s" repeatCount="indefinite" />
                                </path>
                            );
                        })}

                        {/* Pins */}
                        {LOCATIONS.map((loc) => {
                            const { x, y } = toXY(loc.lat, loc.lng);
                            const isSelected = selected === loc.id;
                            return (
                                <g key={loc.id} onClick={() => setSelected(isSelected ? null : loc.id)} className="cursor-pointer" filter={isSelected ? "url(#lp-glow)" : undefined}>
                                    <circle cx={x} cy={y} r="22" fill={isSelected ? "url(#lp-pinGlowActive)" : "url(#lp-pinGlow)"} opacity={isSelected ? 0.6 : 0.3}>
                                        <animate attributeName="r" values="18;26;18" dur="3s" repeatCount="indefinite" />
                                        <animate attributeName="opacity" values={isSelected ? "0.6;0.2;0.6" : "0.3;0.1;0.3"} dur="3s" repeatCount="indefinite" />
                                    </circle>
                                    <circle cx={x} cy={y} r={isSelected ? 6 : 4} fill={isSelected ? "#ffffff" : "#38bdf8"} stroke={isSelected ? "#38bdf8" : "rgba(255,255,255,0.6)"} strokeWidth="2">
                                        <animate attributeName="r" values={isSelected ? "5;7;5" : "3.5;5;3.5"} dur="2.5s" repeatCount="indefinite" />
                                    </circle>
                                    <text x={x} y={y - 16} textAnchor="middle" fill={isSelected ? "#ffffff" : "rgba(255,255,255,0.8)"} fontSize="10" fontWeight="600" letterSpacing="0.5" className="pointer-events-none select-none" style={{ textShadow: "0 2px 6px rgba(0,0,0,0.9)" }}>{loc.name}</text>
                                </g>
                            );
                        })}
                    </svg>
                </div>

                {/* Destination Card */}
                <AnimatePresence>
                    {selectedLoc && (
                        <motion.div
                            key={selectedLoc.id}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="absolute bottom-6 right-6 w-72 rounded-2xl overflow-hidden glass-strong border border-white/15 shadow-2xl z-30"
                        >
                            <div className="relative h-36 overflow-hidden">
                                <motion.div
                                    key={selectedLoc.image}
                                    initial={{ scale: 1.1, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ duration: 0.6 }}
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url('${selectedLoc.image}')` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                                <button
                                    onClick={(e) => { e.stopPropagation(); setSelected(null); }}
                                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 backdrop-blur-md text-white/70 hover:text-white flex items-center justify-center text-sm border border-white/10 transition-all"
                                >✕</button>
                            </div>
                            <div className="p-4 space-y-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-base">{selectedLoc.emoji}</span>
                                    <h3 className="text-lg font-display font-bold text-white">{selectedLoc.name}</h3>
                                </div>
                                <p className="text-white/40 text-xs">📍 {selectedLoc.country}</p>
                                <Link href="/world-map">
                                    <button className="w-full py-2.5 bg-white text-black text-sm font-semibold rounded-xl hover:bg-white/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all">
                                        Explore Destination →
                                    </button>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
