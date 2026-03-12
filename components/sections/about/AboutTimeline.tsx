"use client";

import { motion } from "framer-motion";

const milestones = [
    {
        year: "2021",
        title: "First Line of Code",
        description: "Started the journey with HTML and CSS, building small projects and falling in love with the craft.",
        color: "#6370f5",
    },
    {
        year: "2022",
        title: "JavaScript & React",
        description: "Dove deep into JavaScript and React, shipping my first real web applications and building a foundation in frontend development.",
        color: "#34d399",
    },
    {
        year: "2023",
        title: "Full-Stack & Design",
        description: "Expanded into backend development, databases, and UI/UX design. Started working with Node.js, Supabase, and Figma professionally.",
        color: "#f59e0b",
    },
    {
        year: "2024",
        title: "AI & Product Thinking",
        description: "Integrated AI into workflows, mastered prompt engineering, and began combining product design thinking with technical execution.",
        color: "#8b5cf6",
    },
    {
        year: "2025+",
        title: "The Prosy Brand",
        description: "Launched as an independent developer and designer, building premium products and collaborating with clients worldwide.",
        color: "#ec4899",
    },
];

export default function AboutTimeline() {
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
                        Career Journey
                    </p>
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
                        How I got here
                    </h2>
                </motion.div>

                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-brand-500 via-brand-800 to-transparent" />

                    <div className="space-y-8">
                        {milestones.map((m, i) => (
                            <motion.div
                                key={m.year}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                                className="flex gap-6 relative"
                            >
                                {/* Dot */}
                                <div
                                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 border-surface-900 z-10"
                                    style={{ background: `${m.color}20`, borderColor: m.color }}
                                >
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: m.color }} />
                                </div>

                                {/* Content */}
                                <div className="pb-2">
                                    <div className="flex items-center gap-3 mb-1.5">
                                        <span
                                            className="text-xs font-bold px-2 py-0.5 rounded"
                                            style={{ background: `${m.color}20`, color: m.color }}
                                        >
                                            {m.year}
                                        </span>
                                        <h3 className="font-display font-bold text-white">{m.title}</h3>
                                    </div>
                                    <p className="text-sm text-slate-400 leading-relaxed">{m.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
