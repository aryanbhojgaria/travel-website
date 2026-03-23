"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Destination {
    id: string; name: string; country: string; lat: number; lng: number;
    packing: string[]; food: { name: string; type: string; rating: number }[];
    stays: { name: string; type: string; price: number }[];
    gems: string[]; shopping: string[];
}

const destinations: Destination[] = [
    {
        id: "tokyo", name: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503,
        packing: ["Winter jacket", "Comfortable shoes", "Travel adapter (Type A)", "Pocket WiFi", "Power bank", "Umbrella"],
        food: [{ name: "Ain Soph Ripple", type: "Vegan", rating: 4.8 }, { name: "T's TanTan", type: "Vegan Ramen", rating: 4.7 }, { name: "Afuri", type: "Non-Veg Ramen", rating: 4.6 }],
        stays: [{ name: "Park Hyatt Tokyo", type: "Luxury", price: 450 }, { name: "Shinjuku Airbnb", type: "Airbnb", price: 80 }, { name: "Khaosan Hostel", type: "Hostel", price: 25 }],
        gems: ["Yanaka Old Town", "Shimokitazawa vintage shops", "Gotokuji Cat Temple", "Todoroki Valley"],
        shopping: ["Shibuya 109", "Harajuku Takeshita Street", "Ginza Flagship Stores", "Nakamise Market"]
    },
    {
        id: "paris", name: "Paris", country: "France", lat: 48.8566, lng: 2.3522,
        packing: ["Layers", "Walking shoes", "Adapter (Type C)", "Umbrella", "Camera", "Scarf"],
        food: [{ name: "Le Potager du Marais", type: "Vegetarian", rating: 4.5 }, { name: "Gentle Gourmet", type: "Vegan", rating: 4.7 }, { name: "Breizh Café", type: "Non-Veg", rating: 4.4 }],
        stays: [{ name: "Hôtel Plaza Athénée", type: "Luxury", price: 800 }, { name: "Marais Studio", type: "Airbnb", price: 120 }, { name: "Generator Paris", type: "Hostel", price: 30 }],
        gems: ["Rue Crémieux (colorful street)", "Promenade Plantée", "Covered passages", "Buttes-Chaumont Park"],
        shopping: ["Galeries Lafayette", "Le Marais boutiques", "Marché aux Puces", "Champs-Élysées"]
    },
    {
        id: "bali", name: "Bali", country: "Indonesia", lat: -8.3405, lng: 115.092,
        packing: ["Light clothes", "Sunscreen SPF50", "Mosquito repellent", "Flip flops", "Waterproof bag", "Swim wear"],
        food: [{ name: "Sage Bali", type: "Vegan", rating: 4.9 }, { name: "Locavore", type: "Non-Veg", rating: 4.8 }, { name: "The Shady Shack", type: "Vegetarian", rating: 4.6 }],
        stays: [{ name: "Four Seasons Sayan", type: "Luxury", price: 600 }, { name: "Rice Terrace Villa", type: "Airbnb", price: 55 }, { name: "Puri Garden Hostel", type: "Hostel", price: 12 }],
        gems: ["Tirta Gangga Water Palace", "Tibumana Waterfall", "Sidemen Valley", "Munduk twin lakes"],
        shopping: ["Ubud Art Market", "Seminyak boutiques", "Sukawati Market", "Kuta Beach shops"]
    },
    {
        id: "dubai", name: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708,
        packing: ["Light cotton clothes", "Sunglasses", "High SPF sunscreen", "Modest clothing (for mosques)", "Water bottle", "Hat"],
        food: [{ name: "Sufra", type: "Halal", rating: 4.7 }, { name: "Il Ristorante", type: "Non-Veg", rating: 4.8 }, { name: "Wild & the Moon", type: "Vegan", rating: 4.5 }],
        stays: [{ name: "Burj Al Arab", type: "Luxury", price: 1200 }, { name: "Marina Apt", type: "Airbnb", price: 90 }, { name: "Dubai Youth Hostel", type: "Hostel", price: 20 }],
        gems: ["Al Fahidi Historical District", "Al Qudra Lakes", "Hatta Mountain Trail", "Alserkal Avenue"],
        shopping: ["Dubai Mall", "Gold Souk", "Global Village", "Mall of the Emirates"]
    },
    {
        id: "newyork", name: "New York", country: "USA", lat: 40.7128, lng: -74.006,
        packing: ["Comfortable walking shoes", "Layers", "MetroCard money", "Power bank", "Compact umbrella", "Camera"],
        food: [{ name: "Superiority Burger", type: "Vegetarian", rating: 4.7 }, { name: "Eleven Madison Park", type: "Vegan", rating: 4.9 }, { name: "Peter Luger", type: "Non-Veg", rating: 4.6 }],
        stays: [{ name: "The Plaza", type: "Luxury", price: 700 }, { name: "Brooklyn Loft", type: "Airbnb", price: 150 }, { name: "HI NYC Hostel", type: "Hostel", price: 45 }],
        gems: ["The Cloisters", "Roosevelt Island Tram", "Green-Wood Cemetery", "DUMBO cobblestone streets"],
        shopping: ["Fifth Avenue", "SoHo boutiques", "Chelsea Market", "Brooklyn Flea"]
    },
    {
        id: "santorini", name: "Santorini", country: "Greece", lat: 36.3932, lng: 25.4615,
        packing: ["Swim wear", "Sunscreen", "Light dresses", "Comfortable sandals", "Camera", "Hat"],
        food: [{ name: "Karma Restaurant", type: "Vegetarian", rating: 4.6 }, { name: "Ambrosia", type: "Non-Veg", rating: 4.8 }, { name: "Lucky's Souvlakis", type: "Non-Veg", rating: 4.5 }],
        stays: [{ name: "Canaves Oia", type: "Luxury", price: 550 }, { name: "Cave House", type: "Airbnb", price: 120 }, { name: "Youth Hostel Oia", type: "Hostel", price: 35 }],
        gems: ["Amoudi Bay (swim to the island)", "Red Beach", "Ancient Akrotiri", "Wine tasting in Pyrgos"],
        shopping: ["Oia souvenirs", "Fira Gold Street", "Atlantis Books", "Local ceramics shops"]
    },
    {
        id: "istanbul", name: "Istanbul", country: "Turkey", lat: 41.0082, lng: 28.9784,
        packing: ["Modest clothing", "Walking shoes", "Travel adapter", "Scarf", "Umbrella", "Bargaining skills"],
        food: [{ name: "Çiya Sofrası", type: "Halal", rating: 4.8 }, { name: "Karaköy Lokantası", type: "Non-Veg", rating: 4.6 }, { name: "Vegan Istanbul", type: "Vegan", rating: 4.4 }],
        stays: [{ name: "Four Seasons Sultanahmet", type: "Luxury", price: 400 }, { name: "Galata Tower Flat", type: "Airbnb", price: 65 }, { name: "Cheers Hostel", type: "Hostel", price: 15 }],
        gems: ["Balat neighborhood", "Pierre Loti tea garden", "Princes' Islands", "Chora Church mosaics"],
        shopping: ["Grand Bazaar", "Spice Bazaar", "İstinye Park", "Arasta Bazaar"]
    },
];

