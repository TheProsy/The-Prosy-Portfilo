"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { BlogPost } from "@/lib/blog";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
    "AI & Prompting": "bg-amber-500/15 text-amber-300 border-amber-500/20",
    "Web Dev": "bg-brand-600/15 text-brand-300 border-brand-500/20",
    "UI/UX": "bg-purple-500/15 text-purple-300 border-purple-500/20",
};

export default function BlogClient({ posts, categories }: { posts: BlogPost[]; categories: string[] }) {
    const [activeCategory, setActiveCategory] = useState("All");

    const filtered =
        activeCategory === "All"
            ? posts
            : posts.filter((p) => p.category === activeCategory);

    return (
        <section className="section-padding">
            <div className="container-wide">
                {/* Filter tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-wrap gap-2 mb-12"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${activeCategory === cat
                                    ? "bg-brand-600 border-brand-500 text-white shadow-glow"
                                    : "bg-white/5 border-white/10 text-slate-400 hover:border-brand-500/30 hover:text-white"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Posts grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((post, i) => (
                            <motion.article
                                key={post.slug}
                                layout
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, delay: i * 0.06 }}
                            >
                                <Link
                                    href={`/blog/${post.slug}`}
                                    className="group block h-full glass rounded-2xl p-6 border border-white/5 hover:border-brand-500/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-sm"
                                >
                                    {/* Category & Featured */}
                                    <div className="flex items-center justify-between mb-4">
                                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${CATEGORY_COLORS[post.category] ?? "bg-white/5 text-slate-400 border-white/10"}`}>
                                            {post.category}
                                        </span>
                                        {post.featured && (
                                            <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-accent-500/15 text-accent-400 border border-accent-500/20">
                                                Featured
                                            </span>
                                        )}
                                    </div>

                                    {/* Title */}
                                    <h2 className="text-white font-display font-bold text-lg leading-snug mb-3 group-hover:text-brand-300 transition-colors line-clamp-2">
                                        {post.title}
                                    </h2>

                                    {/* Excerpt */}
                                    <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-1.5 mb-5">
                                        {post.tags.slice(0, 3).map((tag) => (
                                            <span key={tag} className="inline-flex items-center gap-1 text-xs text-slate-500">
                                                <Tag size={9} />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Meta */}
                                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                        <div className="flex items-center gap-3 text-xs text-slate-500">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar size={11} />
                                                {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Clock size={11} />
                                                {post.readingTime}
                                            </span>
                                        </div>
                                        <ArrowRight
                                            size={14}
                                            className="text-slate-600 group-hover:text-brand-400 group-hover:translate-x-1 transition-all"
                                        />
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filtered.length === 0 && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center text-slate-500 mt-12"
                    >
                        No posts in this category yet.
                    </motion.p>
                )}
            </div>
        </section>
    );
}
