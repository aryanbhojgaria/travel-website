"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const travelPreferences = [
    { id: "beach", icon: "🏖️", label: "Beach & Islands" },
    { id: "mountain", icon: "🏔️", label: "Mountains & Hiking" },
    { id: "city", icon: "🏙️", label: "City Exploration" },
    { id: "culture", icon: "🎭", label: "Culture & History" },
    { id: "adventure", icon: "🪂", label: "Adventure Sports" },
    { id: "wildlife", icon: "🦁", label: "Wildlife & Safari" },
    { id: "food", icon: "🍜", label: "Food & Culinary" },
    { id: "wellness", icon: "🧘", label: "Wellness & Spa" },
];

const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 400 : -400, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -400 : 400, opacity: 0 }),
};

export default function OnboardingPage() {
    const [step, setStep] = useState(0);
    const [direction, setDirection] = useState(1);
    const [selectedPrefs, setSelectedPrefs] = useState<string[]>([]);
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });

    const goNext = () => { setDirection(1); setStep((s) => Math.min(s + 1, 2)); };
    const goPrev = () => { setDirection(-1); setStep((s) => Math.max(s - 1, 0)); };

    const togglePref = (id: string) => {
        setSelectedPrefs((prev) =>
            prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
        );
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6 py-24 relative">
            {/* BG Orbs */}
            <div className="absolute top-20 left-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px] floating" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-[140px] floating-delay" />

            <div className="w-full max-w-lg relative z-10">
                {/* Progress bar */}
                <div className="flex items-center gap-2 mb-10">
                    {[0, 1, 2].map((s) => (
                        <div key={s} className="flex-1 h-1.5 rounded-full overflow-hidden bg-white/10">
                            <motion.div
                                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                                initial={{ width: "0%" }}
                                animate={{ width: s <= step ? "100%" : "0%" }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                            />
                        </div>
                    ))}
                </div>

                {/* Steps */}
                <div className="glass-strong rounded-3xl p-8 md:p-10 relative overflow-hidden min-h-[420px]">
                    <AnimatePresence mode="wait" custom={direction}>
                        {step === 0 && (
                            <motion.div
                                key="welcome"
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.4 }}
                                className="space-y-6"
                            >
                                <div className="text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                                        className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary to-accent mx-auto flex items-center justify-center text-4xl mb-6"
                                    >
                                        ✈️
                                    </motion.div>
                                    <h2 className="text-3xl font-display font-bold text-white mb-3">
                                        Welcome to NomadNest
                                    </h2>
                                    <p className="text-slate-400">
                                        Your premium gateway to extraordinary travel experiences.
                                        Let&apos;s personalize your journey.
                                    </p>
                                </div>
                                <div className="space-y-4 pt-4">
                                    <div className="flex items-center gap-4 glass rounded-xl p-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-xl">🌍</div>
                                        <div>
                                            <p className="text-white text-sm font-semibold">150+ Countries</p>
                                            <p className="text-slate-500 text-xs">Destinations worldwide</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 glass rounded-xl p-4">
                                        <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-xl">⭐</div>
                                        <div>
                                            <p className="text-white text-sm font-semibold">AI-Powered</p>
                                            <p className="text-slate-500 text-xs">Personalized recommendations</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 glass rounded-xl p-4">
                                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center text-xl">🔒</div>
                                        <div>
                                            <p className="text-white text-sm font-semibold">Secure Booking</p>
                                            <p className="text-slate-500 text-xs">Best price guarantee</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 1 && (
                            <motion.div
                                key="signup"
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.4 }}
                                className="space-y-6"
                            >
                                <div className="text-center mb-2">
                                    <h2 className="text-2xl font-display font-bold text-white mb-2">Create Your Account</h2>
                                    <p className="text-slate-400 text-sm">Start your journey in seconds</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Full Name"
                                            className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                                        />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">👤</span>
                                    </div>
                                    <div className="relative group">
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="Email Address"
                                            className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                                        />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">✉️</span>
                                    </div>
                                    <div className="relative group">
                                        <input
                                            type="password"
                                            value={formData.password}
                                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            placeholder="Password"
                                            className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                                        />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">🔑</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded border border-white/20 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-sm bg-primary" />
                                    </div>
                                    <span className="text-slate-400 text-xs">I agree to the Terms of Service and Privacy Policy</span>
                                </div>
                                <div className="text-center text-sm text-slate-500 pt-2">
                                    or continue with
                                    <div className="flex justify-center gap-3 mt-3">
                                        {["G", "f", "🍎"].map((p) => (
                                            <button key={p} className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:bg-white/10 transition-all">
                                                {p}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="preferences"
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.4 }}
                                className="space-y-6"
                            >
                                <div className="text-center mb-2">
                                    <h2 className="text-2xl font-display font-bold text-white mb-2">Travel Preferences</h2>
                                    <p className="text-slate-400 text-sm">Select your favorite travel styles</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {travelPreferences.map((pref) => {
                                        const selected = selectedPrefs.includes(pref.id);
                                        return (
                                            <motion.button
                                                key={pref.id}
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.97 }}
                                                onClick={() => togglePref(pref.id)}
                                                className={`p-4 rounded-xl text-left transition-all duration-300 ${selected
                                                    ? "bg-primary/20 border border-primary/50 shadow-lg shadow-primary/10"
                                                    : "glass hover:bg-white/[0.06]"
                                                    }`}
                                            >
                                                <span className="text-2xl block mb-2">{pref.icon}</span>
                                                <span className={`text-sm font-medium ${selected ? "text-primary" : "text-slate-300"}`}>
                                                    {pref.label}
                                                </span>
                                            </motion.button>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Navigation buttons */}
                <div className="flex items-center justify-between mt-6">
                    <button
                        onClick={goPrev}
                        disabled={step === 0}
                        className="px-6 py-3 rounded-xl glass text-white text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-all"
                    >
                        ← Back
                    </button>
                    {step < 2 ? (
                        <button
                            onClick={goNext}
                            className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300"
                        >
                            Continue →
                        </button>
                    ) : (
                        <Link
                            href="/dashboard"
                            className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300"
                        >
                            Start Exploring 🚀
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
