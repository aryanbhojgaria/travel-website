"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const foodPrefs = ["Vegetarian", "Non-Vegetarian", "Vegan", "Jain", "Halal"];
const travelStyles = ["Beach", "Adventure", "City", "Hiking", "Luxury", "Cultural"];
const destinations = ["Paris", "Tokyo", "Bali", "Santorini", "Iceland", "Dubai", "New York", "Maldives"];

export default function TripPlannerPage() {
    const [dest, setDest] = useState("");
    const [dates, setDates] = useState({ from: "", to: "" });
    const [food, setFood] = useState("");
    const [style, setStyle] = useState("");
    const [showResults, setShowResults] = useState(false);

    const handleGenerate = () => {
        if (dest && food && style) setShowResults(true);
    };

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Trip Planner</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Plan Your <span className="gradient-text">Dream Trip</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Enter your preferences and get a personalized travel plan with packing, food, stays, hidden gems, and shopping.</p>
                </motion.div>

                <AnimatePresence mode="wait">
                    {!showResults ? (
                        <motion.div key="form" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}
                            className="max-w-2xl mx-auto glass-strong rounded-3xl p-8 md:p-10 space-y-6">
                            <div>
                                <label className="text-sm text-slate-400 block mb-2">Destination</label>
                                <div className="flex flex-wrap gap-2">
                                    {destinations.map((d) => (
                                        <button key={d} onClick={() => setDest(d)}
                                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${dest === d ? "bg-primary/20 text-primary border border-primary/30" : "glass text-slate-400 hover:text-white"}`}>{d}</button>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-slate-400 block mb-2">From</label>
                                    <input type="date" value={dates.from} onChange={(e) => setDates({ ...dates, from: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl glass bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                </div>
                                <div>
                                    <label className="text-sm text-slate-400 block mb-2">To</label>
                                    <input type="date" value={dates.to} onChange={(e) => setDates({ ...dates, to: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl glass bg-white/5 text-white focus:outline-none focus:ring-2 focus:ring-primary/50" />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm text-slate-400 block mb-2">Food Preference</label>
                                <div className="flex flex-wrap gap-2">
                                    {foodPrefs.map((f) => (
                                        <button key={f} onClick={() => setFood(f)}
                                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${food === f ? "bg-accent/20 text-accent border border-accent/30" : "glass text-slate-400 hover:text-white"}`}>{f}</button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-sm text-slate-400 block mb-2">Travel Style</label>
                                <div className="flex flex-wrap gap-2">
                                    {travelStyles.map((s) => (
                                        <button key={s} onClick={() => setStyle(s)}
                                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${style === s ? "bg-purple-500/20 text-purple-400 border border-purple-500/30" : "glass text-slate-400 hover:text-white"}`}>{s}</button>
                                    ))}
                                </div>
                            </div>
                            <button onClick={handleGenerate} disabled={!dest || !food || !style}
                                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed">
                                Generate Trip Plan 🚀
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div key="results" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}>
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-2xl font-display font-bold text-white">Your {dest} Trip Plan</h2>
                                <button onClick={() => setShowResults(false)} className="px-4 py-2 rounded-xl glass text-sm text-white hover:bg-white/10 transition-all">← Modify</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[
                                    { icon: "🧳", title: "Packing List", desc: `Smart packing suggestions for ${dest}. Includes weather-based essentials.`, link: "/packing" },
                                    { icon: "🍜", title: "Food Spots", desc: `${food} restaurants in ${dest} — curated for your diet preference.`, link: "/food" },
                                    { icon: "🏨", title: "Stay Options", desc: `Best ${style.toLowerCase()} accommodations in ${dest}.`, link: "/stays" },
                                    { icon: "💎", title: "Hidden Gems", desc: `Secret local spots in ${dest} — cafes, viewpoints, beaches.`, link: "/hidden-gems" },
                                    { icon: "🛍️", title: "Shopping Guide", desc: `Top markets and malls to explore in ${dest}.`, link: "/shopping" },
                                    { icon: "🤖", title: "AI Itinerary", desc: `Full day-by-day AI-generated plan for ${dest}.`, link: "/ai-copilot" },
                                ].map((card, i) => (
                                    <motion.div key={card.title} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                                        <Link href={card.link}>
                                            <div className="group glass rounded-2xl p-6 hover:glow hover:bg-white/[0.06] transition-all duration-500 cursor-pointer h-full">
                                                <span className="text-4xl block mb-4">{card.icon}</span>
                                                <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">{card.title}</h3>
                                                <p className="text-slate-400 text-sm">{card.desc}</p>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
