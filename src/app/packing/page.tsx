"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const packingData: Record<string, Record<string, string[]>> = {
    "Japan": {
        "Winter": ["Heavy jacket", "Gloves", "Thermal wear", "Travel adapter", "Power bank", "Portable WiFi", "Medicines", "Comfortable walking shoes", "Scarf", "Umbrella"],
        "Summer": ["Light clothes", "Sunscreen", "Sunglasses", "Comfortable sneakers", "Foldable bag", "Water bottle", "Travel adapter", "Camera", "Rain jacket"],
        "Rainy": ["Waterproof jacket", "Umbrella", "Quick-dry clothes", "Waterproof bag", "Rubber shoes", "Ziplock bags", "Towel"],
    },
    "Thailand": {
        "Winter": ["Light jacket", "Comfortable clothes", "Sunscreen", "Mosquito repellent", "Flip flops", "Swim wear", "Sunglasses"],
        "Summer": ["Light clothes", "Sunglasses", "Sunscreen", "Flip flops", "Mosquito repellent", "Waterproof bag", "Swim wear", "Hat", "Aloe vera gel"],
        "Rainy": ["Rain poncho", "Quick-dry clothes", "Waterproof sandals", "Umbrella", "Dry bag", "Mosquito repellent"],
    },
    "Switzerland": {
        "Winter": ["Heavy winter coat", "Snow boots", "Thermal layers", "Gloves", "Beanie", "Neck warmer", "Hand warmers", "Ski gear", "Sunglasses"],
        "Summer": ["Hiking boots", "Layers", "Light jacket", "Sunscreen", "Water bottle", "Camera", "Backpack", "Comfortable walking shoes"],
        "Rainy": ["Waterproof jacket", "Hiking boots", "Quick-dry pants", "Umbrella", "Wool socks", "Backpack rain cover"],
    },
    "Maldives": {
        "Winter": ["Swim wear", "Reef-safe sunscreen", "Light cotton clothes", "Flip flops", "Underwater camera", "Snorkel gear", "Beach hat"],
        "Summer": ["Swim wear", "High SPF sunscreen", "Sunglasses", "Light sarong", "Water shoes", "Aloe vera", "Light evening wear"],
        "Rainy": ["Light rain jacket", "Quick-dry clothes", "Waterproof phone pouch", "Indoor games", "Books"],
    },
    "Iceland": {
        "Winter": ["Heavy arctic jacket", "Thermal base layers", "Waterproof pants", "Snow boots", "Hand warmers", "Headlamp", "Camera with tripod", "Wool socks", "Balaclava"],
        "Summer": ["Layered clothing", "Waterproof jacket", "Hiking boots", "Sunglasses", "Sunscreen", "Moisture-wicking clothes", "Swimming suit (hot springs)"],
        "Rainy": ["Full waterproof gear", "Gaiters", "Waterproof backpack", "Extra wool socks", "Quick-dry everything"],
    },
};

const travelTypes = ["Beach", "Adventure", "City", "Hiking", "Luxury"];
const countries = Object.keys(packingData);
const seasons = ["Summer", "Winter", "Rainy"];

