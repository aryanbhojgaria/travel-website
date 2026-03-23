"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message { role: "user" | "ai"; text: string; cards?: CardData[]; }
interface CardData { icon: string; title: string; items: any[]; type?: "list" | "tickets"; }

const sampleResponses: Record<string, { text: string; cards: CardData[] }> = {
    paris: {
        text: "Here's your personalized Paris trip plan! I've curated the best experiences based on your preferences.",
        cards: [
            {
                type: "tickets", icon: "🎫", title: "Book Transport", items: [
                    { label: "✈️ Flight: NY to Paris (Roundtrip)", action: "from $450" },
                    { label: "🚆 Train: London to Paris (Eurostar)", action: "from €89" }
                ]
            },
            {
                icon: "📋", title: "4-Day Itinerary", items: [
                    "Day 1: Eiffel Tower → Seine River Cruise → Montmartre sunset",
                    "Day 2: Louvre Museum → Tuileries Garden → Café hopping in Le Marais",
                    "Day 3: Versailles day trip → Evening at Champs-Élysées",
                    "Day 4: Sacré-Cœur → vintage shopping → farewell dinner"
                ]
            },
            {
                icon: "🏨", title: "Stay Options", items: [
                    "Hotel Le Marais — $180/night ⭐4.8", "Airbnb Latin Quarter — $95/night ⭐4.6"
                ]
            }
        ]
    },
    japan: {
        text: "Your Japan adventure awaits! Here's a curated plan covering culture, food, and hidden treasures.",
        cards: [
            {
                type: "tickets", icon: "🎫", title: "Book Transport", items: [
                    { label: "✈️ Flight to Tokyo (NRT)", action: "from $750" },
                    { label: "🚅 Japan Rail Pass (7 Days)", action: "$210" }
                ]
            },
            {
                icon: "📋", title: "5-Day Itinerary", items: [
                    "Day 1: Tokyo — Shibuya Crossing, Meiji Shrine",
                    "Day 2: Tokyo — Tsukiji Fish Market, Akihabara",
                    "Day 3: Kyoto — Fushimi Inari, Arashiyama",
                    "Day 4: Kyoto — Kinkaku-ji, Tea Ceremony",
                    "Day 5: Osaka — Dotonbori, Osaka Castle"
                ]
            },
            {
                icon: "🏨", title: "Stay Options", items: [
                    "Shinjuku Prince Hotel — $120/night", "Kyoto Ryokan (Traditional) — $250/night"
                ]
            }
        ]
    },
    generic: {
        text: "I can absolutely help you plan that trip! Here is an AI-generated starting point and ticket options based on available real-time data.",
        cards: [
            {
                type: "tickets", icon: "🎫", title: "Book Transport", items: [
                    { label: "✈️ Find Best Flight Deals", action: "Search Now" },
                    { label: "🚆 Find Train/Bus Routes", action: "Search Now" }
                ]
            },
            {
                icon: "📋", title: "Suggested Itinerary Ideas", items: [
                    "Day 1: Arrive & explore the city center, grab local dinner",
                    "Day 2: Visit top 3 historical monuments & museums",
                    "Day 3: Day trip to a nearby natural attraction",
                    "Day 4: Free day for shopping, cafes, and relaxation"
                ]
            },
            {
                icon: "🏨", title: "Stay Options", items: [
                    "Luxury Resort — $200+/night ⭐4.9", "Boutique Hotel Center — $120/night ⭐4.7", "Budget Friendly Hostel — $40/night ⭐4.4"
                ]
            }
        ]
    }
};

const suggestions = [
    "Plan a 4-day trip to Paris with flights from NY.",
    "Plan a 5-day Japan adventure and direct flights.",
    "Show me train tickets and a weekend itinerary for Rome.",
];

