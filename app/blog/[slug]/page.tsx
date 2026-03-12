import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import BlogPostShell from "@/components/sections/blog/BlogPostShell";
import { MDXRemote } from "next-mdx-remote/rsc";

interface Props {
    params: { slug: string };
}

export async function generateStaticParams() {
    const posts = getAllBlogPosts();
    return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = getBlogPostBySlug(params.slug);
    if (!post) return {};
    return {
        title: post.title,
        description: post.excerpt,
    };
}

export default function BlogPostPage({ params }: Props) {
    const post = getBlogPostBySlug(params.slug);
    if (!post) return notFound();

    return (
        <BlogPostShell post={{
            slug: post.slug,
            title: post.title,
            excerpt: post.excerpt,
            date: post.date,
            category: post.category,
            tags: post.tags,
            readingTime: post.readingTime,
        }}>
            <MDXRemote source={post.content} />
        </BlogPostShell>
    );
}
