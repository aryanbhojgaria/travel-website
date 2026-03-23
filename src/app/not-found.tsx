"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFoundPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
            {/* BG orbs */}
            <div className="absolute top-20 left-20 w-80 h-80 bg-primary/10 rounded-full blur-[120px] floating" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-[140px] floating-delay" />

            <div className="relative z-10 text-center max-w-lg">
                {/* Animated airplane */}
                <motion.div
                    className="relative mx-auto mb-8 w-48 h-48"
                >
                    {/* Globe */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                        className="absolute inset-8 rounded-full border-2 border-dashed border-white/10"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                        className="absolute inset-4 rounded-full border border-dashed border-primary/20"
                    />

                    {/* Airplane flying around */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
                        className="absolute inset-0"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl">
                            ✈️
                        </div>
                    </motion.div>

                    {/* Globe center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                            <span className="text-4xl">🌍</span>
                        </div>
                    </div>
                </motion.div>

                {/* 404 text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-8xl font-display font-bold gradient-text mb-4">404</h1>
                    <h2 className="text-2xl font-display font-bold text-white mb-3">
                        Looks like you&apos;re lost
                    </h2>
                    <p className="text-slate-400 mb-8">
                        The page you&apos;re looking for doesn&apos;t exist or has been moved.
                        Let&apos;s get you back to your journey.
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:shadow-2xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                            <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                        Return to Home
                    </Link>
                    <Link
                        href="/search"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass text-white font-semibold hover:bg-white/10 transition-all duration-300"
                    >
                        Explore Destinations
                    </Link>
                </motion.div>

                {/* Fun suggestion */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-12 glass rounded-2xl p-6 text-left"
                >
                    <p className="text-slate-400 text-sm mb-3">While you&apos;re here, how about these destinations?</p>
                    <div className="flex gap-3">
                        {[
                            { emoji: "🏖️", name: "Bali" },
                            { emoji: "🗻", name: "Swiss Alps" },
                            { emoji: "🌸", name: "Kyoto" },
                        ].map((d) => (
                            <Link
                                key={d.name}
                                href="/search"
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-sm text-white"
                            >
                                <span>{d.emoji}</span>
                                {d.name}
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