export default function AICopilotPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const sendMessage = (text: string) => {
        if (!text.trim()) return;
        const userMessage: Message = { role: "user", text };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        setTimeout(() => {
            const lower = text.toLowerCase();
            let response = sampleResponses.generic; // default fallback
            if (lower.includes("paris") || lower.includes("france")) response = sampleResponses.paris;
            else if (lower.includes("japan") || lower.includes("tokyo") || lower.includes("kyoto")) response = sampleResponses.japan;

            const aiMessage: Message = { role: "ai", text: response.text, cards: response.cards };
            setMessages((prev) => [...prev, aiMessage]);
            setIsTyping(false);
        }, 2500);
    };

    return (
        <div className="min-h-screen pt-28 pb-6 px-6">
            <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
                {/* Header */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6 shrink-0">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-primary mb-3">
                        <motion.span animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>🤖</motion.span>
                        AI-Powered
                    </div>
                    <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
                        AI Travel <span className="gradient-text">Copilot</span>
                    </h1>
                    <p className="text-slate-400 text-sm">Tell me where you want to go — I&apos;ll plan everything.</p>
                </motion.div>

                {/* Chat area */}
                <div className="flex-1 overflow-y-auto space-y-4 pr-2 pb-4 scrollbar-thin">
                    {messages.length === 0 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full">
                            <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="text-6xl mb-6">🌍</motion.div>
                            <p className="text-slate-400 mb-6 text-center">Try one of these prompts to get started:</p>
                            <div className="space-y-2 max-w-lg w-full">
                                {suggestions.map((s) => (
                                    <motion.button key={s} whileHover={{ scale: 1.02 }} onClick={() => sendMessage(s)}
                                        className="w-full text-left px-5 py-3.5 rounded-xl glass text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all">
                                        &ldquo;{s}&rdquo;
                                    </motion.button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    <AnimatePresence>
                        {messages.map((msg, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.3 }} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[85%] ${msg.role === "user" ? "" : "w-full"}`}>
                                    <div className={`rounded-2xl p-4 ${msg.role === "user" ? "bg-gradient-to-r from-primary to-accent text-white ml-auto" : "glass-strong"
                                        }`}>
                                        <p className={`text-sm ${msg.role === "user" ? "text-white" : "text-slate-300"}`}>{msg.text}</p>
                                    </div>
                                    {msg.cards && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                                            {msg.cards.map((card, ci) => (
                                                <motion.div key={ci} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: ci * 0.15 }} className="glass rounded-xl p-4 hover:glow transition-all duration-300">
                                                    <div className="flex items-center gap-2 mb-3">
                                                        <span className="text-xl">{card.icon}</span>
                                                        <h4 className="text-sm font-display font-bold text-white">{card.title}</h4>
                                                    </div>
                                                    <ul className="space-y-1.5 flex flex-col items-center">
                                                        {card.items.map((item: any, ii: number) => {
                                                            if (card.type === "tickets") {
                                                                return (
                                                                    <button key={ii} onClick={() => alert(`Booking flow initiated for: ${item.label}`)} className="w-full mt-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-medium transition-all flex justify-between items-center border border-white/10 group">
                                                                        <span className="text-left text-slate-300 group-hover:text-white transition-colors">{item.label}</span>
                                                                        <span className="text-primary group-hover:text-white transition-colors bg-primary/10 group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] px-3 py-1.5 rounded-md whitespace-nowrap">{item.action}</span>
                                                                    </button>
                                                                );
                                                            }
                                                            return (
                                                                <li key={ii} className="text-xs text-slate-400 flex items-start gap-2 w-full">
                                                                    <span className="text-primary mt-0.5">•</span>
                                                                    <span className="text-left leading-relaxed">{item}</span>
                                                                </li>
                                                            );
                                                        })}
                                                    </ul>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                            <div className="glass rounded-2xl px-5 py-3 flex items-center gap-2">
                                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, repeatDelay: 0 }}
                                    className="w-2 h-2 rounded-full bg-primary" />
                                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                                    className="w-2 h-2 rounded-full bg-primary" />
                                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
                                    className="w-2 h-2 rounded-full bg-primary" />
                                <span className="text-slate-500 text-xs ml-2">AI is thinking...</span>
                            </div>
                        </motion.div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                {/* Input */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="shrink-0 pt-4">
                    <div className="glass-strong rounded-2xl p-3 flex items-center gap-3">
                        <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                            placeholder="Tell me about your dream trip..."
                            className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none px-2" />
                        <button onClick={() => sendMessage(input)} disabled={!input.trim() || isTyping}
                            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all disabled:opacity-30">
                            Send ✈️
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
