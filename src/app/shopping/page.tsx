"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const cities = ["Tokyo", "Dubai", "Paris", "Istanbul", "Bangkok", "New York"];

const shoppingData: Record<string, { name: string; type: string; desc: string; priceRange: string }[]> = {
    Tokyo: [
        { name: "Shibuya Shopping Street", type: "Fashion District", desc: "Trendy fashion from streetwear to high-end Japanese designers.", priceRange: "$$-$$$" },
        { name: "Harajuku Fashion District", type: "Street Market", desc: "Quirky, colorful fashion and kawaii culture epicenter.", priceRange: "$-$$" },
        { name: "Ginza Luxury Mall", type: "Luxury Mall", desc: "Flagship stores of Chanel, Gucci, and Louis Vuitton.", priceRange: "$$$$" },
        { name: "Nakamise Traditional Market", type: "Souvenir Market", desc: "Traditional Japanese crafts, snacks, and souvenirs near Senso-ji.", priceRange: "$" },
    ],
    Dubai: [
        { name: "Dubai Mall", type: "Luxury Mall", desc: "The world's largest shopping mall with an aquarium and ice rink.", priceRange: "$$$-$$$$" },
        { name: "Gold Souk", type: "Local Market", desc: "Dazzling displays of gold jewelry at negotiable prices.", priceRange: "$$-$$$$" },
        { name: "Global Village Market", type: "Souvenir Market", desc: "Cultural pavilions from 90+ countries with unique handicrafts.", priceRange: "$-$$" },
        { name: "Mall of the Emirates", type: "Luxury Mall", desc: "Ski slope inside a mall — plus 600+ luxury and mid-range stores.", priceRange: "$$$" },
    ],
    Paris: [
        { name: "Champs-Élysées", type: "Fashion District", desc: "Iconic boulevard with flagship luxury stores and cafes.", priceRange: "$$$-$$$$" },
        { name: "Le Marais Vintage Shops", type: "Street Market", desc: "Bohemian quarter with vintage boutiques and artisan shops.", priceRange: "$$" },
        { name: "Galeries Lafayette", type: "Luxury Mall", desc: "Historic department store with stunning Art Nouveau dome.", priceRange: "$$$" },
    ],
    Istanbul: [
        { name: "Grand Bazaar", type: "Local Market", desc: "One of the world's oldest covered markets — 4,000+ shops.", priceRange: "$-$$" },
        { name: "Spice Bazaar", type: "Local Market", desc: "Aromatic spices, Turkish delight, and exotic teas.", priceRange: "$" },
        { name: "İstinye Park", type: "Luxury Mall", desc: "Modern open-air mall with international luxury brands.", priceRange: "$$$" },
    ],
    Bangkok: [
        { name: "Chatuchak Weekend Market", type: "Street Market", desc: "15,000+ stalls — the world's largest weekend market.", priceRange: "$" },
        { name: "Siam Paragon", type: "Luxury Mall", desc: "Upscale mall with designer brands and gourmet dining.", priceRange: "$$$" },
        { name: "Asiatique Night Market", type: "Souvenir Market", desc: "Riverside night market with food, shopping, and entertainment.", priceRange: "$-$$" },
    ],
    "New York": [
        { name: "Fifth Avenue", type: "Fashion District", desc: "World's most expensive shopping street — Tiffany's, Saks, Bergdorf.", priceRange: "$$$$" },
        { name: "SoHo Boutiques", type: "Street Market", desc: "Cast-iron buildings housing trendy independent boutiques and galleries.", priceRange: "$$-$$$" },
        { name: "Chelsea Market", type: "Local Market", desc: "Food hall and artisan market in a former factory.", priceRange: "$$" },
    ],
};

const typeColors: Record<string, string> = {
    "Luxury Mall": "bg-purple-500/20 text-purple-400",
    "Street Market": "bg-orange-500/20 text-orange-400",
    "Local Market": "bg-emerald-500/20 text-emerald-400",
    "Souvenir Market": "bg-cyan-500/20 text-cyan-400",
    "Fashion District": "bg-pink-500/20 text-pink-400",
};

export default function ShoppingPage() {
    const [activeCity, setActiveCity] = useState("Tokyo");
    const spots = shoppingData[activeCity] || [];

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Shopping Explorer</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Shop the <span className="gradient-text">World</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Discover famous markets, luxury malls, and local handicraft shops in top cities.</p>
                </motion.div>

                {/* City selector */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="flex flex-wrap gap-3 justify-center mb-10">
                    {cities.map((city) => (
                        <motion.button key={city} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveCity(city)}
                            className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${activeCity === city ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20" : "glass text-slate-400 hover:text-white"
                                }`}>{city}</motion.button>
                    ))}
                </motion.div>

                {/* Shopping animated icon */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="text-center mb-8">
                    <span className="text-5xl">🛍️</span>
                </motion.div>

                {/* Cards */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    {spots.map((spot) => (
                        <motion.div
                            key={spot.name}
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                            }}
                            layout
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group glass rounded-2xl p-6 hover-glow-shadow bg-white/[0.02] transition-all duration-300 relative z-10"
                        >
                            <div className="flex items-start justify-between mb-3 relative z-20">
                                <div>
                                    <h3 className="text-xl font-display font-medium text-white group-hover:text-primary transition-colors">{spot.name}</h3>
                                    <span className={`inline-block mt-2 px-3 py-1 rounded-md text-xs font-semibold ${typeColors[spot.type] || "bg-white/10 text-slate-300"}`}>{spot.type}</span>
                                </div>
                                <span className="text-white font-bold text-sm bg-black/50 backdrop-blur-md border border-white/10 rounded-lg px-3 py-1">{spot.priceRange}</span>
                            </div>
                            <p className="text-white/50 text-sm font-light leading-relaxed mb-6">{spot.desc}</p>
                            <div className="flex gap-2">
                                <button className="flex-1 py-2.5 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all border border-white/10">🗺️ Map</button>
                                <button className="flex-1 py-2.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">Details</button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
