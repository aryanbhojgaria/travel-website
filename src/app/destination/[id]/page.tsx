"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useParams } from "next/navigation";
import { useToast } from "@/components/ToastProvider";

/* ─── Data ─── */
const destinationData: Record<string, {
    name: string; country: string; price: string; rating: number;
    heroImg: string; desc: string; highlights: string[];
    itinerary: { day: number; title: string; desc: string }[];
    gallery: string[]; reviews: { name: string; avatar: string; rating: number; text: string }[];
}> = {
    "1": {
        name: "Santorini", country: "Greece", price: "$1,299", rating: 4.9,
        heroImg: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=1920&q=80",
        desc: "Santorini is a stunning volcanic island in the Cyclades group, known for its dramatic views, brilliant sunsets from Oia, whitewashed villages, and distinctive blue-domed churches. The island offers a unique blend of natural beauty, ancient history, and Mediterranean cuisine that creates an unforgettable travel experience.",
        highlights: ["Blue-domed churches of Oia", "Volcanic black sand beaches", "World-class sunsets", "Ancient ruins of Akrotiri", "Local wine tasting"],
        itinerary: [
            { day: 1, title: "Arrive & Explore Fira", desc: "Check in, walk the caldera path, enjoy sunset cocktails." },
            { day: 2, title: "Oia & Blue Domes", desc: "Visit famous blue domes, photo walks, and boutique shopping." },
            { day: 3, title: "Beach & Volcano Tour", desc: "Red Beach, Black Beach, and boat trip to the volcanic center." },
            { day: 4, title: "Wine & Culture", desc: "Visit Akrotiri ruins and tour local wineries." },
            { day: 5, title: "Free Day & Departure", desc: "Final sunrise, spa visit, and departure." },
        ],
        gallery: [
            "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=600&q=80",
            "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
            "https://images.unsplash.com/photo-1504512485720-7d83a16ee930?w=600&q=80",
            "https://images.unsplash.com/photo-1502301103665-0b95cc738daf?w=600&q=80",
            "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80",
            "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=600&q=80",
        ],
        reviews: [
            { name: "Emma W.", avatar: "E", rating: 5, text: "The most beautiful place I've ever visited. The sunsets are unreal!" },
            { name: "Marco P.", avatar: "M", rating: 5, text: "Perfect honeymoon destination. NomadNest made everything seamless." },
            { name: "Yuki T.", avatar: "Y", rating: 4, text: "Incredible views and food. A bit crowded in peak season." },
        ],
    },
};

// Fallback data for IDs not explicitly defined
const fallback = destinationData["1"];

