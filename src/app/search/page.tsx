"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const allDestinations = [
    { id: 1, name: "Santorini", country: "Greece", region: "Europe", price: 1299, rating: 4.9, activity: "Beach", img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80", desc: "Iconic white-washed villages perched above the Aegean Sea." },
    { id: 2, name: "Kyoto", country: "Japan", region: "Asia", price: 1899, rating: 4.8, activity: "Culture", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80", desc: "Ancient temples, bamboo forests, and enchanting geisha districts." },
    { id: 3, name: "Bali", country: "Indonesia", region: "Asia", price: 899, rating: 4.7, activity: "Adventure", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&q=80", desc: "Tropical paradise with rice terraces, temples, and surf." },
    { id: 4, name: "Swiss Alps", country: "Switzerland", region: "Europe", price: 2499, rating: 4.9, activity: "Mountain", img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80", desc: "Majestic peaks, pristine lakes, and cozy alpine villages." },
    { id: 5, name: "Maldives", country: "Maldives", region: "Asia", price: 3199, rating: 5.0, activity: "Beach", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80", desc: "Crystal-clear waters and luxury overwater bungalows." },
    { id: 6, name: "Patagonia", country: "Argentina", region: "Americas", price: 1799, rating: 4.8, activity: "Adventure", img: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&q=80", desc: "Rugged wilderness, glaciers, and untamed beauty." },
    { id: 7, name: "Amalfi Coast", country: "Italy", region: "Europe", price: 2199, rating: 4.7, activity: "Beach", img: "https://images.unsplash.com/photo-1502301103665-0b95cc738daf?w=600&q=80", desc: "Stunning cliffside towns along the Mediterranean coast." },
    { id: 8, name: "Machu Picchu", country: "Peru", region: "Americas", price: 1599, rating: 4.9, activity: "Culture", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80", desc: "A mystical Incan citadel high in the Andes." },
    { id: 9, name: "Iceland", country: "Iceland", region: "Europe", price: 2799, rating: 4.8, activity: "Adventure", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80", desc: "Land of fire and ice — volcanoes, geysers, northern lights." },
];

const regions = ["All", "Asia", "Europe", "Americas"];
const activities = ["All", "Beach", "Culture", "Adventure", "Mountain"];
const budgetRanges = ["All", "Under $1000", "$1000-$2000", "$2000+"];

export default function SearchPage() {
    const [query, setQuery] = useState("");
    const [region, setRegion] = useState("All");
    const [activity, setActivity] = useState("All");
    const [budget, setBudget] = useState("All");
    const [focused, setFocused] = useState(false);

    const filtered = allDestinations.filter((d) => {
        const matchesQuery = d.name.toLowerCase().includes(query.toLowerCase()) || d.country.toLowerCase().includes(query.toLowerCase());
        const matchesRegion = region === "All" || d.region === region;
        const matchesActivity = activity === "All" || d.activity === activity;
        const matchesBudget =
            budget === "All" ||
            (budget === "Under $1000" && d.price < 1000) ||
            (budget === "$1000-$2000" && d.price >= 1000 && d.price <= 2000) ||
            (budget === "$2000+" && d.price > 2000);
        return matchesQuery && matchesRegion && matchesActivity && matchesBudget;
    });

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                        Find Your Perfect <span className="gradient-text">Destination</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Search through thousands of curated destinations to plan your next unforgettable adventure.</p>
                </motion.div>

                {/* Search bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-2xl mx-auto mb-10"
                >
                    <div className={`relative rounded-2xl transition-all duration-300 ${focused ? "glow" : ""}`}>
                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
                        </div>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                            placeholder="Search destinations, countries..."
                            className="w-full pl-14 pr-6 py-5 rounded-2xl glass-strong text-white placeholder-slate-500 focus:outline-none text-lg"
                        />
                    </div>
                </motion.div>

                {/* Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap gap-4 mb-10 justify-center"
                >
                    <FilterGroup label="Region" options={regions} value={region} onChange={setRegion} />
                    <FilterGroup label="Activity" options={activities} value={activity} onChange={setActivity} />
                    <FilterGroup label="Budget" options={budgetRanges} value={budget} onChange={setBudget} />
                </motion.div>

                {/* Results count */}
                <p className="text-slate-400 text-sm mb-6">{filtered.length} destination{filtered.length !== 1 ? "s" : ""} found</p>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((dest, i) => (
                        <motion.div
                            key={dest.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            layout
                        >
                            <Link href={`/destination/${dest.id}`}>
                                <div className="group glass rounded-2xl overflow-hidden hover:glow transition-all duration-500 cursor-pointer">
                                    <div className="relative h-56 overflow-hidden">
                                        <div
                                            className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                                            style={{ backgroundImage: `url('${dest.img}')` }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                                        {/* Hover preview */}
                                        <div className="absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <span className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold">
                                                View Details →
                                            </span>
                                        </div>
                                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md text-primary text-xs font-semibold">
                                            {dest.activity}
                                        </span>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-lg font-display font-bold text-white group-hover:text-primary transition-colors">{dest.name}</h3>
                                        <p className="text-slate-400 text-sm mb-2">{dest.country}</p>
                                        <p className="text-slate-500 text-xs line-clamp-2 mb-3">{dest.desc}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-white font-bold">${dest.price.toLocaleString()}</span>
                                            <span className="text-yellow-400 text-sm">⭐ {dest.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <p className="text-4xl mb-4">🔍</p>
                        <h3 className="text-xl font-display font-bold text-white mb-2">No destinations found</h3>
                        <p className="text-slate-400">Try adjusting your search or filters</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

function FilterGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-slate-500 text-sm">{label}:</span>
            <div className="flex gap-1">
                {options.map((opt) => (
                    <button
                        key={opt}
                        onClick={() => onChange(opt)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${value === opt
                                ? "bg-primary/20 text-primary border border-primary/30"
                                : "glass text-slate-400 hover:text-white"
                            }`}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}
