import type { Metadata } from "next";
import WorkGrid from "@/components/sections/work/WorkGrid";
import { motion } from "framer-motion";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
    title: "Work",
    description: "Explore The Prosy's projects — web development, UI/UX design, product design, and AI engineering case studies.",
};

export default function WorkPage() {
    return (
        <>
            <PageHero
                eyebrow="Portfolio"
                title="Work that speaks for itself"
                description="A curated collection of projects across web development, UI/UX design, product design, and AI engineering."
            />
            <WorkGrid />
        </>
    );
}
