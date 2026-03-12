"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const projects = [
    {
        title: "IG Squad Web",
        role: "Frontend Developer",
        category: "Web Dev",
        description:
            "A comprehensive web application deployed on Firebase.",
        stack: ["React", "Firebase", "Web"],
        url: "https://ig-squad-web.web.app/",
        accent: "#6370f5",
        emoji: "🌐",
    },
    {
        title: "AI Studio Drive App",
        role: "AI Engineer",
        category: "AI",
        description:
            "An AI-powered application built with AI Studio integration.",
        stack: ["AI Studio", "Generative AI"],
        url: "https://ai.studio/apps/drive/1XWkCB2aT5-jwKS9AYpilxoGO486OYe--",
        accent: "#34d399",
        emoji: "🧠",
    },
    {
        title: "Jolly Wad Prototype",
        role: "UI/UX Designer",
        category: "UI/UX",
        description:
            "Interactive UI prototype and design system published via Figma.",
        stack: ["Figma", "UI Design", "Prototyping"],
        url: "https://jolly-wad-92895886.figma.site/",
        accent: "#8b5cf6",
        emoji: "🎨",
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
};

export default function FeaturedProjects() {
    return (
        <section className="section-padding">
            <div className="container-wide">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
                >
                    <div>
                        <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
                            Featured Work
                        </p>
                        <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
                            Projects I&apos;m Proud Of
                        </h2>
                    </div>
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-brand-400 transition-colors group"
                    >
                        View all work
                        <ArrowRight
                            size={14}
                            className="group-hover:translate-x-1 transition-transform"
                        />
                    </Link>
                </motion.div>

                {/* Project cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-5"
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.url}
                            variants={cardVariants}
                            whileHover={{ y: -6, scale: 1.01 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <Link href={project.url} target="_blank" rel="noopener noreferrer" className="block group h-full focus-visible:outline-none">
                                <div className="h-full glass glass-hover rounded-[2.5rem] p-8 flex flex-col gap-6 shadow-card hover:border-brand-500/30 transition-all duration-500">
                                    {/* Emoji + category */}
                                    <div className="flex items-center justify-between">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-3xl shadow-inner">
                                            {project.emoji}
                                        </div>
                                        <span
                                            className="px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border"
                                            style={{
                                                background: `${project.accent}10`,
                                                color: project.accent,
                                                borderColor: `${project.accent}20`,
                                            }}
                                        >
                                            {project.category}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 space-y-2">
                                        <div>
                                            <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-300 transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-xs text-slate-500 mt-0.5">{project.role}</p>
                                        </div>
                                        <p className="text-sm text-slate-400 leading-relaxed">
                                            {project.description}
                                        </p>
                                    </div>

                                    {/* Stack tags */}
                                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                                        {project.stack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 rounded-full text-[10px] font-bold text-slate-500 bg-white/[0.03] border border-white/[0.05]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* View Arrow - UX: Clearer signifier */}
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-brand-400 transition-all duration-300">
                                        View Project
                                        <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
