"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

const navLinks = [
    { label: "Home", href: "/#home" },
    { label: "Explore", href: "/#explore" },
    { label: "Tools", href: "/#tools" },
    { label: "FAQ", href: "/#faq" },
];

const featureLinks = [
    { label: "Trip Planner", href: "/trip-planner" },
    { label: "AI Copilot", href: "/ai-copilot" },
    { label: "World Map", href: "/world-map" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Packing", href: "/packing" },
    { label: "Food", href: "/food" },
    { label: "Stays", href: "/stays" },
    { label: "Shopping", href: "/shopping" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        if (pathname === "/") {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
                setMobileOpen(false);
            }
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} /* anime.js style easeOutExpo */
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/10 py-3" : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Minimalist Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <motion.div
                        whileHover={{ rotate: 90 }}
                        transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
                        className="w-8 h-8 rounded-full border border-white flex items-center justify-center bg-white text-black font-display font-bold text-lg"
                    >
                        N
                    </motion.div>
                    <span className="text-xl font-display font-medium tracking-tight text-white">NomadNest</span>
                </Link>

                {/* Desktop links */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            onClick={(e) => link.href.startsWith("/#") && handleScroll(e, link.href.replace("/", ""))}
                            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}

                    {/* Feature Links directly in Header for quick access */}
                    <div className="h-4 w-px bg-white/20 mx-2" />

                    {featureLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`text-sm font-medium transition-colors ${pathname === link.href ? "text-white" : "text-white/50 hover:text-white"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Link
                        href="/profile"
                        className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                    >
                        Profile
                    </Link>
                </div>

                {/* Mobile menu toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none"
                >
                    <motion.span animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="w-6 h-[2px] bg-white block transition-transform" />
                    <motion.span animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }} className="w-6 h-[2px] bg-white block transition-opacity" />
                    <motion.span animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="w-6 h-[2px] bg-white block transition-transform" />
                </button>
            </div>

            {/* Mobile menu drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-6 py-6 flex flex-col gap-6">
                            <div className="flex flex-col gap-4">
                                <h4 className="text-xs uppercase tracking-[0.2em] text-white/40 font-semibold">Menu</h4>
                                {navLinks.map((link) => (
                                    <Link key={link.label} href={link.href} onClick={(e) => link.href.startsWith("/#") && handleScroll(e, link.href.replace("/", ""))}
                                        className="text-2xl font-display font-medium text-white/80 hover:text-white">
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                            <div className="flex flex-col gap-4">
                                <h4 className="text-xs uppercase tracking-[0.2em] text-white/40 font-semibold">Features</h4>
                                {featureLinks.map((link) => (
                                    <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                                        className="text-lg font-medium text-white/60 hover:text-white">
                                        {link.label}
                                    </Link>
                                ))}
                                <Link href="/profile" onClick={() => setMobileOpen(false)} className="text-lg font-medium text-white/60 hover:text-white">
                                    Profile
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