/* Simple SVG World Map */
function WorldMapSVG({ pins, onPinClick, selected }: { pins: Destination[]; onPinClick: (d: Destination) => void; selected: string | null }) {
    const toXY = (lat: number, lng: number) => {
        const x = ((lng + 180) / 360) * 900;
        const y = ((90 - lat) / 180) * 450;
        return { x, y };
    };

    return (
        <svg viewBox="0 0 900 450" className="w-full h-full" style={{ filter: "drop-shadow(0 0 20px rgba(59,130,246,0.1))" }}>
            {/* Background ocean */}
            <rect width="900" height="450" fill="rgba(8,12,28,0.5)" rx="16" />

            {/* Simplified continent paths */}
            <g fill="rgba(59,130,246,0.08)" stroke="rgba(59,130,246,0.15)" strokeWidth="0.5">
                {/* North America */}
                <path d="M60,50 L200,40 L250,80 L260,130 L240,170 L200,200 L170,210 L140,250 L110,260 L100,230 L70,180 L50,130 L40,80 Z" />
                {/* South America */}
                <path d="M150,270 L200,250 L230,260 L260,290 L270,340 L250,390 L220,420 L190,430 L170,400 L160,350 L140,310 Z" />
                {/* Europe */}
                <path d="M380,50 L430,40 L470,50 L480,80 L470,110 L450,130 L420,140 L400,130 L380,110 L370,80 Z" />
                {/* Africa */}
                <path d="M390,150 L440,140 L470,160 L490,200 L500,260 L490,320 L460,370 L430,380 L400,370 L380,330 L370,280 L360,220 L370,170 Z" />
                {/* Asia */}
                <path d="M480,30 L600,20 L700,40 L750,70 L780,100 L770,150 L730,180 L680,190 L640,180 L600,160 L560,140 L520,120 L490,100 L470,60 Z" />
                {/* Australia */}
                <path d="M680,300 L740,290 L790,300 L810,330 L800,360 L760,370 L720,360 L690,340 L680,320 Z" />
            </g>

            {/* Grid lines */}
            <g stroke="rgba(59,130,246,0.05)" strokeWidth="0.5" strokeDasharray="4,8">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <line key={`h${i}`} x1="0" y1={i * 50} x2="900" y2={i * 50} />)}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17].map((i) => <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" />)}
            </g>

            {/* Pins */}
            {pins.map((pin) => {
                const { x, y } = toXY(pin.lat, pin.lng);
                const isSelected = selected === pin.id;
                return (
                    <g key={pin.id} onClick={() => onPinClick(pin)} className="cursor-pointer">
                        {/* Glow ring */}
                        <circle cx={x} cy={y} r={isSelected ? 16 : 10} fill="none" stroke={isSelected ? "#3B82F6" : "rgba(59,130,246,0.3)"} strokeWidth="1.5" opacity={isSelected ? 0.7 : 0.4}>
                            <animate attributeName="r" values={isSelected ? "14;20;14" : "8;12;8"} dur="2s" repeatCount="indefinite" />
                            <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" repeatCount="indefinite" />
                        </circle>
                        {/* Pin dot */}
                        <circle cx={x} cy={y} r={isSelected ? 6 : 4} fill={isSelected ? "#3B82F6" : "#06B6D4"} stroke="white" strokeWidth="1.5">
                            <animate attributeName="r" values={`${isSelected ? 5 : 3};${isSelected ? 7 : 5};${isSelected ? 5 : 3}`} dur="3s" repeatCount="indefinite" />
                        </circle>
                        {/* Label */}
                        <text x={x} y={y - 12} textAnchor="middle" fill="white" fontSize="9" fontWeight="bold" className="pointer-events-none select-none">{pin.name}</text>
                    </g>
                );
            })}
        </svg>
    );
}

