"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/shared/BrandLogo";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/work", label: "Work" },
    { href: "/ui-ux", label: "UI/UX" },
    { href: "/blog", label: "Blog" },
    { href: "/playground", label: "Playground" },
    { href: "/resume", label: "Resume" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className={`fixed top-4 left-0 right-0 z-50 transition-all duration-500`}
            >
                <div className="container-wide">
                    <div className={`mx-auto max-w-fit md:max-w-6xl transition-all duration-500 rounded-full ${scrolled
                        ? "glass-luminous px-2"
                        : "bg-transparent px-4"
                        }`}>
                        <nav className="flex items-center justify-between h-14 md:h-16 gap-6">
                        {/* Logo */}
                        <Link href="/" className="group flex items-center gap-2">
                            <BrandLogo size={32} />
                        </Link>

                        {/* Desktop Nav */}
                        <ul className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => {
                                const isActive =
                                    link.href === "/"
                                        ? pathname === "/"
                                        : pathname.startsWith(link.href);
                                return (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            aria-current={isActive ? "page" : undefined}
                                            className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-300 group ${isActive
                                                ? "text-white"
                                                : "text-slate-400 hover:text-white"
                                                }`}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="nav-pill"
                                                    className="absolute inset-0 rounded-full bg-brand-500/10 border border-brand-500/20"
                                                    transition={{
                                                        type: "spring",
                                                        bounce: 0.2,
                                                        duration: 0.5,
                                                    }}
                                                />
                                            )}
                                            <span className="relative z-10">{link.label}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* CTA + Mobile Toggle */}
                        <div className="flex items-center gap-2">
                            <Link
                                href="/contact"
                                className="hidden md:inline-flex items-center gap-2 px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full bg-brand-600 hover:bg-brand-500 text-white transition-all duration-300 hover:shadow-luminous-sm hover:-translate-y-0.5"
                            >
                                Hire Me
                            </Link>
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="md:hidden p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                                aria-label="Toggle menu"
                                aria-expanded={mobileOpen}
                            >
                                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                            </button>
                        </div>
                    </nav>
                </div>
            </div>
        </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="fixed top-16 left-0 right-0 z-40 glass border-b border-white/[0.06] overflow-hidden"
                    >
                        <div className="container-wide py-6">
                            <ul className="flex flex-col gap-2">
                                {navLinks.map((link) => {
                                    const isActive =
                                        link.href === "/"
                                            ? pathname === "/"
                                            : pathname.startsWith(link.href);
                                    return (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className={`block px-6 py-4 rounded-2xl text-base font-medium transition-all duration-300 ${isActive
                                                    ? " bg-brand-600/10 text-brand-300 border border-brand-500/20"
                                                    : "text-slate-400 hover:text-white hover:bg-white/5"
                                                    }`}
                                            >
                                                {link.label}
                                            </Link>
                                        </li>
                                    );
                                })}
                                <li className="mt-4 px-2">
                                    <Link
                                        href="/contact"
                                        className="block px-6 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest bg-brand-600 hover:bg-brand-500 text-white text-center transition-all duration-300 shadow-luminous-md"
                                    >
                                        Hire Me
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
