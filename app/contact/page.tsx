"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Github, Twitter, MessageCircle, CheckCircle, AlertCircle, Loader2, Calendar } from "lucide-react";

const SOCIALS = [
    { icon: MessageCircle, label: "WhatsApp", href: "https://wa.link/evm6ke", color: "hover:text-green-400" },
    { icon: Github, label: "GitHub", href: "https://github.com/Witnesspee/Prosy-G", color: "hover:text-white" },
    { icon: Twitter, label: "Twitter / X", href: "https://x.com/The_Prosy", color: "hover:text-sky-400" },
];

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
    const [state, setState] = useState<FormState>("idle");
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [errors, setErrors] = useState<Record<string, string>>({});

    function validate() {
        const e: Record<string, string> = {};
        if (!form.name.trim()) e.name = "Name is required";
        if (!form.email.trim()) e.email = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
        if (!form.message.trim()) e.message = "Message is required";
        else if (form.message.trim().length < 20) e.message = "Message should be at least 20 characters";
        return e;
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setState("loading");
        // Simulate submission (replace with actual API call when ready)
        await new Promise((r) => setTimeout(r, 1800));
        setState("success");
    }

    const inputClass = (field: string) =>
        `w-full bg-white/[0.04] border ${errors[field] ? "border-red-500/50 focus:border-red-500" : "border-white/10 focus:border-brand-500/60"} rounded-xl px-4 py-3.5 text-slate-200 placeholder:text-slate-600 text-sm outline-none transition-all duration-200 focus:bg-white/[0.06] focus:shadow-glow-sm`;

    return (
        <main className="min-h-screen">
            {/* Hero */}
            <section className="section-padding relative overflow-hidden">
                <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: "radial-gradient(circle, #6370f5 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
                <div className="container-narrow relative z-10">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <p className="text-accent-400 text-sm font-medium uppercase tracking-widest mb-4">Get in touch</p>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight mb-6">
                            Let&apos;s build<br />
                            <span className="text-gradient">something great</span>
                        </h1>
                        <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                            Have a project in mind, a question, or just want to say hello?
                            I&apos;m always open to interesting conversations and new opportunities.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main content */}
            <section className="pb-28">
                <div className="container-narrow">
                    <div className="grid lg:grid-cols-[1fr_380px] gap-12 items-start">

                        {/* Form */}
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
                            {state === "success" ? (
                                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                    className="glass rounded-2xl p-10 border border-accent-500/20 text-center">
                                    <div className="w-16 h-16 rounded-full bg-accent-500/15 border border-accent-500/25 flex items-center justify-center mx-auto mb-5">
                                        <CheckCircle className="text-accent-400" size={30} />
                                    </div>
                                    <h2 className="text-2xl font-display font-bold text-white mb-3">Message sent!</h2>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                        Thanks for reaching out. I typically respond within 24–48 hours. Talk soon!
                                    </p>
                                    <button onClick={() => { setState("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }}
                                        className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold transition-all">
                                        Send another message
                                    </button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-white/5 space-y-5">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-xs font-medium text-slate-400 mb-2">Name <span className="text-red-400">*</span></label>
                                            <input
                                                id="contact-name"
                                                type="text"
                                                placeholder="Your name"
                                                value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                className={inputClass("name")}
                                            />
                                            {errors.name && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={10} />{errors.name}</p>}
                                        </div>
                                        {/* Email */}
                                        <div>
                                            <label className="block text-xs font-medium text-slate-400 mb-2">Email <span className="text-red-400">*</span></label>
                                            <input
                                                id="contact-email"
                                                type="email"
                                                placeholder="your@email.com"
                                                value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                className={inputClass("email")}
                                            />
                                            {errors.email && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={10} />{errors.email}</p>}
                                        </div>
                                    </div>
                                    {/* Subject */}
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-2">Subject</label>
                                        <input
                                            id="contact-subject"
                                            type="text"
                                            placeholder="What's this about?"
                                            value={form.subject}
                                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                            className={inputClass("subject")}
                                        />
                                    </div>
                                    {/* Message */}
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-2">Message <span className="text-red-400">*</span></label>
                                        <textarea
                                            id="contact-message"
                                            rows={6}
                                            placeholder="Tell me about your project, or just say hello..."
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            className={`${inputClass("message")} resize-none`}
                                        />
                                        {errors.message && <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1"><AlertCircle size={10} />{errors.message}</p>}
                                    </div>
                                    {/* Submit */}
                                    <button
                                        id="contact-submit"
                                        type="submit"
                                        disabled={state === "loading"}
                                        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 disabled:opacity-60 text-white font-semibold text-sm transition-all hover:shadow-glow hover:-translate-y-0.5 disabled:translate-y-0"
                                    >
                                        {state === "loading" ? (
                                            <><Loader2 size={15} className="animate-spin" />Sending...</>
                                        ) : (
                                            <><Send size={15} />Send Message</>
                                        )}
                                    </button>
                                </form>
                            )}
                        </motion.div>

                        {/* Sidebar */}
                        <motion.aside initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.6 }}
                            className="space-y-6">
                            {/* Availability / Calendar */}
                            <div className="glass rounded-2xl p-6 border border-accent-500/20 text-center relative overflow-hidden group">
                                {/* Decorative Glow */}
                                <div className="absolute inset-0 bg-accent-500/5 group-hover:bg-accent-500/10 transition-colors duration-500" />

                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center mx-auto mb-4">
                                        <Calendar className="text-accent-400" size={20} />
                                    </div>
                                    <h3 className="text-white font-display font-bold text-lg mb-2">Book a Discovery Call</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                        Want to fast-track things? Schedule a 15-minute chat to discuss your project directly.
                                    </p>
                                    <a href="https://cal.com/theprosy" target="_blank" rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-500/30 text-white text-sm font-semibold transition-all">
                                        View Calendar
                                    </a>
                                </div>
                            </div>

                            {/* Connect */}
                            <div className="glass rounded-2xl p-6 border border-white/5">
                                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Connect</p>
                                <div className="space-y-3">
                                    {SOCIALS.map(({ icon: Icon, label, href, color }) => (
                                        <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                                            className={`flex items-center gap-3 text-slate-400 ${color} transition-colors text-sm group`}>
                                            <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center group-hover:border-white/10 transition-colors">
                                                <Icon size={14} />
                                            </span>
                                            {label}
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Prefer email */}
                            <div className="glass rounded-2xl p-5 border border-white/5 text-center">
                                <p className="text-slate-500 text-xs mb-2">Prefer email?</p>
                                <a href="mailto:theprosy7@gmail.com"
                                    className="text-brand-300 hover:text-brand-200 text-sm font-medium transition-colors">
                                    theprosy7@gmail.com
                                </a>
                            </div>
                        </motion.aside>
                    </div>
                </div>
            </section>
        </main>
    );
}