export default function WorldMapPage() {
    const [selected, setSelected] = useState<Destination | null>(null);
    const [activeTab, setActiveTab] = useState("packing");

    const tabs = [
        { key: "packing", icon: "🧳", label: "Packing" },
        { key: "food", icon: "🍽️", label: "Food" },
        { key: "stays", icon: "🏨", label: "Stays" },
        { key: "gems", icon: "💎", label: "Gems" },
        { key: "shopping", icon: "🛍️", label: "Shopping" },
    ];

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Interactive Map</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Explore the <span className="gradient-text">World</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Click on any destination pin to discover packing lists, food, stays, hidden gems, and shopping.</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Map */}
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
                        className="lg:col-span-3 glass-strong rounded-3xl p-4 relative overflow-hidden">
                        <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full glass text-xs text-slate-400">
                            {selected ? `📍 ${selected.name}, ${selected.country}` : "Click a pin to explore"}
                        </div>
                        <WorldMapSVG pins={destinations} onPinClick={(d) => { setSelected(d); setActiveTab("packing"); }} selected={selected?.id || null} />
                    </motion.div>

                    {/* Info panel */}
                    <div className="lg:col-span-2">
                        <AnimatePresence mode="wait">
                            {selected ? (
                                <motion.div key={selected.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }}
                                    className="glass-strong rounded-3xl p-6 space-y-5">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="text-2xl font-display font-bold text-white">{selected.name}</h2>
                                            <p className="text-slate-400 text-sm">📍 {selected.country}</p>
                                        </div>
                                        <button onClick={() => setSelected(null)} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">&times;</button>
                                    </div>

                                    {/* Tabs */}
                                    <div className="flex gap-1.5 overflow-x-auto pb-1">
                                        {tabs.map((tab) => (
                                            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                                                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${activeTab === tab.key ? "bg-primary/20 text-primary border border-primary/30" : "glass text-slate-400 hover:text-white"
                                                    }`}>
                                                <span>{tab.icon}</span>{tab.label}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Tab content */}
                                    <AnimatePresence mode="wait">
                                        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                            className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                                            {activeTab === "packing" && selected.packing.map((item, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass text-sm text-slate-300">
                                                    <span className="text-primary">•</span>{item}
                                                </div>
                                            ))}
                                            {activeTab === "food" && selected.food.map((r, i) => (
                                                <div key={i} className="p-3 rounded-xl glass">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-white text-sm font-semibold">{r.name}</span>
                                                        <span className="text-yellow-400 text-xs">⭐ {r.rating}</span>
                                                    </div>
                                                    <span className="text-xs text-slate-500">{r.type}</span>
                                                </div>
                                            ))}
                                            {activeTab === "stays" && selected.stays.map((s, i) => (
                                                <div key={i} className="p-3 rounded-xl glass flex items-center justify-between">
                                                    <div>
                                                        <span className="text-white text-sm font-semibold">{s.name}</span>
                                                        <span className="block text-xs text-slate-500">{s.type}</span>
                                                    </div>
                                                    <span className="text-primary font-bold text-sm">${s.price}/n</span>
                                                </div>
                                            ))}
                                            {activeTab === "gems" && selected.gems.map((g, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass text-sm text-slate-300">
                                                    <span className="text-accent">💎</span>{g}
                                                </div>
                                            ))}
                                            {activeTab === "shopping" && selected.shopping.map((s, i) => (
                                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl glass text-sm text-slate-300">
                                                    <span className="text-pink-400">🛍️</span>{s}
                                                </div>
                                            ))}
                                        </motion.div>
                                    </AnimatePresence>
                                </motion.div>
                            ) : (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    className="glass-strong rounded-3xl p-8 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="text-6xl mb-4">🗺️</motion.div>
                                    <h3 className="text-xl font-display font-bold text-white mb-2">Select a Destination</h3>
                                    <p className="text-slate-400 text-sm">Click on any glowing pin on the map to see travel insights.</p>
                                    <div className="flex flex-wrap gap-2 justify-center mt-6">
                                        {destinations.map((d) => (
                                            <button key={d.id} onClick={() => { setSelected(d); setActiveTab("packing"); }}
                                                className="px-3 py-1.5 rounded-lg glass text-xs text-slate-400 hover:text-primary transition-all">{d.name}</button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
