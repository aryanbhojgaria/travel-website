"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const footerLinks = {
    "Smart Features": [
        { label: "Packing Assistant", href: "/packing" },
        { label: "Food Finder", href: "/food" },
        { label: "Stay Options", href: "/stays" },
        { label: "Hidden Gems", href: "/hidden-gems" },
        { label: "Shopping", href: "/shopping" },
    ],
    "Plan & Explore": [
        { label: "Trip Planner", href: "/trip-planner" },
        { label: "AI Copilot", href: "/ai-copilot" },
        { label: "World Map", href: "/world-map" },
        { label: "Explore", href: "/search" },
        { label: "Dashboard", href: "/dashboard" },
    ],
    Support: [
        { label: "Help Center", href: "#" },
        { label: "Safety", href: "#" },
        { label: "Contact", href: "#" },
        { label: "About Us", href: "#" },
        { label: "Careers", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer className="relative z-10 mt-20">
            <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-2 space-y-4">
                        <Link href="/" className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg font-display font-bold gradient-text leading-tight">NomadNest</span>
                                <span className="text-[9px] uppercase tracking-[0.2em] text-slate-500 leading-tight">Home for Travellers</span>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            Your smart travel companion — plan packing, discover food, find hidden gems,
                            explore stays, and get AI-powered trip plans. Home for every traveller.
                        </p>
                        <div className="flex gap-3 pt-2">
                            {["twitter", "instagram", "youtube"].map((social) => (
                                <motion.a key={social} href="#" whileHover={{ scale: 1.1, y: -2 }}
                                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/50 transition-colors">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        {social === "twitter" && <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />}
                                        {social === "instagram" && <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>}
                                        {social === "youtube" && <><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></>}
                                    </svg>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="text-sm text-slate-400 hover:text-primary transition-colors">{link.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-14 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">© 2026 NomadNest. Home for Travellers. All rights reserved.</p>
                    <div className="flex gap-6">
                        {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((t) => (
                            <a key={t} href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">{t}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
