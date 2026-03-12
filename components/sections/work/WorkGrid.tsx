"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const categories = ["All", "Web Dev", "UI/UX", "Product", "AI"];

const projects = [
    {
        title: "IG Squad Web",
        role: "Frontend Developer",
        category: "Web Dev",
        description: "A comprehensive web application deployed on Firebase.",
        stack: ["React", "Firebase", "Web"],
        url: "https://ig-squad-web.web.app/",
        accent: "#6370f5",
        emoji: "🌐",
        year: "2024",
    },
    {
        title: "AI Studio Drive App",
        role: "AI Engineer",
        category: "AI",
        description: "An AI-powered application built with AI Studio integration.",
        stack: ["AI Studio", "Generative AI"],
        url: "https://ai.studio/apps/drive/1XWkCB2aT5-jwKS9AYpilxoGO486OYe--",
        accent: "#34d399",
        emoji: "🧠",
        year: "2024",
    },
    {
        title: "AI Studio App Hub",
        role: "AI Developer",
        category: "AI",
        description: "Interactive AI application utilizing advanced language models.",
        stack: ["AI Studio", "Prompt Engineering"],
        url: "https://ai.studio/apps/b21a559f-f86f-481f-83d9-bbbc2f091feb",
        accent: "#f59e0b",
        emoji: "🤖",
        year: "2024",
    },
    {
        title: "AI Studio Toolkit",
        role: "AI Developer",
        category: "AI",
        description: "Specialized AI tool built on Google's AI Studio platform.",
        stack: ["AI Studio", "LLM"],
        url: "https://ai.studio/apps/402fc892-7cdb-45e1-8d6c-515913ad3712",
        accent: "#ec4899",
        emoji: "⚙️",
        year: "2024",
    },
    {
        title: "Jolly Wad Prototype",
        role: "UI/UX Designer",
        category: "UI/UX",
        description: "Interactive UI prototype and design system published via Figma.",
        stack: ["Figma", "UI Design", "Prototyping"],
        url: "https://jolly-wad-92895886.figma.site/",
        accent: "#8b5cf6",
        emoji: "🎨",
        year: "2024",
    },
    {
        title: "Inspiring Biscochitos",
        role: "Web Developer",
        category: "Web Dev",
        description: "A fast, responsive web application deployed on Netlify.",
        stack: ["Next.js", "Netlify", "React"],
        url: "https://inspiring-biscochitos-6933b1.netlify.app",
        accent: "#06b6d4",
        emoji: "🚀",
        year: "2024",
    },
    {
        title: "v0 PT AC Game",
        role: "Frontend Engineer",
        category: "Web Dev",
        description: "An interactive game prototype generated with v0.",
        stack: ["React", "v0", "TailwindCSS"],
        url: "https://v0-pt-ac-game-26.vercel.app/",
        accent: "#10b981",
        emoji: "🎮",
        year: "2024",
    },
    {
        title: "Birthday Countdown App",
        role: "Frontend Developer",
        category: "Product",
        description: "A fun and interactive offline birthday countdown application.",
        stack: ["React", "v0", "Vercel"],
        url: "https://v0-offline-birthday-countdown-app.vercel.app/",
        accent: "#f43f5e",
        emoji: "🎂",
        year: "2024",
    },
    {
        title: "Witness Pen Design",
        role: "Product Designer",
        category: "Product",
        description: "A sleek landing page showcasing a minimal pen design concept.",
        stack: ["React", "UI/UX", "TailwindCSS"],
        url: "https://v0-witness-pen-design.vercel.app/",
        accent: "#64748b",
        emoji: "🖋️",
        year: "2024",
    },
    {
        title: "Developer Portfolio",
        role: "Frontend Developer",
        category: "Web Dev",
        description: "A modern developer portfolio template built with React and Tailwind.",
        stack: ["React", "v0", "TailwindCSS"],
        url: "https://v0-developer-portfolio-website-eight-jade.vercel.app/",
        accent: "#0ea5e9",
        emoji: "💻",
        year: "2024",
    },
];

export default function WorkGrid() {
    const [active, setActive] = useState("All");

    const filtered = active === "All"
        ? projects
        : projects.filter((p) => p.category === active);

    return (
        <section className="section-padding">
            <div className="container-wide">
                {/* Filter tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-wrap gap-2 mb-10"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${active === cat
                                ? "bg-brand-600 text-white shadow-glow-sm"
                                : "glass text-slate-400 hover:text-white hover:border-brand-500/30"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Grid */}
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project) => (
                            <motion.div
                                key={project.url}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.35 }}
                                whileHover={{ y: -5 }}
                            >
                                <Link href={project.url} target="_blank" rel="noopener noreferrer" className="block group h-full">
                                    <div className="h-full glass glass-hover rounded-2xl p-6 flex flex-col gap-4 shadow-card">
                                        <div className="flex items-start justify-between gap-2">
                                            <span className="text-4xl">{project.emoji}</span>
                                            <div className="flex flex-col items-end gap-1.5">
                                                <span
                                                    className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                                                    style={{
                                                        background: `${project.accent}18`,
                                                        color: project.accent,
                                                    }}
                                                >
                                                    {project.category}
                                                </span>
                                                <span className="text-xs text-slate-600">{project.year}</span>
                                            </div>
                                        </div>

                                        <div className="flex-1 space-y-2">
                                            <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-300 transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-xs text-slate-500">{project.role}</p>
                                            <p className="text-sm text-slate-400 leading-relaxed">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.04]">
                                            {project.stack.map((t) => (
                                                <span key={t} className="px-2 py-0.5 rounded text-xs text-slate-500 bg-white/[0.04]">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="flex items-center gap-1 text-xs font-medium text-slate-500 group-hover:text-brand-400 transition-colors">
                                            View project <ExternalLink size={11} className="group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
