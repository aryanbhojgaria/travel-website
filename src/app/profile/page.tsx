"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const pastTrips = [
    { name: "Bali, Indonesia", date: "Dec 2025", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80" },
    { name: "Paris, France", date: "Oct 2025", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80" },
    { name: "Tokyo, Japan", date: "Jul 2025", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80" },
];

const wishlist = [
    { name: "Northern Lights, Iceland", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&q=80" },
    { name: "Machu Picchu, Peru", img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80" },
    { name: "Great Barrier Reef", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=80" },
];

const settingsSections = [
    { icon: "👤", title: "Personal Info", desc: "Name, email, phone" },
    { icon: "🔒", title: "Security", desc: "Password, 2FA" },
    { icon: "🔔", title: "Notifications", desc: "Email and push alerts" },
    { icon: "💳", title: "Payment Methods", desc: "Cards and wallets" },
    { icon: "🌍", title: "Language & Region", desc: "English, USD" },
    { icon: "🎨", title: "Appearance", desc: "Dark mode, theme" },
];

export default function ProfilePage() {
    return (
        <div className="min-h-screen pt-28 pb-12 px-6">
            <div className="max-w-5xl mx-auto space-y-10">
                {/* Profile header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-primary/15 to-transparent rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl text-white font-bold shadow-xl shadow-primary/20"
                        >
                            A
                        </motion.div>
                        <div className="text-center md:text-left flex-1">
                            <h1 className="text-2xl font-display font-bold text-white">Alex Rivera</h1>
                            <p className="text-slate-400 text-sm">alex.rivera@email.com</p>
                            <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                                <span className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold">Premium Member</span>
                                <span className="px-3 py-1 rounded-full glass text-slate-400 text-xs">Joined Jan 2024</span>
                                <span className="px-3 py-1 rounded-full glass text-slate-400 text-xs">12 Countries</span>
                            </div>
                        </div>
                        <button className="px-5 py-2.5 rounded-xl glass text-white text-sm font-semibold hover:bg-white/10 transition-all">
                            Edit Profile
                        </button>
                    </div>

                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/5">
                        {[
                            { val: "7", label: "Total Trips" },
                            { val: "12", label: "Countries Visited" },
                            { val: "23", label: "Reviews Written" },
                        ].map((s) => (
                            <div key={s.label} className="text-center">
                                <p className="text-2xl font-bold gradient-text">{s.val}</p>
                                <p className="text-slate-500 text-xs">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Saved Trips (Travel History) */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 className="text-xl font-display font-bold text-white mb-5 flex items-center gap-2">🗺️ Travel History</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {pastTrips.map((trip, i) => (
                            <motion.div
                                key={trip.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group glass rounded-2xl overflow-hidden hover:glow transition-all duration-500"
                            >
                                <div className="relative h-40 overflow-hidden">
                                    <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url('${trip.img}')` }} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-white text-sm font-semibold">{trip.name}</h3>
                                    <p className="text-slate-500 text-xs">{trip.date}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Wishlist */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 className="text-xl font-display font-bold text-white mb-5 flex items-center gap-2">💖 Wishlist</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {wishlist.map((item, i) => (
                            <motion.div
                                key={item.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group glass rounded-2xl overflow-hidden hover:glow transition-all duration-500 cursor-pointer"
                            >
                                <div className="relative h-40 overflow-hidden">
                                    <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url('${item.img}')` }} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                                    <button className="absolute top-3 right-3 w-8 h-8 rounded-full glass flex items-center justify-center text-red-400 hover:text-red-300 transition-colors">
                                        ♥
                                    </button>
                                </div>
                                <div className="p-4">
                                    <h3 className="text-white text-sm font-semibold group-hover:text-primary transition-colors">{item.name}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Settings */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <h2 className="text-xl font-display font-bold text-white mb-5 flex items-center gap-2">⚙️ Account Settings</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {settingsSections.map((section, i) => (
                            <motion.div
                                key={section.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="glass rounded-2xl p-5 flex items-center gap-4 hover:bg-white/[0.06] transition-all cursor-pointer group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                                    {section.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-white text-sm font-semibold">{section.title}</h3>
                                    <p className="text-slate-500 text-xs">{section.desc}</p>
                                </div>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-500 group-hover:text-primary transition-colors">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Danger zone */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                    <div className="glass rounded-2xl p-6 border border-red-500/10">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-red-400 text-sm font-semibold">Danger Zone</h3>
                                <p className="text-slate-500 text-xs">Permanently delete your account and all data</p>
                            </div>
                            <button className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-all">
                                Delete Account
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
