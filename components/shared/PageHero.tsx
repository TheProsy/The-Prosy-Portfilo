"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
    eyebrow: string;
    title: string;
    description: string;
}

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
    return (
        <section className="relative pt-36 pb-16 overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-brand-800/15 blur-[100px] pointer-events-none" />

            <div className="container-wide relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-2xl"
                >
                    <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-3">
                        {eyebrow}
                    </p>
                    <h1 className="font-display font-black text-4xl md:text-5xl text-white leading-tight mb-4">
                        {title}
                    </h1>
                    <p className="text-lg text-slate-400 leading-relaxed">{description}</p>
                </motion.div>
            </div>
        </section>
    );
}
