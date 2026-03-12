import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseStudyPage from "@/components/sections/work/CaseStudyPage";

const projects: Record<
    string,
    {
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
> = {
    "prosphere-ai-chat": {
        title: "ProSphere AI Chat",
        role: "Full-Stack Developer",
        year: "2024",
        category: "AI",
        stack: ["Next.js", "Supabase", "OpenAI", "TypeScript", "TailwindCSS"],
        emoji: "🤖",
        accent: "#6370f5",
        problem:
            "Users needed a personal AI assistant that could hold context across conversations and respond to both text and voice queries — without the cold, transactional feel of typical chatbots.",
        approach:
            "Built on Supabase for auth and real-time data, with OpenAI's streaming API for instant responses. Designed a chat UI focused on warmth and readability, with voice input via the Web Speech API.",
        outcome:
            "A fully functional AI chat assistant with persistent memory, streaming responses under 2 seconds, and a warm, premium user experience. Users report feeling like they're talking to a knowledgeable friend.",
        lessons:
            "Streaming UI is dramatically more engaging than waiting for full responses. Context management is the hardest part of AI product design.",
    },
    "prosy-cam": {
        title: "Prosy Cam",
        role: "Developer & Designer",
        year: "2024",
        category: "Product",
        stack: ["React", "Python", "OpenCV", "FastAPI", "TailwindCSS"],
        emoji: "📸",
        accent: "#34d399",
        problem:
            "Existing camera apps for developers were either too complex or too basic, with no good middle ground for prototyping computer vision workflows.",
        approach:
            "Built a Python/OpenCV backend with a React frontend over WebSockets for real-time frame processing. Designed a clean, minimal UI that puts the camera feed first.",
        outcome:
            "A responsive app that streams camera feed with configurable overlays at 30fps, with a control panel for toggling filters and models in real time.",
        lessons:
            "WebSocket latency is critical for real-time media applications. Designing for technical users still requires the same level of UX care as consumer apps.",
    },
    "brand-identity": {
        title: "Brand Identity System",
        role: "UI/UX & Brand Designer",
        year: "2023",
        category: "UI/UX",
        stack: ["Figma", "Design Tokens", "Storybook", "CSS"],
        emoji: "🎨",
        accent: "#f59e0b",
        problem:
            "The client's product team had no shared design language, leading to visual inconsistency across 15+ product screens and 3 different developers.",
        approach:
            "Created a token-based design system in Figma covering color, typography, spacing, and component primitives. Documented everything and built a Storybook reference.",
        outcome:
            "A complete design system with 40+ components, full dark/light mode support, and documentation that cut new screen design time by 60%.",
        lessons:
            "Design systems are products. They need maintenance, documentation, and evangelism to be adopted successfully.",
    },
    "ecommerce-platform": {
        title: "E-Commerce Platform",
        role: "Frontend Developer",
        year: "2023",
        category: "Web Dev",
        stack: ["Next.js", "Stripe", "Prisma", "TailwindCSS"],
        emoji: "🛍️",
        accent: "#ec4899",
        problem:
            "Client needed a fast, SEO-optimized e-commerce storefront that could handle flash sales without performance degradation.",
        approach:
            "Used Next.js App Router with static generation for product pages, Stripe for checkout, and optimistic UI for cart interactions.",
        outcome:
            "Lighthouse score of 97, 40% faster page loads than the previous WordPress site, and a 23% increase in conversion rate.",
        lessons:
            "Static generation + edge caching is unbeatable for e-commerce performance. The checkout flow design directly impacts conversion.",
    },
    "ai-prompt-studio": {
        title: "AI Prompt Studio",
        role: "Prompt Engineer & Developer",
        year: "2024",
        category: "AI",
        stack: ["React", "OpenAI", "Python", "FastAPI"],
        emoji: "🧠",
        accent: "#8b5cf6",
        problem:
            "Prompt engineers needed a structured environment for testing and iterating on prompts without context-switching between different tools.",
        approach:
            "Built a side-by-side prompt editor with live preview, diff view for comparing outputs, and parameter controls for temperature and model selection.",
        outcome:
            "Tool adopted internally by the team, reducing prompt iteration cycles by 50% and enabling systematic A/B testing of AI prompts.",
        lessons:
            "Good tooling makes prompt engineering feel scientific rather than like guesswork. Visualization of differences accelerates learning.",
    },
    "saas-dashboard": {
        title: "SaaS Dashboard UI",
        role: "UI/UX Designer",
        year: "2023",
        category: "UI/UX",
        stack: ["Figma", "React", "Recharts", "TailwindCSS"],
        emoji: "📊",
        accent: "#06b6d4",
        problem:
            "A data-heavy SaaS product had an overwhelming dashboard that users described as 'confusing' and 'impossible to navigate' in user testing.",
        approach:
            "Ran a full UX audit, interviewed 8 users, rebuilt the information architecture, and redesigned the dashboard with progressive disclosure.",
        outcome:
            "Post-redesign user testing showed 74% task completion rate (up from 31%) and a 22% reduction in support tickets related to the dashboard.",
        lessons:
            "Data density is not the same as insight. Users need hierarchy, not just information.",
    },
};

export async function generateMetadata({
    params,
}: {
    params: { slug: string };
}): Promise<Metadata> {
    const project = projects[params.slug];
    if (!project) return { title: "Not Found" };
    return {
        title: project.title,
        description: project.problem,
    };
}

export async function generateStaticParams() {
    return Object.keys(projects).map((slug) => ({ slug }));
}

export default function WorkDetailPage({
    params,
}: {
    params: { slug: string };
}) {
    const project = projects[params.slug];
    if (!project) notFound();

    return <CaseStudyPage {...project} slug={params.slug} />;
}
