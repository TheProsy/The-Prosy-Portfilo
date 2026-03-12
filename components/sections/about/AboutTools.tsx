"use client";

import { motion } from "framer-motion";

const tools = [
    { name: "Next.js", icon: "⚡" },
    { name: "React", icon: "⚛️" },
    { name: "TypeScript", icon: "🔷" },
    { name: "TailwindCSS", icon: "💨" },
    { name: "Framer Motion", icon: "🎬" },
    { name: "Three.js", icon: "🎲" },
    { name: "Figma", icon: "🎨" },
    { name: "Supabase", icon: "🗄️" },
    { name: "OpenAI", icon: "🤖" },
    { name: "Node.js", icon: "🟩" },
    { name: "Python", icon: "🐍" },
    { name: "Vercel", icon: "▲" },
    { name: "Git", icon: "🔀" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Adobe XD", icon: "🖌️" },
    { name: "Midjourney", icon: "🌌" },
];

export default function AboutTools() {
    return (
        <section className="section-padding border-t border-white/[0.04]">
            <div className="container-narrow">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-10"
                >
                    <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
                        Tools & Stack
                    </p>
                    <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
                        My Workflow
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3"
                >
                    {tools.map((tool, i) => (
                        <motion.div
                            key={tool.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: i * 0.04 }}
                            whileHover={{ y: -3, scale: 1.05 }}
                            className="glass glass-hover rounded-xl p-3 flex flex-col items-center gap-2 text-center cursor-default"
                        >
                            <span className="text-2xl">{tool.icon}</span>
                            <span className="text-xs text-slate-400 font-medium">{tool.name}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
