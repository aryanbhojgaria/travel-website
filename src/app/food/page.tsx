"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const dietTypes = ["All", "Vegetarian", "Non-Vegetarian", "Vegan", "Jain", "Halal", "Gluten-Free"];

const restaurants = [
    { name: "Trattoria Verde", cuisine: "Italian Vegan", rating: 4.6, dish: "Vegan Truffle Pasta", city: "Rome", price: "$$", diet: "Vegan", distance: "0.3 km", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80" },
    { name: "Sakura Zen", cuisine: "Japanese Vegetarian", rating: 4.8, dish: "Tofu Ramen", city: "Kyoto", price: "$$", diet: "Vegetarian", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80" },
    { name: "Le Comptoir Vert", cuisine: "French Vegan", rating: 4.5, dish: "Mushroom Bourguignon", city: "Paris", price: "$$$", diet: "Vegan", img: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&q=80" },
    { name: "Spice Temple", cuisine: "Thai Non-Veg", rating: 4.7, dish: "Pad Thai Shrimp", city: "Bangkok", price: "$", diet: "Non-Vegetarian", img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&q=80" },
    { name: "Istanbul Grill", cuisine: "Turkish Halal", rating: 4.9, dish: "Lamb Kebab Platter", city: "Istanbul", price: "$$", diet: "Halal", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80" },
    { name: "Mumbai Spice", cuisine: "Indian Jain", rating: 4.4, dish: "Jain Thali", city: "Mumbai", price: "$", diet: "Jain", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80" },
    { name: "Green Earth Cafe", cuisine: "Australian Gluten-Free", rating: 4.6, dish: "GF Avocado Bowl", city: "Sydney", price: "$$", diet: "Gluten-Free", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80" },
    { name: "Satay House", cuisine: "Malaysian Non-Veg", rating: 4.3, dish: "Chicken Satay", city: "Kuala Lumpur", price: "$", diet: "Non-Vegetarian", img: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=400&q=80" },
    { name: "Garden Bistro", cuisine: "Mediterranean Vegetarian", rating: 4.7, dish: "Falafel Platter", city: "Barcelona", price: "$$", diet: "Vegetarian", img: "https://images.unsplash.com/photo-1550966871-3ed3cdb51f3a?w=400&q=80" },
];

export default function FoodPage() {
    const [activeDiet, setActiveDiet] = useState("All");

    const filtered = activeDiet === "All" ? restaurants : restaurants.filter((r) => r.diet === activeDiet);

    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Food Discovery</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Eat Like a <span className="gradient-text">Local</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Find restaurants matching your dietary preferences in every city.</p>
                </motion.div>

                {/* Diet filters */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="flex flex-wrap gap-2 justify-center mb-10">
                    {dietTypes.map((diet) => (
                        <motion.button key={diet} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveDiet(diet)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${activeDiet === diet ? "bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20" : "glass text-slate-400 hover:text-white"
                                }`}>{diet}</motion.button>
                    ))}
                </motion.div>

                {/* Restaurant cards */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {filtered.map((r) => (
                        <motion.div
                            key={r.name}
                            variants={{
                                hidden: { opacity: 0, y: 50 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                            }}
                            layout
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="group glass rounded-2xl overflow-hidden hover-glow-shadow transition-all duration-300 relative z-10 bg-white/5"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ backgroundImage: `url('${r.img}')` }} />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 text-xs font-semibold">{r.diet}</span>
                                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-xs font-medium border border-white/10">{r.price}</span>
                            </div>
                            <div className="p-5 space-y-3 relative z-20">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-display font-medium text-white group-hover:text-primary transition-colors">{r.name}</h3>
                                    <span className="text-white text-sm font-medium bg-white/10 px-2 py-1 rounded-md">⭐ {r.rating}</span>
                                </div>
                                <p className="text-white/50 text-sm font-light">{r.cuisine}</p>
                                <div className="flex items-center flex-wrap gap-2 text-xs text-white/40">
                                    <span className="bg-white/5 px-2 py-1 rounded-md">🍽️ {r.dish}</span>
                                    <span className="bg-white/5 px-2 py-1 rounded-md">📍 {r.city}</span>
                                </div>
                                <div className="flex gap-2 pt-4">
                                    <button className="flex-1 py-2.5 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition-all border border-white/10">Menu</button>
                                    <button className="flex-1 py-2.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">Directions</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {filtered.length === 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                        <p className="text-4xl mb-4">🍽️</p>
                        <h3 className="text-xl font-display font-bold text-white mb-2">No restaurants found</h3>
                        <p className="text-slate-400">Try a different dietary preference</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
