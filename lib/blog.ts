import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    tags: string[];
    readingTime: string;
    featured: boolean;
    content: string;
}

export function getAllBlogPosts(): BlogPost[] {
    if (!fs.existsSync(BLOG_DIR)) return [];

    const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));

    const posts = files.map((filename) => {
        const slug = filename.replace(".mdx", "");
        const filePath = path.join(BLOG_DIR, filename);
        const raw = fs.readFileSync(filePath, "utf-8");
        const { data, content } = matter(raw);

        return {
            slug,
            title: data.title ?? "",
            excerpt: data.excerpt ?? "",
            date: data.date ?? "",
            category: data.category ?? "Uncategorized",
            tags: data.tags ?? [],
            readingTime: data.readingTime ?? "5 min read",
            featured: data.featured ?? false,
            content,
        } as BlogPost;
    });

    return posts.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
    const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;

    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);

    return {
        slug,
        title: data.title ?? "",
        excerpt: data.excerpt ?? "",
        date: data.date ?? "",
        category: data.category ?? "Uncategorized",
        tags: data.tags ?? [],
        readingTime: data.readingTime ?? "5 min read",
        featured: data.featured ?? false,
        content,
    };
}

export function getAllCategories(): string[] {
    const posts = getAllBlogPosts();
    const cats = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...cats];
}
