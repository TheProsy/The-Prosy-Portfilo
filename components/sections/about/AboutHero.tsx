"use client";

import { motion } from "framer-motion";
import BrandLogo from "@/components/shared/BrandLogo";

export default function AboutHero() {
    return (
        <section className="relative pt-36 pb-20 overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-brand-800/20 blur-[100px] pointer-events-none" />

            <div className="container-narrow relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-3">
                        About Me
                    </p>
                    <h1 className="font-display font-black text-4xl md:text-6xl text-white leading-tight mb-6">
                        Building the web,{" "}
                        <span className="text-gradient">one pixel at a time</span>
                    </h1>
                    <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
                        I&apos;m <span className="text-white font-medium">The Prosy</span>{" "}
                        — a multidisciplinary creator at the intersection of web development,
                        product design, and artificial intelligence. I don&apos;t just build
                        websites; I craft digital experiences that feel intentional,
                        beautiful, and alive.
                    </p>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-6 flex items-center gap-3"
                    >
                        <BrandLogo size={30} showText={false} color="#6370f5" />
                        <span className="font-display italic text-slate-500 text-sm tracking-widest">— The Prosy</span>
                    </motion.div>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12"
                >
                    {[
                        { value: "3+", label: "Years Experience" },
                        { value: "20+", label: "Projects Shipped" },
                        { value: "5+", label: "Design Systems" },
                        { value: "100%", label: "Client Satisfaction" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="glass rounded-xl p-4 text-center border border-white/[0.04]"
                        >
                            <div className="font-display font-black text-2xl md:text-3xl text-gradient-brand">
                                {stat.value}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
