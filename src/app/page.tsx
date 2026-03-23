"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

// Dynamically import heavy components for better compilation performance
const HeroBackground = dynamic(() => import("@/components/HeroBackground"), { ssr: false });
const FloatingHeroElements = dynamic(() => import("@/components/FloatingHeroElements"), { ssr: false });
const ScrollStory = dynamic(() => import("@/components/ScrollStory"), { ssr: false });
const InteractiveMap = dynamic(() => import("@/components/InteractiveMap"), { ssr: false });

/* ─── DATA ─── */
const allDestinations = [
  { id: 1, name: "Kyoto", country: "Japan", price: "$1,899", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80", tag: "Cultural" },
  { id: 2, name: "Santorini", country: "Greece", price: "$1,299", image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80", tag: "Trending" },
  { id: 3, name: "Maldives", country: "Indian Ocean", price: "$3,199", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80", tag: "Luxury" },
  { id: 4, name: "Swiss Alps", country: "Switzerland", price: "$2,499", image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80", tag: "Scenic" },
  { id: 5, name: "Bali", country: "Indonesia", price: "$899", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80", tag: "Relax" },
  { id: 6, name: "Patagonia", country: "Argentina", price: "$1,799", image: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80", tag: "Wild" },
];

const travelTools = [
  { id: "packing", title: "Packing Assistant", icon: "🧳", desc: "Never forget an essential again.", href: "/packing" },
  { id: "food", title: "Food Finder", icon: "🍜", desc: "Local eateries tailored to your diet.", href: "/food" },
  { id: "stays", title: "Hotels & Airbnb", icon: "🏨", desc: "Book the perfect stay anywhere.", href: "/stays" },
  { id: "gems", title: "Hidden Places", icon: "💎", desc: "Discover what the locals know.", href: "/hidden-gems" },
  { id: "shopping", title: "Shopping Explorer", icon: "🛍️", desc: "Markets, malls, and boutiques.", href: "/shopping" },
];

const faqs = [
  { question: "How does the AI Trip Planner work?", answer: "Our AI analyzes millions of travel itineraries, weather patterns, and local reviews to craft a personalized day-by-day plan instantly based on your preferences." },
  { question: "Is NomadNest free to use?", answer: "The basic Explore features are completely free. If you want unlimited AI planning, offline maps, and priority support, you can upgrade to a Voyager or Globetrotter plan." },
  { question: "Can I book flights and hotels directly here?", answer: "We aggregate the best options and connect you directly to the lowest-price providers for secure booking. Accommodations can be reserved via our Stays feature." },
  { question: "Does the Packing Assistant know the weather?", answer: "Yes! The Packing Assistant pulls live climate data for your travel dates to suggest weather-appropriate clothing and gear." }
];

/* ─── COMPONENTS ─── */
function Tooltip({ children, content }: { children: React.ReactNode; content: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative flex flex-col items-center" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-full mb-3 px-3 py-1.5 bg-white text-black text-xs font-medium rounded-lg whitespace-nowrap z-50 shadow-xl"
          >
            {content}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ExpandableFAQ({ item }: { item: { question: string; answer: string } }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div className="border-b border-white/10 overflow-hidden" initial={false}>
      <button onClick={() => setOpen(!open)} className="w-full py-6 flex items-center justify-between text-left focus:outline-none">
        <span className="text-lg font-display font-medium text-white/90 hover:text-white transition-colors">{item.question}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.3 }} className="text-white/50 text-2xl font-light ml-4">
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial="collapsed" animate="open" exit="collapsed"
            variants={{ open: { opacity: 1, height: "auto" }, collapsed: { opacity: 0, height: 0 } }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="pb-6 text-white/50 text-base leading-relaxed">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── MAIN PAGE ─── */
export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"signup" | "login">("signup");

  // Parallax
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  // Filter logic (Interaction 6: Live search filter)
  const filteredDestinations = useMemo(() =>
    allDestinations.filter(d =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.country.toLowerCase().includes(searchQuery.toLowerCase())
    ), [searchQuery]);

  // Form logic (Interaction 1: Form validation with inline feedback)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  // Reset form when modal opens or mode changes
  useEffect(() => {
    if (isModalOpen) {
      setEmail(modalMode === "signup" ? "" : "traveler@nomadnest.com");
      setPassword(modalMode === "signup" ? "" : "premium123");
      setErrors({});
    }
  }, [isModalOpen, modalMode]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: any = {};
    if (!email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = "Please enter a valid email";

    if (!password) newErrors.password = "Password is required";
    else if (password.length < 8) newErrors.password = "Password must be at least 8 characters";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(modalMode === "signup" ? "Account created successfully!" : "Logged in successfully!");
      setIsModalOpen(false);
    }
  };

  return (
    <main className="bg-[#000000] min-h-screen text-slate-200 selection:bg-white/20">

      {/* ─── MODAL WORKFLOW (Interaction 3: Modal popup) ─── */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.5, rotateX: 45, y: 100, opacity: 0, filter: "blur(20px)" }}
              animate={{ scale: 1, rotateX: 0, y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ scale: 0.8, rotateX: -20, y: 50, opacity: 0, filter: "blur(10px)" }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-10 overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)]"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all hover:scale-110 active:scale-95"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
              </button>

              <div className="mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-6">
                  <span className="text-2xl">🌍</span>
                </div>
                <h2 className="text-3xl font-display font-medium text-white mb-2 tracking-tight">
                  {modalMode === "signup" ? "Create an account" : "Welcome back"}
                </h2>
                <p className="text-white/40 text-sm font-light">
                  {modalMode === "signup"
                    ? "Join over 2M+ travellers around the world."
                    : "Please enter your details to continue your journey."}
                </p>
              </div>

              {/* Mode Toggle */}
              <div className="flex p-1 bg-white/5 border border-white/10 rounded-2xl mb-8 relative">
                <motion.div
                  className="absolute inset-1 bg-white rounded-xl z-0"
                  initial={false}
                  animate={{ x: modalMode === "signup" ? "0%" : "100%" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={{ width: "calc(50% - 4px)" }}
                />
                <button
                  onClick={() => setModalMode("signup")}
                  className={`flex-1 py-2.5 text-sm font-medium relative z-10 transition-colors duration-300 ${modalMode === "signup" ? "text-black" : "text-white/40"}`}
                >
                  Sign Up
                </button>
                <button
                  onClick={() => setModalMode("login")}
                  className={`flex-1 py-2.5 text-sm font-medium relative z-10 transition-colors duration-300 ${modalMode === "login" ? "text-black" : "text-white/40"}`}
                >
                  Log In
                </button>
              </div>

              <form onSubmit={handleAuth} className="space-y-4" noValidate>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors({ ...errors, email: undefined }) }}
                    className={`w-full px-5 py-4 rounded-2xl bg-white/5 border ${errors.email ? 'border-red-500/50' : 'border-white/10'} text-white placeholder-white/20 focus:outline-none focus:border-white/30 transition-all font-light`}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="text-red-400 text-[10px] mt-2 ml-1 font-medium uppercase tracking-wider">{errors.email}</motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors({ ...errors, password: undefined }) }}
                    className={`w-full px-5 py-4 rounded-2xl bg-white/5 border ${errors.password ? 'border-red-500/50' : 'border-white/10'} text-white placeholder-white/20 focus:outline-none focus:border-white/30 transition-all font-light`}
                  />
                  <AnimatePresence>
                    {errors.password && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="text-red-400 text-[10px] mt-2 ml-1 font-medium uppercase tracking-wider">{errors.password}</motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <button type="submit" className="w-full py-4 rounded-2xl bg-white text-black font-semibold hover:bg-white/90 hover:scale-[1.02] active:scale-95 transition-all mt-4 shadow-[0_10px_30px_rgba(255,255,255,0.15)]">
                  {modalMode === "signup" ? "Get Started" : "Sign In"}
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                <p className="text-center text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold mb-4">Or continue with</p>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-xs font-semibold hover:bg-white/10 transition-all active:scale-95">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 15.893 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>
                    Google
                  </button>
                  <button className="flex items-center justify-center gap-3 py-3 rounded-2xl bg-white/5 border border-white/10 text-white text-xs font-semibold hover:bg-white/10 transition-all active:scale-95">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" /></svg>
                    Facebook
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── HERO (#home) ─── */}
      <section id="home" ref={heroRef} className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden">
        {/* Cinematic Background Layer */}
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0">
          <HeroBackground />
        </motion.div>


        {/* Floating Parallax UI Elements */}
        <FloatingHeroElements />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-32 text-center flex flex-col items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
            }}
            className="flex flex-col items-center"
          >
            <h1 className="text-[4.5rem] sm:text-7xl md:text-[6.5rem] leading-[1] font-display font-medium text-white tracking-tighter mb-6 mix-blend-plus-lighter text-center flex flex-wrap justify-center gap-[2vw]">
              {["Home", "for", "Travellers."].map((word, i) => (
                <span key={i} className="inline-block overflow-hidden relative pb-2">
                  <motion.span
                    variants={{
                      hidden: { y: "100%", opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } },
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}
            className="text-lg md:text-xl text-white/60 font-light max-w-2xl mt-4 mb-12"
          >
            Curated stays, hidden gems, and AI-powered trip planning. A premium experience, designed for modern travellers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1 }}
            className="w-full max-w-2xl relative"
          >
            {/* Live Search Input */}
            <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 transition-all group hover:bg-white/[0.15]">
              <span className="pl-4 pr-2 text-white/50">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </span>
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-white text-lg placeholder-white/40 font-light py-3 px-2"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9, rotate: -2 }}
                onClick={() => setIsModalOpen(true)}
                className="ml-2 px-6 py-3 rounded-xl bg-white text-black font-medium transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
                Get Started
              </motion.button>
            </div>

            {/* Live Search Dropdown Results */}
            <AnimatePresence>
              {searchQuery.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -10, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(10px)" }}
                  className="absolute top-full mt-4 left-0 w-full bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 text-left"
                >
                  {filteredDestinations.length > 0 ? (
                    <div className="max-h-[300px] overflow-y-auto p-2">
                      {filteredDestinations.map(d => (
                        <Link key={d.id} href={`/destination/${d.id}`} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
                          <div className="w-12 h-12 rounded-lg bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${d.image})` }} />
                          <div>
                            <h4 className="text-white font-medium">{d.name}</h4>
                            <p className="text-white/50 text-sm">{d.country}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center text-white/50">No destinations found.</div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ─── SCROLL STORY JOURNEY ─── */}
      <ScrollStory />

      {/* ─── EXPLORE (#explore) ─── */}
      <section id="explore" className="py-32 px-6 border-t border-white/5 bg-[#000000]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <motion.h2 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl font-display font-medium text-white mb-4 tracking-tight">
                Trending Destinations
              </motion.h2>
              <motion.p initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: 0.2 }}
                className="text-white/50 text-lg max-w-xl font-light">
                Explore our handpicked selection of breathtaking locations crafted for unforgettable memories.
              </motion.p>
            </div>
            <Link href="/search" className="inline-flex items-center gap-2 text-white hover:text-white/70 transition-colors font-medium">
              View All <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allDestinations.map((dest, i) => (
              <motion.div key={dest.id}
                initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.7, delay: i * 0.1, ease: [0.215, 0.610, 0.355, 1.000] }}
              >
                <Link href={`/destination/${dest.id}`} className="block relative rounded-3xl overflow-hidden aspect-[4/5] bg-white/5 group">
                  <motion.div
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-full h-full relative z-10 hover-glow-shadow"
                  >
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" style={{ backgroundImage: `url('${dest.image}')` }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                      <span className="self-start px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-medium mb-auto border border-white/20 group-hover:bg-primary/50 group-hover:border-primary transition-all duration-500 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-white group-hover:bg-green-400"></span>
                        </span>
                        {dest.tag}
                      </span>
                      <div className="flex justify-between items-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <div>
                          <h3 className="text-3xl font-display font-medium text-white mb-2">{dest.name}</h3>
                          <p className="text-white/60 font-light">{dest.country}</p>
                        </div>
                        <span className="text-white font-medium bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 group-hover:border-white/30 transition-colors">{dest.price}</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INTERACTIVE MAP ─── */}
      <InteractiveMap />

      {/* ─── TRAVEL TOOLS (#tools) ─── */}
      <section id="tools" className="py-32 px-6 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
              className="text-4xl md:text-5xl font-display font-medium text-white mb-4 tracking-tight">
              Your Smart Tools
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: 0.1 }}
              className="text-white/50 text-lg max-w-2xl mx-auto font-light">
              Everything you need for a seamless journey, beautifully integrated in one place.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
            {travelTools.map((tool, i) => (
              <motion.div key={tool.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: i * 0.1 }}>
                <Tooltip content={tool.desc}>
                  <Link href={tool.href} className="group flex flex-col items-center p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer w-full text-center">
                    <span className="text-4xl md:text-5xl mb-6 group-hover:scale-110 transition-transform duration-500">{tool.icon}</span>
                    <h3 className="text-sm md:text-base font-medium text-white/90 group-hover:text-white">{tool.title}</h3>
                  </Link>
                </Tooltip>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ (#faq) ─── */}
      <section id="faq" className="py-32 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
            className="text-4xl font-display font-medium text-white mb-12 tracking-tight text-center">
            Frequently Asked Questions
          </motion.h2>

          <div className="border-t border-white/10">
            {faqs.map((faq, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                <ExpandableFAQ item={faq} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
