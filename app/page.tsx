import HeroSection from "@/components/sections/HeroSection";
import SkillsTicker from "@/components/sections/SkillsTicker";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Testimonials from "@/components/sections/Testimonials";
import MiniCTA from "@/components/sections/MiniCTA";

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <SkillsTicker />
            <FeaturedProjects />
            <Testimonials />
            <MiniCTA />
        </>
    );
}
