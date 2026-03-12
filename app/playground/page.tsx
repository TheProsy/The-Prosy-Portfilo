import type { Metadata } from "next";
import PlaygroundSection from "@/components/sections/playground/PlaygroundSection";

export const metadata: Metadata = {
    title: "Playground",
    description: "Creative coding experiments, UI explorations, and technical deep-dives by The Prosy.",
};

export default function PlaygroundPage() {
    return (
        <main className="min-h-screen pt-20">
            <PlaygroundSection />
        </main>
    );
}
