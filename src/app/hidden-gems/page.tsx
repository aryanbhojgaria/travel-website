"use client";

import { motion } from "framer-motion";

const sections = [
    {
        title: "Secret Beaches",
        icon: "🏖️",
        spots: [
            { name: "Navagio Beach", loc: "Zakynthos, Greece", desc: "Shipwreck beach accessible only by boat — turquoise water surrounded by towering cliffs.", best: "June-September", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80" },
            { name: "Anse Source d'Argent", loc: "Seychelles", desc: "Pink-tinted sand with giant granite boulders — one of the world's most photographed beaches.", best: "April-May, October-November", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&q=80" },
        ],
    },
    {
        title: "Hidden Cafes",
        icon: "☕",
        spots: [
            { name: "The Attendant", loc: "London, UK", desc: "A cafe hidden inside a Victorian-era underground toilet — quirky, cozy, incredible coffee.", best: "Year-round", img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80" },
            { name: "Cafe de Flore Secret Room", loc: "Paris, France", desc: "Ask for the hidden upstairs salon — where Hemingway and Picasso once sat.", best: "Year-round", img: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=400&q=80" },
        ],
    },
    {
        title: "Scenic Viewpoints",
        icon: "🌄",
        spots: [
            { name: "Trolltunga", loc: "Norway", desc: "A rock formation jutting out 700m above the lake — one of Norway's most spectacular views.", best: "June-September", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80" },
            { name: "Tiger's Nest Monastery", loc: "Bhutan", desc: "A sacred monastery clinging to a cliffside at 3,120m — breathtaking at sunrise.", best: "March-May, Sept-Nov", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80" },
        ],
    },
    {
        title: "Cultural Neighborhoods",
        icon: "🎭",
        spots: [
            { name: "Gion District", loc: "Kyoto, Japan", desc: "Walk centuries-old stone lanes — spot geishas, visit tea houses, and discover hidden temples.", best: "March-May, Oct-Nov", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80" },
            { name: "Alfama Quarter", loc: "Lisbon, Portugal", desc: "Narrow alleys, Fado music from doorways, pastel-colored tiles, and ocean views.", best: "May-October", img: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400&q=80" },
        ],
    },
    {
        title: "Photography Spots",
        icon: "📸",
        spots: [
            { name: "Antelope Canyon", loc: "Arizona, USA", desc: "Slot canyon with mesmerizing light beams — every photographer's dream location.", best: "March-October", img: "https://images.unsplash.com/photo-1462275646964-a0e3c11f18a6?w=400&q=80" },
            { name: "Zhangjiajie Pillars", loc: "Hunan, China", desc: "Towering sandstone pillars that inspired Avatar — surreal misty landscapes.", best: "April-June, Sept-Nov", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80" },
        ],
    },
];

export default function HiddenGemsPage() {
    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.3em] text-primary font-semibold">Local Gems</span>
                    <h1 className="text-4xl md:text-5xl font-display font-bold text-white mt-3 mb-4">
                        Discover <span className="gradient-text">Hidden Places</span>
                    </h1>
                    <p className="text-slate-400 max-w-xl mx-auto">Secret spots only locals know — beaches, cafes, viewpoints, and cultural neighborhoods.</p>
                </motion.div>

                <div className="space-y-20">
                    {sections.map((section, si) => (
                        <motion.div key={section.title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }} transition={{ duration: 0.6 }}>
                            <div className="flex items-center gap-3 mb-8">
                                <span className="text-3xl">{section.icon}</span>
                                <h2 className="text-2xl font-display font-bold text-white">{section.title}</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {section.spots.map((spot, i) => (
                                    <motion.div key={spot.name} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                                        whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                                        className="group glass rounded-2xl overflow-hidden hover:glow transition-all duration-500">
                                        <div className="flex flex-col sm:flex-row">
                                            <div className="relative w-full sm:w-48 h-48 sm:h-auto overflow-hidden shrink-0">
                                                <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url('${spot.img}')` }} />
                                            </div>
                                            <div className="p-5 flex-1 space-y-2">
                                                <h3 className="text-lg font-display font-bold text-white group-hover:text-primary transition-colors">{spot.name}</h3>
                                                <p className="text-slate-400 text-sm">📍 {spot.loc}</p>
                                                <p className="text-slate-500 text-xs leading-relaxed">{spot.desc}</p>
                                                <div className="flex items-center gap-2 pt-2">
                                                    <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">🕐 {spot.best}</span>
                                                    <button className="px-3 py-1 rounded-full glass text-xs text-white hover:bg-white/10 transition-all">🗺️ Map</button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