export default function PackingPage() {
    const [country, setCountry] = useState("Japan");
    const [season, setSeason] = useState("Winter");
    const [travelType, setTravelType] = useState("City");
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
    const [animatingItems, setAnimatingItems] = useState<{ id: string, name: string }[]>([]);

    const items = packingData[country]?.[season] || [];
    const progress = items.length ? Math.round((checkedItems.size / items.length) * 100) : 0;

    const toggleItem = (item: string) => {
        setCheckedItems((prev) => {
            const next = new Set(prev);
            if (!next.has(item)) {
                next.add(item);
                const id = Date.now().toString() + Math.random();
                setAnimatingItems((curr) => [...curr, { id, name: item }]);
                setTimeout(() => {
                    setAnimatingItems((curr) => curr.filter((i) => i.id !== id));
                }, 800);
            } else {
                next.delete(item);
            }
            return next;
        });
    };

    const resetChecked = () => setCheckedItems(new Set());

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Smart Packing</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Pack Like a <span className="gradient-text">Pro</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">AI-powered packing suggestions based on your destination, weather, and travel style.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Controls */}
                    <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div className="glass-strong rounded-2xl p-6 space-y-5">
                            <div>
                                <label className="text-sm text-slate-400 block mb-2">Destination</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {countries.map((c) => (
                                        <button key={c} onClick={() => { setCountry(c); resetChecked(); }}
                                            className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${country === c ? "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "glass text-slate-400 hover:text-white hover:bg-white/10"}`}>{c}</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-sm text-slate-400 block mb-2">Season</label>
                                <div className="flex gap-2">
                                    {seasons.map((s) => (
                                        <button key={s} onClick={() => { setSeason(s); resetChecked(); }}
                                            className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition-all ${season === s ? "bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "glass text-slate-400 hover:text-white hover:bg-white/10"}`}>{s}</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-sm text-slate-400 block mb-2">Travel Type</label>
                                <div className="flex flex-wrap gap-2">
                                    {travelTypes.map((t) => (
                                        <button key={t} onClick={() => setTravelType(t)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${travelType === t ? "bg-accent/20 text-accent border border-accent/30 shadow-[0_0_15px_rgba(167,139,250,0.3)]" : "glass text-slate-400 hover:text-white hover:bg-white/10"}`}>{t}</button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Weather indicator */}
                        <div className="glass rounded-2xl p-6 text-center shadow-lg relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <p className="text-4xl mb-2 animate-bounce-slow">{season === "Winter" ? "❄️" : season === "Summer" ? "☀️" : "🌧️"}</p>
                            <p className="text-white font-semibold relative z-10">{country} — {season}</p>
                            <p className="text-slate-500 text-sm relative z-10">{season === "Winter" ? "Cold, pack warm" : season === "Summer" ? "Hot, pack light" : "Wet, pack waterproof"}</p>
                        </div>
                    </motion.div>

                    {/* Packing list */}
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="lg:col-span-2 space-y-6">
                        {/* Progress */}
                        <div className="glass-strong rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full mix-blend-screen filter blur-[80px] pointer-events-none" />
                            <div className="flex items-center justify-between mb-3 relative z-10">
                                <h2 className="text-lg font-display font-bold text-white">Packing Progress</h2>
                                <span className="text-primary font-bold text-2xl drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">{progress}%</span>
                            </div>
                            <div className="h-4 rounded-full bg-white/5 overflow-hidden mb-4 border border-white/10 relative z-10">
                                <motion.div animate={{ width: `${progress}%` }} transition={{ type: "spring", stiffness: 50, damping: 15 }}
                                    className="h-full bg-gradient-to-r from-primary via-blue-400 to-accent rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
                            </div>

                            {/* Suitcase visualization */}
                            <div className="flex items-center justify-center py-8 relative">
                                <motion.div
                                    animate={progress === 100 ? { scale: [1, 1.1, 0.95, 1.05, 1], rotate: [0, -5, 5, -2, 0] } : {}}
                                    transition={{ duration: 0.8, ease: "easeInOut" }}
                                    className={`relative w-40 h-32 glass rounded-2xl overflow-hidden border transition-all duration-500 flex flex-col items-center justify-end pb-2 ${progress === 100 ? 'border-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.4)]' : 'border-white/20 shadow-2xl'}`}
                                >
                                    {/* Handle */}
                                    <div className="absolute -top-4 w-16 h-6 border-4 border-white/20 border-b-0 rounded-t-lg" />

                                    <motion.div animate={{ height: `${progress}%` }} transition={{ type: "spring", stiffness: 50 }}
                                        className={`absolute bottom-0 left-0 right-0 ${progress === 100 ? 'bg-gradient-to-t from-emerald-600/60 to-emerald-400/40' : 'bg-gradient-to-t from-primary/40 to-accent/20'} rounded-b-xl backdrop-blur-md`} />

                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <motion.span animate={{ scale: progress === 100 ? 1.2 : 1 }} className="text-5xl filter drop-shadow-xl">🧳</motion.span>
                                    </div>

                                    {/* Animated Dropping Items */}
                                    <AnimatePresence>
                                        {animatingItems.map((item) => (
                                            <motion.div
                                                key={item.id}
                                                initial={{ opacity: 0, y: -150, scale: 0.5, rotate: -20 }}
                                                animate={{ opacity: [1, 1, 0], y: 10, scale: 1, rotate: 0 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.8, ease: "easeIn" }}
                                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black px-3 py-1 rounded-full text-xs font-bold shadow-[0_0_20px_rgba(255,255,255,0.8)] z-20 pointer-events-none"
                                            >
                                                + {item.name}
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </motion.div>

                                <AnimatePresence>
                                    {progress === 100 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, y: -80, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.5 }}
                                            transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                            className="absolute bg-gradient-to-r from-emerald-400 to-emerald-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-[0_10px_30px_rgba(16,185,129,0.5)] whitespace-nowrap z-30 border border-white/20"
                                        >
                                            FULLY PACKED! 🎉
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Checklist */}
                        <div className="glass-strong rounded-2xl p-6">
                            <h3 className="text-white font-semibold mb-4">{country} — {season} Essentials</h3>
                            <div className="space-y-2">
                                {items.map((item, i) => (
                                    <motion.div key={item} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                                        onClick={() => toggleItem(item)}
                                        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${checkedItems.has(item) ? "bg-emerald-500/10" : "hover:bg-white/5"}`}>
                                        <motion.div animate={checkedItems.has(item) ? { scale: [1, 1.3, 1] } : {}}
                                            className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${checkedItems.has(item) ? "bg-emerald-500 border-emerald-500" : "border-white/20"}`}>
                                            {checkedItems.has(item) && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
                                        </motion.div>
                                        <span className={`text-sm ${checkedItems.has(item) ? "text-slate-500 line-through" : "text-white"}`}>{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
