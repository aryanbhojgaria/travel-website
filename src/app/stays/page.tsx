"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const categories = ["All", "Hotels", "Airbnb", "Budget", "Luxury", "Hostels", "Family"];

const stays = [
    { name: "Aegean Suites", type: "Luxury", city: "Santorini", price: 450, rating: 4.9, amenities: ["🏊", "🍽️", "📶", "🅿️", "🧖"], reviews: 342, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80" },
    { name: "Bamboo Eco Lodge", type: "Airbnb", city: "Bali", price: 65, rating: 4.7, amenities: ["📶", "🍳", "🌿", "🚲"], reviews: 187, img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80" },
    { name: "Alpine Chalet", type: "Family", city: "Swiss Alps", price: 280, rating: 4.8, amenities: ["🔥", "🍽️", "📶", "🏔️", "🎿"], reviews: 98, img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&q=80" },
    { name: "Tokyo Capsule", type: "Budget", city: "Tokyo", price: 30, rating: 4.3, amenities: ["📶", "🔒", "🧹"], reviews: 450, img: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&q=80" },
    { name: "Overwater Villa", type: "Luxury", city: "Maldives", price: 890, rating: 5.0, amenities: ["🏊", "🍽️", "📶", "🛥️", "🧖", "🤿"], reviews: 210, img: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&q=80" },
    { name: "Backpacker's Hub", type: "Hostels", city: "Bangkok", price: 12, rating: 4.1, amenities: ["📶", "🍳", "👥"], reviews: 620, img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&q=80" },
    { name: "Boutique Hotel Paris", type: "Hotels", city: "Paris", price: 195, rating: 4.6, amenities: ["📶", "🍽️", "🧖", "🅿️"], reviews: 156, img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80" },
    { name: "Cozy Kyoto Home", type: "Airbnb", city: "Kyoto", price: 85, rating: 4.8, amenities: ["📶", "🍳", "🌸", "🚲"], reviews: 92, img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80" },
    { name: "Family Resort", type: "Family", city: "Cancun", price: 320, rating: 4.7, amenities: ["🏊", "🎢", "📶", "🍽️", "🧒"], reviews: 275, img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80" },
];

export default function StaysPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filtered = activeCategory === "All" ? stays : stays.filter((s) => s.type === activeCategory);

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Stay Options</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Find Your Perfect <span className="gradient-text">Stay</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Hotels, Airbnbs, hostels, luxury resorts — compare and book the best accommodations.</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="flex flex-wrap gap-2 justify-center mb-10">
                    {categories.map((cat) => (
                        <motion.button key={cat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveCategory(cat)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${activeCategory === cat ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20" : "glass text-slate-400 hover:text-white"
                                }`}>{cat}</motion.button>
                    ))}
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((stay, i) => (
                        <motion.div key={stay.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }} layout
                            className="group glass rounded-2xl overflow-hidden hover:glow transition-all duration-500">
                            <div className="relative h-52 overflow-hidden">
                                <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url('${stay.img}')` }} />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md text-primary text-xs font-semibold">{stay.type}</span>
                            </div>
                            <div className="p-5 space-y-3">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="text-lg font-display font-bold text-white group-hover:text-primary transition-colors">{stay.name}</h3>
                                        <p className="text-slate-400 text-sm">📍 {stay.city}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-bold gradient-text">${stay.price}</p>
                                        <p className="text-slate-500 text-xs">/night</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-yellow-400 text-sm">⭐ {stay.rating}</span>
                                    <span className="text-slate-500 text-xs">({stay.reviews} reviews)</span>
                                </div>
                                <div className="flex gap-2 text-lg">{stay.amenities.map((a, i) => <span key={i} title="Amenity">{a}</span>)}</div>
                                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/20 hover:scale-[1.02] transition-all duration-300">
                                    Book Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
