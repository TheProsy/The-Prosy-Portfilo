"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutStory() {
    return (
        <section className="section-padding border-t border-white/[0.04] relative overflow-hidden">
            <div className="container-narrow">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7 }}
                        className="space-y-6"
                    >
                        <div>
                            <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
                                The Story
                            </p>
                            <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
                                Driven by design, powered by code
                            </h2>
                        </div>
                        <div className="space-y-4 text-slate-400 text-sm leading-relaxed">
                            <p>
                                My journey into web development didn&apos;t start with a desire to just write code. It started with an obsession for how things look, feel, and function. I wanted to build spaces on the internet that people actually enjoyed visiting.
                            </p>
                            <p>
                                Over the years, I&apos;ve realized that the best products aren&apos;t just functional—they are emotional. A beautiful interface builds trust. A snappy, intuitive interaction creates joy. A well-architected backend ensures it all works seamlessly when it matters most.
                            </p>
                            <p>
                                Whether I&apos;m designing a premium SaaS dashboard, engineering an AI-powered assistant, or writing complex prompt chains, my philosophy remains the same: <span className="text-slate-200 font-medium">technology should feel invisible, and the user experience should be unforgettable.</span>
                            </p>
                            <p>
                                When I&apos;m not pushing pixels or wrangling React components, you can find me exploring the latest in generative AI, studying great typography, or trying to perfect my coffee brew.
                            </p>
                        </div>
                    </motion.div>

                    {/* Image / Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Decorative glow */}
                        <div className="absolute inset-0 bg-brand-500/20 blur-[80px] rounded-full" />

                        <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden glass border border-white/10 p-2">
                            <div className="w-full h-full rounded-2xl bg-surface-800 flex items-center justify-center relative overflow-hidden">
                                {/* Replace with an actual image when available */}
                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle, #6370f5 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                                <div className="text-center z-10 px-6">
                                    <div className="w-20 h-20 mx-auto rounded-full bg-brand-500/20 border border-brand-500/30 flex items-center justify-center mb-4">
                                        <span className="text-3xl">☕</span>
                                    </div>
                                    <p className="text-slate-300 font-medium font-display text-lg">Designer & Developer</p>
                                    <p className="text-slate-500 text-sm mt-1">Based in the Digital World</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating elements */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -bottom-6 -left-6 glass px-5 py-3 rounded-2xl border border-white/10 shadow-xl"
                        >
                            <p className="text-xs text-slate-400 font-medium">Always <span className="text-brand-400 font-bold">Learning</span></p>
                        </motion.div>
                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute -top-6 -right-6 glass px-5 py-3 rounded-2xl border border-white/10 shadow-xl"
                        >
                            <p className="text-xs text-slate-400 font-medium">Pixel <span className="text-accent-400 font-bold">Perfect</span></p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
