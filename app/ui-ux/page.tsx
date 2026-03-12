"use client";

import { motion } from "framer-motion";
import PageHero from "@/components/shared/PageHero";
import { ExternalLink, Maximize2, Palette, Send, Layout } from "lucide-react";
import Image from "next/image";

const designs = [
    {
        title: "AI Writing Assistant",
        description: "An intelligent suggestion UI that blends clarity and conciseness. Features real-time rewrite suggestions and professional/casual tone toggles.",
        category: "Product Interface",
        image: "/ui-ux/ai-writing.png",
        accent: "#6370f5",
        icon: Send,
    },
    {
        title: "Prosy XO Game Board",
        description: "A dark-themed, immersive Tic Tac Toe experience with glowing neon interactions and dynamic player scoreboards.",
        category: "Game Design",
        image: "/ui-ux/psosy-xo.png",
        accent: "#a855f7",
        icon: Palette,
    },
    {
        title: "Premium Game Setup",
        description: "User-centric setup flow allowing personalization of game modes, AI difficulty levels, and side selection with clear visual feedback.",
        category: "User Experience",
        image: "/ui-ux/xo-setup.png",
        accent: "#f59e0b",
        icon: Layout,
    },
    {
        title: "Genie Apprentice Profile",
        description: "A gamified profile and settings interface featuring rank tracking, study progress visualization, and personalized theme selection.",
        category: "Mobile UI",
        image: "/ui-ux/genie-profile.png",
        accent: "#10b981",
        icon: ExternalLink,
    },
    {
        title: "Global Rankings Leaderboard",
        description: "A clean, high-contrast leaderboard focused on social competitive play, showcasing global ranks, friend scores, and top contenders.",
        category: "Interface Design",
        image: "/ui-ux/leaderboard.png",
        accent: "#ec4899",
        icon: Maximize2,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: "easeOut" },
    },
};

export default function UIUXPage() {
    return (
        <div className="pb-24">
            <PageHero
                eyebrow="UI/UX Showcase"
                title="Interfaces crafted with precision"
                description="A collection of specialized interface designs across mobile, web, and gaming platforms, focusing on aesthetics and user flows."
            />

            <section className="container-wide mt-12">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {designs.map((design, index) => (
                        <motion.div
                            key={design.title}
                            variants={cardVariants}
                            whileHover={{ y: -8 }}
                            className="group relative flex flex-col h-full glass glass-hover rounded-3xl overflow-hidden border border-white/[0.04] shadow-card transition-all duration-300"
                        >
                            {/* Design Preview Section */}
                            <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-800">
                                {/* Placeholder for user's images */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-surface-800/50 to-surface-900/80">
                                    <div
                                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 duration-500"
                                        style={{ backgroundColor: `${design.accent}20`, border: `1px solid ${design.accent}40` }}
                                    >
                                        <design.icon size={24} style={{ color: design.accent }} />
                                    </div>
                                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
                                        Mockup Required
                                    </p>
                                    <h4 className="text-white font-display font-bold text-lg leading-snug">
                                        {design.title}
                                    </h4>
                                    <div className="mt-4 px-4 py-1.5 rounded-full glass border border-white/10 text-[10px] text-slate-400">
                                        Save image to public/ui-ux/
                                    </div>
                                </div>

                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-surface-950 via-transparent to-transparent opacity-60" />
                            </div>

                            {/* Content Section */}
                            <div className="p-8 flex flex-col flex-1 gap-4">
                                <div className="flex items-center justify-between">
                                    <span
                                        className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
                                        style={{ backgroundColor: `${design.accent}15`, color: design.accent, border: `1px solid ${design.accent}30` }}
                                    >
                                        {design.category}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <h3 className="text-xl font-display font-bold text-white group-hover:text-brand-300 transition-colors">
                                        {design.title}
                                    </h3>
                                    <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
                                        {design.description}
                                    </p>
                                </div>

                                <div className="mt-auto pt-6 flex items-center justify-between border-t border-white/[0.04]">
                                    <button className="flex items-center gap-2 text-xs font-semibold text-slate-500 group-hover:text-brand-400 transition-colors uppercase tracking-widest">
                                        View Case Study <ExternalLink size={12} className="group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>

                            {/* Accent Glow */}
                            <div
                                className="absolute -bottom-1 -left-1 -right-1 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                                style={{ backgroundColor: design.accent, boxShadow: `0 0 15px ${design.accent}` }}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* CTA Section */}
            <section className="container-wide mt-24">
                <div className="glass rounded-[2rem] p-12 text-center relative overflow-hidden border border-brand-500/20 shadow-glow-sm">
                    <div className="absolute inset-0 bg-brand-500/5 pointer-events-none" />
                    <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                        <h2 className="text-3xl font-display font-bold text-white">Need a premium interface for your next big idea?</h2>
                        <p className="text-slate-400">I combine aesthetic excellence with functional precision to build digital products that users love and competitors envy.</p>
                        <div className="pt-4 flex items-center justify-center gap-4">
                            <button className="px-8 py-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold transition-all hover:shadow-glow hover:-translate-y-1">
                                Start a Conversation
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
