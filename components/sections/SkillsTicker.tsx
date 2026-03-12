"use client";

import { motion } from "framer-motion";

const tools = [
    "Next.js", "React", "TypeScript", "TailwindCSS", "Framer Motion",
    "Three.js", "Figma", "Node.js", "Supabase", "OpenAI", "Vercel",
    "PostgreSQL", "Prisma", "GraphQL", "Python", "Git", "Blender",
    "Adobe XD", "Midjourney", "Prompt Engineering",
];

const doubled = [...tools, ...tools];

export default function SkillsTicker() {
    return (
        <div className="relative py-12 overflow-hidden border-y border-white/[0.04]">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface-900 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface-900 to-transparent z-10 pointer-events-none" />

            <div className="flex animate-marquee whitespace-nowrap">
                {doubled.map((tool, i) => (
                    <span
                        key={i}
                        className="inline-flex items-center gap-2 mx-4 px-4 py-1.5 rounded-full glass border border-white/[0.06] text-slate-400 text-sm font-medium"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                        {tool}
                    </span>
                ))}
            </div>
        </div>
    );
}
