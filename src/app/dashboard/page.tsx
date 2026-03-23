"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { useToast } from "@/components/ToastProvider";

/* ─── Data ─── */
const upcomingTrips = [
    { id: 1, dest: "Santorini, Greece", date: "Mar 15 - Mar 22", status: "Confirmed", img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&q=80", progress: 85 },
    { id: 2, dest: "Kyoto, Japan", date: "Apr 5 - Apr 14", status: "Pending", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=80", progress: 40 },
];

const travelStats = [
    { month: "Jan", trips: 1, expenses: 1200 },
    { month: "Feb", trips: 0, expenses: 0 },
    { month: "Mar", trips: 2, expenses: 3400 },
    { month: "Apr", trips: 1, expenses: 1800 },
    { month: "May", trips: 0, expenses: 200 },
    { month: "Jun", trips: 3, expenses: 5600 },
];

const savedDestinations = [
    { name: "Bali", country: "Indonesia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80" },
    { name: "Maldives", country: "Indian Ocean", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=80" },
    { name: "Swiss Alps", country: "Switzerland", img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=80" },
    { name: "Patagonia", country: "Argentina", img: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&q=80" },
];

const checklist = [
    { label: "Book flights", done: true },
    { label: "Reserve hotel", done: true },
    { label: "Travel insurance", done: false },
    { label: "Pack essentials", done: false },
    { label: "Currency exchange", done: false },
    { label: "Notify bank", done: true },
];

const sidebarLinks = [
    { icon: "🏠", label: "Overview", id: "overview" },
    { icon: "✈️", label: "My Trips", id: "trips" },
    { icon: "💾", label: "Saved", id: "saved" },
    { icon: "📋", label: "Checklist", id: "checklist" },
    { icon: "⚙️", label: "Settings", id: "settings" },
];

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState("overview");
    const { toast } = useToast();

    // Checklist state for interactivity
    const [localChecklist, setLocalChecklist] = useState(checklist);

    const toggleChecklist = (index: number) => {
        const newChecklist = [...localChecklist];
        newChecklist[index].done = !newChecklist[index].done;
        setLocalChecklist(newChecklist);
        if (newChecklist[index].done) {
            toast(`Marked "${newChecklist[index].label}" as complete`, "success");
        }
    };

    const handleAction = (action: string) => {
        toast(`${action} clicked!`, "info");
    };

    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-6 flex gap-8">
                {/* Sidebar */}
                <motion.aside
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="hidden lg:block w-64 shrink-0"
                >
                    <div className="glass-strong rounded-2xl p-4 sticky top-28">
                        {/* User card */}
                        <div className="flex items-center gap-3 p-3 mb-4">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">A</div>
                            <div>
                                <p className="text-white text-sm font-semibold">Alex Rivera</p>
                                <p className="text-slate-500 text-xs">Premium Member</p>
                            </div>
                        </div>
                        <div className="h-px bg-white/5 mb-2" />
                        <nav className="space-y-1">
                            {sidebarLinks.map((link) => (
                                <button
                                    key={link.id}
                                    onClick={() => setActiveTab(link.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === link.id ? "bg-primary/15 text-primary" : "text-slate-400 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    <span>{link.icon}</span>
                                    {link.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                </motion.aside>

                {/* Main content */}
                <div className="flex-1 space-y-8">
                    {/* Welcome banner */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-strong rounded-3xl p-8 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-3xl pointer-events-none" />
                        <div className="relative z-10">
                            <p className="text-slate-400 text-sm">Welcome back,</p>
                            <h1 className="text-3xl font-display font-bold text-white mt-1 mb-4">Alex Rivera 👋</h1>
                            <div className="flex flex-wrap gap-4">
                                <div className="glass rounded-xl px-4 py-3 text-center min-w-[100px]">
                                    <p className="text-2xl font-bold gradient-text">7</p>
                                    <p className="text-slate-400 text-xs">Trips</p>
                                </div>
                                <div className="glass rounded-xl px-4 py-3 text-center min-w-[100px]">
                                    <p className="text-2xl font-bold gradient-text">12</p>
                                    <p className="text-slate-400 text-xs">Countries</p>
                                </div>
                                <div className="glass rounded-xl px-4 py-3 text-center min-w-[100px]">
                                    <p className="text-2xl font-bold gradient-text">4</p>
                                    <p className="text-slate-400 text-xs">Saved</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Grid: Upcoming trips + Weather */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Upcoming trips */}
                        <div className="md:col-span-2 space-y-4">
                            <h2 className="text-lg font-display font-bold text-white flex items-center gap-2">
                                ✈️ Upcoming Trips
                            </h2>
                            {upcomingTrips.map((trip, i) => (
                                <motion.div
                                    key={trip.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="glass rounded-2xl p-4 flex items-center gap-4 hover:glow transition-all duration-500"
                                >
                                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                                        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${trip.img}')` }} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-white font-semibold truncate">{trip.dest}</h3>
                                        <p className="text-slate-400 text-sm">{trip.date}</p>
                                        <div className="mt-2 flex items-center gap-3">
                                            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${trip.progress}%` }}
                                                    transition={{ duration: 1, delay: 0.5 }}
                                                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                                                />
                                            </div>
                                            <span className="text-xs text-slate-500">{trip.progress}%</span>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${trip.status === "Confirmed" ? "bg-emerald-500/20 text-emerald-400" : "bg-yellow-500/20 text-yellow-400"
                                        }`}>
                                        {trip.status}
                                    </span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Weather widget */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="glass-strong rounded-2xl p-6"
                        >
                            <h2 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">🌤️ Weather</h2>
                            <div className="text-center mb-4">
                                <p className="text-5xl mb-2">☀️</p>
                                <p className="text-3xl font-bold text-white">24°C</p>
                                <p className="text-slate-400 text-sm">Santorini, Greece</p>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { day: "Sat", icon: "⛅", temp: "22°" },
                                    { day: "Sun", icon: "☀️", temp: "25°" },
                                    { day: "Mon", icon: "🌧️", temp: "19°" },
                                ].map((d) => (
                                    <div key={d.day} className="glass rounded-xl p-3 text-center">
                                        <p className="text-slate-400 text-xs">{d.day}</p>
                                        <p className="text-xl my-1">{d.icon}</p>
                                        <p className="text-white text-sm font-semibold">{d.temp}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Saved destinations */}
                    <div>
                        <h2 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">💾 Saved Destinations</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {savedDestinations.map((dest, i) => (
                                <motion.div
                                    key={dest.name}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link href={`/destination/${i + 1}`} className="group">
                                        <div className="relative rounded-2xl overflow-hidden aspect-[4/5] glass">
                                            <div
                                                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                                                style={{ backgroundImage: `url('${dest.img}')` }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                                            <div className="absolute bottom-4 left-4">
                                                <p className="text-white text-sm font-semibold">{dest.name}</p>
                                                <p className="text-slate-400 text-xs">{dest.country}</p>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Travel checklist */}
                    <div>
                        <h2 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">📋 Travel Checklist</h2>
                        <div className="glass-strong rounded-2xl p-6">
                            <div className="space-y-3">
                                {localChecklist.map((item, i) => (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.08 }}
                                        onClick={() => toggleChecklist(i)}
                                        className={`flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer ${item.done ? "bg-emerald-500/5" : "hover:bg-white/5"
                                            }`}
                                    >
                                        <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${item.done ? "bg-emerald-500 border-emerald-500" : "border-white/20"
                                            }`}>
                                            {item.done && (
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                                            )}
                                        </div>
                                        <span className={`text-sm ${item.done ? "text-slate-500 line-through" : "text-white"}`}>{item.label}</span>
                                    </motion.div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t border-white/5">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-400">Progress</span>
                                    <span className="text-white font-semibold">{Math.round((localChecklist.filter(i => i.done).length / localChecklist.length) * 100)}%</span>
                                </div>
                                <div className="h-2 rounded-full bg-white/10 mt-2 overflow-hidden">
                                    <motion.div
                                        animate={{ width: `${Math.round((localChecklist.filter(i => i.done).length / localChecklist.length) * 100)}%` }}
                                        transition={{ duration: 0.5 }}
                                        className="h-full bg-white rounded-full"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Charts (Feature 1) */}
                    <div>
                        <h2 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">📊 Travel Activity</h2>
                        <div className="glass-strong rounded-2xl p-6 h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={travelStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ffffff" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="month" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                                    <RechartsTooltip
                                        contentStyle={{ backgroundColor: "#111", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }}
                                        itemStyle={{ color: "#fff" }}
                                    />
                                    <Area type="monotone" dataKey="expenses" stroke="#ffffff" strokeWidth={2} fillOpacity={1} fill="url(#colorTrips)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Recommendation Carousel (Feature 2) */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-display font-bold text-white flex items-center gap-2">🎯 Recommended For You</h2>
                            <button className="text-sm text-white/50 hover:text-white transition-colors" onClick={() => handleAction("View All Recommendations")}>View All</button>
                        </div>

                        <div className="relative w-full overflow-hidden">
                            {/* Scrolling Carousel Track */}
                            <motion.div
                                className="flex gap-4 cursor-grab active:cursor-grabbing"
                                drag="x"
                                dragConstraints={{ right: 0, left: -600 }}
                            >
                                {[
                                    { name: "Northern Lights", loc: "Iceland", price: "$2,199", icon: "🌌", reason: "Because you like nature" },
                                    { name: "Cherry Blossoms", loc: "Japan", price: "$1,799", icon: "🌸", reason: "Trending right now" },
                                    { name: "Safari Adventure", loc: "Tanzania", price: "$3,499", icon: "🦁", reason: "Bucket list item" },
                                    { name: "Ancient Ruins", loc: "Machu Picchu", price: "$1,899", icon: "⛰️", reason: "Based on searches" },
                                    { name: "Desert Nights", loc: "Morocco", price: "$1,299", icon: "🐪", reason: "Popular for couples" },
                                ].map((rec, i) => (
                                    <motion.div
                                        key={rec.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={() => handleAction(`Viewed ${rec.name}`)}
                                        className="glass rounded-2xl p-5 hover:bg-white/10 transition-colors duration-300 min-w-[240px] shrink-0"
                                    >
                                        <div className="text-4xl mb-3">{rec.icon}</div>
                                        <h3 className="text-white font-semibold">{rec.name}</h3>
                                        <p className="text-slate-400 text-sm mb-3">{rec.loc}</p>
                                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/70 uppercase tracking-wider">{rec.reason}</span>
                                        <p className="text-white font-bold mt-4">{rec.price}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
