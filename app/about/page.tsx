import type { Metadata } from "next";
import { motion } from "framer-motion";
import AboutHero from "@/components/sections/about/AboutHero";
import AboutStory from "@/components/sections/about/AboutStory";
import AboutPhilosophy from "@/components/sections/about/AboutPhilosophy";
import AboutTools from "@/components/sections/about/AboutTools";
import AboutTimeline from "@/components/sections/about/AboutTimeline";

export const metadata: Metadata = {
    title: "About",
    description:
        "Learn about The Prosy – a world-class Web Developer, UI/UX Designer, and Prompt Engineer with a passion for building beautiful digital experiences.",
};

export default function AboutPage() {
    return (
        <>
            <AboutHero />
            <AboutStory />
            <AboutPhilosophy />
            <AboutTools />
            <AboutTimeline />
        </>
    );
}
