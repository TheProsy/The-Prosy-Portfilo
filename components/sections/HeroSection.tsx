"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import BrandLogo from "@/components/shared/BrandLogo";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), {
    ssr: false,
    loading: () => null,
});

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Particle background */}
            <ParticleField />

            {/* Radial glow */}
            <div className="absolute inset-0 bg-hero-glow pointer-events-none" />

            {/* Grid dot pattern */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: "radial-gradient(circle, #6370f5 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                }}
            />

            {/* Brand Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none overflow-hidden">
                <BrandLogo size={800} showText={false} className="rotate-12 scale-150" />
            </div>

            <div className="container-wide relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl pt-12 md:pt-0"
                >
                    {/* Brand Logo & Availability badge */}
                    <div className="flex flex-col gap-8 mb-10">
                        <motion.div variants={itemVariants} className="flex items-center gap-4">
                            <BrandLogo size={64} showText={false} color="#6370f5" />
                            <div className="h-10 w-[1px] bg-white/10 hidden sm:block" />
                            <motion.div 
                                animate={{ y: [0, -4, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            >
                                <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider glass-luminous border-accent-500/20 text-accent-400">
                                    <span className="w-2 h-2 rounded-full bg-accent-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse" />
                                    Available for new projects
                                </span>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Main headline */}
                    <motion.h1
                        variants={itemVariants}
                        className="font-display font-black tracking-tighter leading-[0.95] perspective-1000"
                    >
                        <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-[7rem] text-white glow-text-sm">
                            The Prosy
                        </span>
                        <div className="h-2 sm:h-4" />
                        <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gradient-brand italic">
                            Web Developer
                        </span>
                        <span className="block text-2xl sm:text-3xl md:text-4xl text-slate-500 mt-4 font-light tracking-tight">
                            & Product Designer
                        </span>
                    </motion.h1>

                    {/* Brand statement */}
                    <motion.p
                        variants={itemVariants}
                        className="mt-8 text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed font-light"
                    >
                        Crafting <span className="text-white font-normal underline decoration-brand-500/30 decoration-2 underline-offset-4">immersive digital experiences</span> that blend{" "}
                        <span className="text-brand-300 font-medium">design</span>,{" "}
                        <span className="text-brand-300 font-medium">code</span>, and{" "}
                        <span className="text-accent-400 font-medium italic">intelligence</span>.
                    </motion.p>

                    {/* Role pills */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap gap-2.5 mt-10"
                    >
                        {[
                            "Web Developer",
                            "UI/UX Analyst",
                            "Product Designer",
                            "Prompt Engineer",
                        ].map((role) => (
                            <span
                                key={role}
                                className="px-5 py-2 text-[11px] font-bold uppercase tracking-widest rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-brand-300 hover:border-brand-500/30 transition-all duration-300 cursor-default"
                            >
                                {role}
                            </span>
                        ))}
                    </motion.div>

                    {/* CTA Buttons - UX: Pilled and Luminous */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-4 mt-12"
                    >
                        <Link
                            href="/work"
                            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-brand-600 text-white font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-luminous-lg hover:-translate-y-1 overflow-hidden"
                        >
                            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                            Explore Work
                            <ArrowRight
                                size={18}
                                className="group-hover:translate-x-1 transition-transform"
                            />
                        </Link>
                        <a
                            href="/resume.pdf"
                            download
                            className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full glass-luminous border-white/10 hover:border-brand-500/40 text-slate-200 hover:text-white font-bold text-sm tracking-wide transition-all duration-300 hover:-translate-y-1"
                        >
                            <Download size={16} />
                            Download Resume
                        </a>
                        <Link
                            href="/contact"
                            className="group inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full text-slate-500 hover:text-white font-bold text-sm tracking-wide transition-all duration-300 hover:bg-white/5"
                        >
                            <Mail size={16} />
                            Contact Me
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-xs text-slate-600 uppercase tracking-widest">
                        Scroll
                    </span>
                    <div className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center pt-1.5">
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            className="w-1 h-2 rounded-full bg-brand-500"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
