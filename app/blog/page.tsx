import type { Metadata } from "next";
import { getAllBlogPosts, getAllCategories } from "@/lib/blog";
import BlogClient from "@/components/sections/blog/BlogClient";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
    title: "Blog",
    description:
        "Thoughts on web development, UI/UX design, prompt engineering, and building exceptional digital products.",
};

export default function BlogPage() {
    const posts = getAllBlogPosts();
    const categories = getAllCategories();

    return (
        <>
            <PageHero
                eyebrow="Writing"
                title="Thoughts & insights"
                description="Deep dives into web development, design craft, AI prompting, and everything in between."
            />
            <BlogClient posts={posts} categories={categories} />
        </>
    );
}
