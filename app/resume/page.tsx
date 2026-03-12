"use client";

import { motion } from "framer-motion";
import { Download, Briefcase, GraduationCap, Award, Code2, ExternalLink } from "lucide-react";
import Link from "next/link";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

const EXPERIENCE = [
    {
        role: "Freelance Web Developer & UI/UX Designer",
        company: "Self-Employed / Various Clients",
        period: "2022 – Present",
        type: "Full-time",
        highlights: [
            "Designed and developed 10+ production web applications using Next.js, React, and TailwindCSS",
            "Led UI/UX design from wireframes to high-fidelity prototypes using Figma",
            "Integrated AI APIs (OpenAI, Anthropic) into client products, reducing manual workflows by 40%",
            "Built Prosy Cam — a full-stack computer vision app with Python backend and React frontend",
        ],
    },
    {
        role: "AI Product Engineer",
        company: "ProSphere AI (Personal Project)",
        period: "2024 – Present",
        type: "Project",
        highlights: [
            "Architected and built an AI chat assistant mobile app on Expo (React Native) + Supabase",
            "Implemented OpenAI streaming responses via Supabase Edge Functions",
            "Designed end-to-end product: branding, UX flows, onboarding, and core chat interface",
        ],
    },
    {
        role: "Prompt Engineer",
        company: "Various AI Projects",
        period: "2023 – Present",
        type: "Part-time",
        highlights: [
            "Developed structured prompt frameworks for GPT-4 and Claude used in production applications",
            "Created constitutional AI prompts that reduced hallucination rates by up to 60% in tested outputs",
            "Wrote technical blog content shared across developer communities",
        ],
    },
];

const EDUCATION = [
    {
        degree: "B.Sc. Computer Science",
        institution: "University (In Progress)",
        period: "2022 – Present",
        note: "Specialized in Software Engineering and Intelligent Systems",
    },
];

const SKILLS: Record<string, string[]> = {
    "Frontend": ["React", "Next.js 14", "TypeScript", "TailwindCSS", "Framer Motion", "Three.js", "React Three Fiber"],
    "Backend": ["Node.js", "Supabase", "PostgreSQL", "REST APIs", "Edge Functions", "Python"],
    "Design": ["Figma", "UI/UX Design", "Design Systems", "Wireframing", "Prototyping", "Glassmorphism"],
    "AI & Tooling": ["OpenAI API", "Anthropic Claude", "Prompt Engineering", "LangChain", "Git", "VS Code"],
};

const CERTIFICATIONS = [
    { name: "Responsive Web Design", issuer: "freeCodeCamp", year: "2023" },
    { name: "JavaScript Algorithms & Data Structures", issuer: "freeCodeCamp", year: "2023" },
    { name: "React Developer", issuer: "Various", year: "2024" },
];

const CATEGORY_COLORS: Record<string, string> = {
    "Frontend": "bg-brand-600/20 text-brand-300 border-brand-500/20",
    "Backend": "bg-accent-500/20 text-accent-300 border-accent-500/20",
    "Design": "bg-purple-500/20 text-purple-300 border-purple-500/20",
    "AI & Tooling": "bg-amber-500/20 text-amber-300 border-amber-500/20",
};

