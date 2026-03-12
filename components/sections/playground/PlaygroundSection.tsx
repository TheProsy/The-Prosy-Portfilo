"use client";

import { motion } from "framer-motion";
import { Sparkles, Code, Cpu, Layers } from "lucide-react";

const experiments = [
    {
        id: "webgl-particles",
        title: "WebGL Flow Field",
        description: "An interactive particle system using Three.js and custom GLSL shaders to simulate fluid dynamics around the mouse cursor.",
        category: "Creative Coding",
        icon: Sparkles,
        link: "#", // Placeholder for actual experiment link
    },
    {
        id: "ai-prompt-chain",
        title: "Recursive AI Agent",
        description: "A Python script demonstrating how to chain LLM calls so an agent can write, critique, and revise its own code autonomously.",
        category: "Machine Learning",
        icon: Cpu,
        link: "#",
    },
    {
        id: "react-sort-visualizer",
        title: "Algorithm Visualizer",
        description: "A React playground that visually animates classic sorting algorithms (Quick, Merge, Bubble) using Framer Motion.",
        category: "Computer Science",
        icon: Code,
        link: "#",
    },
    {
        id: "css-glass-generator",
        title: "Glassmorphism Generator",
        description: "A utility tool to generate complex CSS backdrop-filter and box-shadow values for premium glassmorphic UI elements.",
        category: "Tooling",
        icon: Layers,
        link: "#",
    }
];

export default function PlaygroundSection() {
    return (
        <section className="section-padding relative">
            <div className="container-wide">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-2xl mb-12"
                >
                    <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
                        The Lab
                    </p>
                    <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-4">
                        Playground & Experiments
                    </h1>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        A collection of creative coding sketches, unpolished ideas, UI explorations, and technical deep-dives. This is where I let my hair down and try new things.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {experiments.map((exp, i) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass glass-hover rounded-2xl p-6 relative overflow-hidden group"
                        >
                            {/* Decorative background glow on hover */}
                            <div className="absolute inset-0 bg-brand-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400">
                                        <exp.icon size={24} />
                                    </div>
                                    <span className="text-xs font-semibold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300">
                                        {exp.category}
                                    </span>
                                </div>
                                <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-brand-300 transition-colors">
                                    {exp.title}
                                </h3>
                                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                                    {exp.description}
                                </p>
                                <a
                                    href={exp.link}
                                    className="inline-flex items-center text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors"
                                    onClick={(e) => {
                                        if (exp.link === "#") {
                                            e.preventDefault();
                                            alert("Experiment details coming soon!");
                                        }
                                    }}
                                >
                                    View Experiment &rarr;
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
