"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function MiniCTA() {
    return (
        <section className="section-padding">
            <div className="container-wide">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.7 }}
                    className="relative overflow-hidden rounded-3xl p-10 md:p-16 text-center"
                >
                    {/* Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-950 via-surface-700 to-surface-800" />
                    <div className="absolute inset-0 bg-hero-glow opacity-50" />
                    <div
                        className="absolute inset-0 opacity-[0.03]"
                        style={{
                            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                            backgroundSize: "24px 24px",
                        }}
                    />

                    {/* Glowing orb */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-brand-600/10 blur-3xl pointer-events-none" />

                    <div className="relative z-10 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium">
                            <Sparkles size={14} />
                            Open to Opportunities
                        </div>

                        <h2 className="font-display font-black text-3xl md:text-5xl text-white tracking-tight">
                            Ready to build something{" "}
                            <span className="text-gradient">great?</span>
                        </h2>

                        <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
                            Whether you&apos;re looking for a developer, a designer, or both —
                            I&apos;m here to craft something exceptional.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <Link
                                href="/contact"
                                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold transition-all duration-200 hover:shadow-glow hover:-translate-y-0.5"
                            >
                                Let&apos;s Talk
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/work"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-white/10 hover:border-brand-500/30 text-slate-300 hover:text-white font-semibold transition-all duration-200"
                            >
                                See My Work
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