export default function ResumePage() {
    return (
        <main className="min-h-screen">
            {/* Hero */}
            <section className="section-padding bg-hero-glow relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: "radial-gradient(circle, #6370f5 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
                <div className="container-narrow relative z-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                            <p className="text-accent-400 text-sm font-medium uppercase tracking-widest mb-3">Résumé</p>
                            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight">
                                The<span className="text-gradient"> Prosy</span>
                            </h1>
                            <p className="mt-3 text-slate-400 text-lg">Web Developer · Product Designer · Prompt Engineer</p>
                        </div>
                        <div className="flex gap-3 shrink-0">
                            <a href="/resume.pdf" download
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all hover:shadow-glow hover:-translate-y-0.5">
                                <Download size={15} />
                                Download PDF
                            </a>
                            <Link href="/contact"
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass border border-white/10 hover:border-brand-500/40 text-slate-200 hover:text-white font-semibold text-sm transition-all hover:-translate-y-0.5">
                                <ExternalLink size={15} />
                                Contact
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <div className="container-narrow py-16 space-y-20">

                {/* Skills */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                    <motion.div custom={0} variants={fadeUp} className="flex items-center gap-3 mb-8">
                        <div className="w-9 h-9 rounded-xl bg-brand-600/20 border border-brand-500/20 flex items-center justify-center">
                            <Code2 size={18} className="text-brand-400" />
                        </div>
                        <h2 className="text-2xl font-display font-bold text-white">Skills & Technologies</h2>
                    </motion.div>
                    <div className="space-y-6">
                        {Object.entries(SKILLS).map(([category, skills], ci) => (
                            <motion.div key={category} custom={ci + 1} variants={fadeUp} className="glass rounded-2xl p-6 border border-white/5">
                                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">{category}</p>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill) => (
                                        <span key={skill}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${CATEGORY_COLORS[category]}`}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Experience */}
                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                    <motion.div custom={0} variants={fadeUp} className="flex items-center gap-3 mb-8">
                        <div className="w-9 h-9 rounded-xl bg-accent-500/20 border border-accent-500/20 flex items-center justify-center">
                            <Briefcase size={18} className="text-accent-400" />
                        </div>
                        <h2 className="text-2xl font-display font-bold text-white">Experience</h2>
                    </motion.div>
                    <div className="space-y-4">
                        {EXPERIENCE.map((job, i) => (
                            <motion.div key={job.role} custom={i + 1} variants={fadeUp}
                                className="glass rounded-2xl p-6 border border-white/5 hover:border-brand-500/20 transition-colors">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                                    <div>
                                        <h3 className="text-white font-semibold text-lg leading-snug">{job.role}</h3>
                                        <p className="text-brand-300 text-sm mt-1">{job.company}</p>
                                    </div>
                                    <div className="flex gap-2 shrink-0">
                                        <span className="px-2 py-0.5 text-xs rounded-full bg-white/5 text-slate-400 border border-white/5 whitespace-nowrap">{job.period}</span>
                                        <span className="px-2 py-0.5 text-xs rounded-full bg-brand-600/20 text-brand-400 border border-brand-500/20 whitespace-nowrap">{job.type}</span>
                                    </div>
                                </div>
                                <ul className="space-y-2">
                                    {job.highlights.map((h, idx) => (
                                        <li key={idx} className="text-slate-400 text-sm flex gap-2.5 leading-relaxed">
                                            <span className="text-accent-400 mt-1 shrink-0">›</span>
                                            {h}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Education + Certifications */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Education */}
                    <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                        <motion.div custom={0} variants={fadeUp} className="flex items-center gap-3 mb-6">
                            <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/20 flex items-center justify-center">
                                <GraduationCap size={18} className="text-purple-400" />
                            </div>
                            <h2 className="text-xl font-display font-bold text-white">Education</h2>
                        </motion.div>
                        <div className="space-y-4">
                            {EDUCATION.map((edu, i) => (
                                <motion.div key={edu.degree} custom={i + 1} variants={fadeUp}
                                    className="glass rounded-2xl p-5 border border-white/5">
                                    <h3 className="text-white font-semibold">{edu.degree}</h3>
                                    <p className="text-brand-300 text-sm mt-1">{edu.institution}</p>
                                    <p className="text-slate-500 text-xs mt-1">{edu.period}</p>
                                    {edu.note && <p className="text-slate-400 text-sm mt-3 leading-relaxed">{edu.note}</p>}
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Certifications */}
                    <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
                        <motion.div custom={0} variants={fadeUp} className="flex items-center gap-3 mb-6">
                            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/20 flex items-center justify-center">
                                <Award size={18} className="text-amber-400" />
                            </div>
                            <h2 className="text-xl font-display font-bold text-white">Certifications</h2>
                        </motion.div>
                        <div className="space-y-3">
                            {CERTIFICATIONS.map((cert, i) => (
                                <motion.div key={cert.name} custom={i + 1} variants={fadeUp}
                                    className="glass rounded-xl p-4 border border-white/5 flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-white text-sm font-medium">{cert.name}</p>
                                        <p className="text-slate-500 text-xs mt-0.5">{cert.issuer}</p>
                                    </div>
                                    <span className="text-xs text-slate-600 shrink-0">{cert.year}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>
                </div>

                {/* CTA */}
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass rounded-2xl p-8 border border-brand-500/20 text-center">
                    <p className="text-sm text-accent-400 font-medium uppercase tracking-widest mb-3">Open to opportunities</p>
                    <h3 className="text-2xl font-display font-bold text-white mb-3">Let&apos;s build something great</h3>
                    <p className="text-slate-400 mb-6 max-w-md mx-auto text-sm leading-relaxed">
                        Whether you have a project in mind or just want to connect, I&apos;m always happy to have a conversation.
                    </p>
                    <Link href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all hover:shadow-glow hover:-translate-y-0.5">
                        Get in touch
                    </Link>
                </motion.div>
            </div>
        </main>
    );
}
