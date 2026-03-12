"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "The Prosy didn't just build us a website; they architected a digital experience. Their blend of design intuition and technical depth is rare. Our conversion rate jumped 23% in the first month.",
        name: "Sarah Jenkins",
        role: "Director of Product, Acme Corp",
        avatar: "SJ", // Placeholder for actual image or initials
    },
    {
        quote: "Working with The Prosy is a masterclass in modern web engineering. They brought our AI concepts to life with stunning UI and rock-solid Next.js architecture. Highly recommended.",
        name: "Marcus Cole",
        role: "Founder, Innovate AI",
        avatar: "MC",
    },
    {
        quote: "The design system provided was exactly what our team needed. It was meticulously documented, beautifully crafted, and saved us hundreds of hours in dev time.",
        name: "Elena Rodriguez",
        role: "Lead Designer, Stellar Software",
        avatar: "ER",
    }
];

export default function Testimonials() {
    return (
        <section className="section-padding border-t border-white/[0.04] relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container-wide relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-semibold tracking-widest text-brand-400 uppercase mb-2">
                        Social Proof
                    </p>
                    <h2 className="font-display font-bold text-3xl md:text-5xl text-white">
                        Don&apos;t just take my word for it
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            className="glass glass-hover rounded-3xl p-8 flex flex-col h-full relative"
                        >
                            <Quote className="text-brand-500/30 w-10 h-10 mb-6" />
                            <p className="text-slate-300 text-sm leading-relaxed flex-1 italic mb-8">
                                &quot;{t.quote}&quot;
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-surface-800 border-2 border-brand-500/20 flex items-center justify-center font-display font-bold text-brand-300 text-sm">
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="text-white font-semibold text-sm">{t.name}</p>
                                    <p className="text-slate-500 text-xs mt-0.5">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
