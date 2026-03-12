"use client";

import Link from "next/link";
import { Github, Twitter, MessageCircle, Heart, ArrowUp, Mail } from "lucide-react";
import BrandLogo from "@/components/shared/BrandLogo";

const socialLinks = [
    {
        label: "WhatsApp",
        href: "https://wa.link/evm6ke",
        icon: MessageCircle,
    },
    {
        label: "GitHub",
        href: "https://github.com/Witnesspee/Prosy-G",
        icon: Github,
    },
    {
        label: "Twitter",
        href: "https://x.com/The_Prosy",
        icon: Twitter,
    },
    {
        label: "Email",
        href: "mailto:theprosy7@gmail.com",
        icon: Mail,
    },
];

const footerLinks = [
    { href: "/about", label: "About" },
    { href: "/work", label: "Work" },
    { href: "/blog", label: "Blog" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative border-t border-white/[0.06] bg-surface-900 mx-4 mb-4 rounded-[3rem] overflow-hidden">
            {/* Luminous accent */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-12 bg-brand-500/10 blur-3xl pointer-events-none" />

            <div className="container-wide py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
                    {/* Brand */}
                    <div className="space-y-3">
                        <BrandLogo size={32} />
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Crafting experiences that blend design, code, and intelligence.
                        </p>
                        {/* Social links */}
                        <div className="flex items-center gap-3 pt-1">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-500/40 hover:bg-brand-500/10 transition-all duration-300 hover:-translate-y-1"
                                >
                                    <s.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-4">
                            Navigation
                        </h3>
                        <ul className="space-y-2">
                            {footerLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-400 hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CTA */}
                    <div>
                        <h3 className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-4">
                            Let&apos;s Work Together
                        </h3>
                        <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                            Available for freelance projects, full-time roles, and
                            collaborations.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-full bg-brand-600 hover:bg-brand-500 text-white transition-all duration-300 shadow-luminous-sm hover:-translate-y-0.5"
                        >
                            Get in Touch
                        </Link>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-10 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                        © {new Date().getFullYear()} TheProsy. Made with{" "}
                        <Heart size={12} className="text-brand-400 fill-brand-400" /> and a
                        lot of coffee.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-all duration-300 group"
                    >
                        Back to top
                        <span className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:border-brand-500/40 group-hover:shadow-luminous-sm transition-all duration-500 group-hover:-translate-y-1">
                            <ArrowUp size={14} />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}