export default function DestinationDetailPage() {
    const params = useParams();
    const id = (params?.id as string) || "1";
    const dest = destinationData[id] || { ...fallback, name: `Destination ${id}` };
    const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

    // Feature 1: Tabs navigation
    const [activeTab, setActiveTab] = useState("overview");
    const tabs = [
        { id: "overview", label: "Overview" },
        { id: "itinerary", label: "Itinerary" },
        { id: "gallery", label: "Gallery" },
        { id: "reviews", label: "Reviews" }
    ];

    // Feature 2: Interactive Rating System
    const { toast } = useToast();
    const [userRating, setUserRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);

    const handleRate = (rate: number) => {
        setUserRating(rate);
        toast(`You rated ${dest.name} ${rate} stars!`, "success");
    };

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
                <motion.div
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url('${dest.heroImg}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 z-10 p-8 md:p-16 max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <Link href="/search" className="inline-flex items-center gap-2 text-slate-300 text-sm hover:text-white transition-colors mb-4">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                            Back to Search
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-2">{dest.name}</h1>
                        <p className="text-slate-300 text-lg flex items-center gap-2">
                            📍 {dest.country}
                            <span className="text-yellow-400 ml-4">⭐ {dest.rating}</span>
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Apple-style Tabs Navigation */}
                        <div className="sticky top-20 z-20 glass-strong rounded-2xl p-2 flex overflow-x-auto hide-scrollbar gap-2 backdrop-blur-3xl border border-white/10">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`relative px-6 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${activeTab === tab.id ? "text-black" : "text-white/70 hover:text-white"
                                        }`}
                                >
                                    {activeTab === tab.id && (
                                        <motion.div
                                            layoutId="dest-active-tab"
                                            className="absolute inset-0 bg-white rounded-xl shadow-lg"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className="relative z-10">{tab.label}</span>
                                </button>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-12"
                            >
                                {/* OVERVIEW TAB */}
                                {activeTab === "overview" && (
                                    <>
                                        <div>
                                            <h2 className="text-2xl font-display font-bold text-white mb-4">About</h2>
                                            <p className="text-slate-300 leading-relaxed text-lg font-light">{dest.desc}</p>
                                            <div className="flex flex-wrap gap-2 mt-6">
                                                {dest.highlights.map((h) => (
                                                    <span key={h} className="px-4 py-2 rounded-full glass-strong text-sm text-white border border-white/10">{h}</span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="glass-strong rounded-3xl h-64 flex items-center justify-center border border-white/10 relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
                                            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
                                            <div className="relative z-10 text-center">
                                                <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-4 text-2xl shadow-[0_0_30px_rgba(255,255,255,0.3)] shadow-white/30 cursor-pointer hover:scale-110 transition-transform">📍</div>
                                                <p className="text-white text-lg font-medium">Interactive Map — {dest.name}, {dest.country}</p>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* ITINERARY TAB */}
                                {activeTab === "itinerary" && (
                                    <div>
                                        <h2 className="text-2xl font-display font-bold text-white mb-8">Itinerary</h2>
                                        <div className="space-y-6 relative">
                                            <div className="absolute left-6 top-0 bottom-0 w-px bg-white/20" />
                                            {dest.itinerary.map((item, i) => (
                                                <motion.div
                                                    key={item.day}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.1 }}
                                                    className="flex gap-6 pl-2"
                                                >
                                                    <div className="w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center text-white text-sm font-bold shrink-0 relative z-10 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                                                        <span>{item.day}</span>
                                                    </div>
                                                    <div className="glass-strong rounded-2xl p-6 flex-1 hover:bg-white/[0.08] transition-all border border-white/5">
                                                        <h4 className="text-white font-medium text-lg mb-2">{item.title}</h4>
                                                        <p className="text-slate-400 font-light text-base leading-relaxed">{item.desc}</p>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* GALLERY TAB */}
                                {activeTab === "gallery" && (
                                    <div>
                                        <h2 className="text-2xl font-display font-bold text-white mb-6">Gallery</h2>
                                        <div className="columns-2 md:columns-3 gap-4 space-y-4">
                                            {dest.gallery.map((img, i) => (
                                                <motion.div
                                                    key={i}
                                                    whileHover={{ scale: 1.02 }}
                                                    onClick={() => setLightboxIdx(i)}
                                                    className="relative rounded-2xl overflow-hidden cursor-pointer group break-inside-avoid shadow-lg shadow-black/50"
                                                >
                                                    <img src={img} alt={`Gallery ${i}`} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center backdrop-blur-[2px] opacity-0 group-hover:opacity-100">
                                                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                                                            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* REVIEWS & RATINGS TAB */}
                                {activeTab === "reviews" && (
                                    <div className="space-y-10">
                                        {/* Interactive Rating System */}
                                        <div className="glass-strong rounded-3xl p-8 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                                            <div>
                                                <h3 className="text-xl font-display text-white font-medium mb-2">Rate your experience</h3>
                                                <p className="text-white/50 font-light text-sm">Help others by sharing your feedback</p>
                                            </div>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <motion.button
                                                        key={star}
                                                        whileHover={{ scale: 1.2 }}
                                                        whileTap={{ scale: 0.9 }}
                                                        onMouseEnter={() => setHoverRating(star)}
                                                        onMouseLeave={() => setHoverRating(0)}
                                                        onClick={() => handleRate(star)}
                                                        className="focus:outline-none transition-colors"
                                                    >
                                                        <svg
                                                            width="32" height="32" viewBox="0 0 24 24"
                                                            fill={(hoverRating || userRating) >= star ? "#ffffff" : "transparent"}
                                                            stroke={(hoverRating || userRating) >= star ? "#ffffff" : "rgba(255,255,255,0.3)"}
                                                            strokeWidth="1.5"
                                                            className="transition-colors duration-300"
                                                        >
                                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                                        </svg>
                                                    </motion.button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            {dest.reviews.map((review, i) => (
                                                <motion.div
                                                    key={review.name}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.1 }}
                                                    className="glass-strong rounded-2xl p-6 border border-white/5"
                                                >
                                                    <div className="flex items-center gap-4 mb-4">
                                                        <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center font-display font-medium text-lg">{review.avatar}</div>
                                                        <div>
                                                            <p className="text-white text-base font-medium">{review.name}</p>
                                                            <div className="flex gap-1 mt-1">
                                                                {[...Array(review.rating)].map((_, si) => (
                                                                    <svg key={si} width="12" height="12" viewBox="0 0 24 24" fill="#ffffff"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <p className="text-slate-300 font-light leading-relaxed">{review.text}</p>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Sidebar — Booking */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="glass-strong rounded-2xl p-6 sticky top-28 space-y-6"
                        >
                            <div>
                                <p className="text-slate-400 text-sm">Starting from</p>
                                <p className="text-3xl font-display font-bold gradient-text">{dest.price}</p>
                                <p className="text-slate-500 text-xs">per person</p>
                            </div>

                            <div className="space-y-3">
                                <div className="glass rounded-xl p-3">
                                    <label className="text-slate-400 text-xs block mb-1">Check-in</label>
                                    <input type="date" className="w-full bg-transparent text-white text-sm focus:outline-none" />
                                </div>
                                <div className="glass rounded-xl p-3">
                                    <label className="text-slate-400 text-xs block mb-1">Check-out</label>
                                    <input type="date" className="w-full bg-transparent text-white text-sm focus:outline-none" />
                                </div>
                                <div className="glass rounded-xl p-3">
                                    <label className="text-slate-400 text-xs block mb-1">Travellers</label>
                                    <select className="w-full bg-transparent text-white text-sm focus:outline-none">
                                        <option value="1">1 Traveller</option>
                                        <option value="2">2 Travellers</option>
                                        <option value="3">3 Travellers</option>
                                        <option value="4">4+ Travellers</option>
                                    </select>
                                </div>
                            </div>

                            <button className="w-full py-4 rounded-xl bg-white text-black font-semibold hover:bg-white/90 hover:scale-[1.02] transition-all duration-300">
                                Book Now
                            </button>

                            <div className="text-center text-xs text-slate-500">
                                Free cancellation up to 48 hours before
                            </div>

                            <div className="h-px bg-white/5" />

                            <div className="grid grid-cols-2 gap-3 text-center">
                                {[
                                    { icon: "🛡️", label: "Secure" },
                                    { icon: "💰", label: "Best Price" },
                                    { icon: "🔄", label: "Flexible" },
                                    { icon: "💬", label: "24/7 Support" },
                                ].map((f) => (
                                    <div key={f.label} className="glass rounded-xl p-3">
                                        <p className="text-xl mb-1">{f.icon}</p>
                                        <p className="text-slate-400 text-xs">{f.label}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
