"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CaseStudyProps {
    slug: string;
    title: string;
    role: string;
    year: string;
    category: string;
    stack: string[];
    emoji: string;
    accent: string;
    problem: string;
    approach: string;
    outcome: string;
    lessons: string;
}

const steps = [
    { key: "problem", label: "Problem", icon: "🔍" },
    { key: "approach", label: "Approach", icon: "🛠️" },
    { key: "outcome", label: "Outcome", icon: "🚀" },
    { key: "lessons", label: "Lessons", icon: "💡" },
];

export default function CaseStudyPage(props: CaseStudyProps) {
    const { title, role, year, category, stack, emoji, accent, slug } = props;

    return (
        <>
            {/* Hero */}
            <section className="relative pt-36 pb-16 overflow-hidden">
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-20"
                    style={{ background: accent }}
                />
                <div className="container-wide relative z-10">
                    <Link
                        href="/work"
                        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8 group"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Work
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="text-5xl">{emoji}</span>
                            <span
                                className="px-3 py-1 rounded-full text-sm font-semibold"
                                style={{ background: `${accent}20`, color: accent }}
                            >
                                {category}
                            </span>
                            <span className="text-xs text-slate-500">{year}</span>
                        </div>

                        <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-2">
                            {title}
                        </h1>
                        <p className="text-slate-400">{role}</p>

                        <div className="flex flex-wrap gap-2 mt-6">
                            {stack.map((t) => (
                                <span key={t} className="px-3 py-1 rounded-full text-xs font-medium glass border border-white/[0.06] text-slate-300">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Case Study Sections */}
            <section className="pb-24">
                <div className="container-wide">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Sidebar */}
                        <div className="hidden lg:block">
                            <div className="sticky top-28 space-y-2">
                                {steps.map((step) => (
                                    <a
                                        key={step.key}
                                        href={`#${step.key}`}
                                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-500 hover:text-white hover:bg-white/5 transition-all"
                                    >
                                        <span>{step.icon}</span>
                                        {step.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="lg:col-span-3 space-y-10">
                            {steps.map((step, i) => (
                                <motion.div
                                    key={step.key}
                                    id={step.key}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-60px" }}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    className="glass rounded-2xl p-8"
                                >
                                    <div className="flex items-center gap-3 mb-5">
                                        <span className="text-2xl">{step.icon}</span>
                                        <h2 className="font-display font-bold text-xl text-white">{step.label}</h2>
                                    </div>
                                    <p className="text-slate-300 leading-relaxed text-base">
                                        {props[step.key as keyof CaseStudyProps] as string}
                                    </p>
                                </motion.div>
                            ))}

                            {/* CTA */}
                            <div className="flex items-center justify-between pt-4">
                                <Link
                                    href="/work"
                                    className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group"
                                >
                                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                                    All Projects
                                </Link>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all duration-200 hover:shadow-glow-sm group"
                                >
                                    Work Together
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
