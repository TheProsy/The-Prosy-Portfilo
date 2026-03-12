"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag, Share2 } from "lucide-react";
import { ReactNode } from "react";

interface PostMeta {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    tags: string[];
    readingTime: string;
}

interface Props {
    post: PostMeta;
    children: ReactNode;
}

export default function BlogPostShell({ post, children }: Props) {
    return (
        <main className="min-h-screen">
            {/* Hero */}
            <section className="section-padding border-b border-white/5">
                <div className="container-narrow">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <Link href="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-white text-sm transition-colors mb-8">
                            <ArrowLeft size={14} />
                            Back to Blog
                        </Link>

                        <div className="mb-4">
                            <span className="px-3 py-1 text-xs font-medium rounded-full bg-brand-600/20 text-brand-300 border border-brand-500/20">
                                {post.category}
                            </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white leading-tight mb-6">
                            {post.title}
                        </h1>

                        <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-2xl">
                            {post.excerpt}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                            <span className="flex items-center gap-1.5">
                                <Calendar size={13} />
                                {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock size={13} />
                                {post.readingTime}
                            </span>
                            <div className="flex flex-wrap gap-1.5 ml-2">
                                {post.tags.map((tag) => (
                                    <span key={tag} className="inline-flex items-center gap-1 text-xs bg-white/5 px-2 py-0.5 rounded-full border border-white/5 text-slate-400">
                                        <Tag size={9} />
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* MDX Content */}
            <section className="py-16">
                <div className="container-narrow">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
                        className="prose prose-invert prose-lg max-w-none
                            prose-headings:font-display prose-headings:text-white
                            prose-h1:text-3xl prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
                            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                            prose-p:text-slate-400 prose-p:leading-relaxed
                            prose-a:text-brand-400 prose-a:no-underline hover:prose-a:underline
                            prose-strong:text-slate-200
                            prose-code:text-brand-300 prose-code:bg-brand-600/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
                            prose-pre:bg-surface-800 prose-pre:border prose-pre:border-white/5 prose-pre:rounded-2xl prose-pre:not-italic
                            prose-blockquote:border-l-brand-500 prose-blockquote:text-slate-400
                            prose-ul:text-slate-400 prose-ol:text-slate-400
                            prose-li:my-1
                            prose-table:text-sm
                            prose-th:text-slate-300 prose-th:border prose-th:border-white/10 prose-th:bg-white/5 prose-th:px-4 prose-th:py-2
                            prose-td:text-slate-400 prose-td:border prose-td:border-white/5 prose-td:px-4 prose-td:py-2
                            prose-hr:border-white/5">
                        {children}
                    </motion.div>

                    {/* Bottom nav */}
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <Link href="/blog" className="inline-flex items-center gap-2 text-slate-500 hover:text-white text-sm transition-colors">
                            <ArrowLeft size={14} />
                            Back to Blog
                        </Link>
                        <button
                            onClick={() => {
                                if (typeof navigator !== "undefined" && navigator.share) {
                                    navigator.share({ title: post.title, url: window.location.href });
                                }
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 hover:border-brand-500/30 text-slate-400 hover:text-white text-sm transition-all"
                        >
                            <Share2 size={13} />
                            Share this post
                        </button>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
