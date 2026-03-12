"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Brain, Shield } from "lucide-react";

const pillars = [
    {
        icon: Code2,
        title: "Web Development",
        description:
            "Performant, scalable, and maintainable code is my baseline. I build full-stack applications using modern frameworks and best practices.",
        color: "#6370f5",
    },
    {
        icon: Palette,
        title: "UI/UX & Product Design",
        description:
            "Design thinking drives everything I build. I craft interfaces that are not just beautiful, but deeply intuitive and human-centered.",
        color: "#f59e0b",
    },
    {
        icon: Brain,
        title: "Prompt Engineering & AI",
        description:
            "I leverage AI as a creative and technical partner — from generating UI components to building intelligent workflow automation.",
        color: "#34d399",
    },
    {
        icon: Shield,
        title: "Cybersecurity Awareness",
        description:
            "Security is never an afterthought. I integrate best practices into everything from authentication to API design.",
        color: "#8b5cf6",
    },
];

export default function AboutPhilosophy() {
    return (
        <section className="section-padding border-t border-white/[0.04]">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
                        My Approach
                    </p>
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
                        Four pillars of craft
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {pillars.map((pillar, i) => (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="glass glass-hover rounded-2xl p-6 space-y-4"
                        >
                            <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center"
                                style={{ background: `${pillar.color}20`, border: `1px solid ${pillar.color}30` }}
                            >
                                <pillar.icon size={20} style={{ color: pillar.color }} />
                            </div>
                            <div>
                                <h3 className="font-display font-bold text-lg text-white mb-1.5">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {pillar.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
