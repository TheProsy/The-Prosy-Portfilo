import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import LoadingScreen from "@/components/shared/LoadingScreen";

export const metadata: Metadata = {
    title: {
        template: "%s | The Prosy",
        default: "The Prosy – Web Developer & Product Designer",
    },
    description:
        "World-class Web Developer, UI/UX & Product Designer, and Prompt Engineer. Crafting experiences that blend design, code, and intelligence.",
    keywords: [
        "Web Developer",
        "Product Designer",
        "UI/UX Designer",
        "Prompt Engineer",
        "Next.js",
        "React",
        "TypeScript",
        "Framer Motion",
        "Portfolio",
    ],
    authors: [{ name: "The Prosy" }],
    creator: "The Prosy",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://theprosy.dev",
        siteName: "The Prosy Portfolio",
        title: "The Prosy – Web Developer & Product Designer",
        description:
            "Crafting experiences that blend design, code, and intelligence.",
    },
    twitter: {
        card: "summary_large_image",
        title: "The Prosy – Web Developer & Product Designer",
        description:
            "Crafting experiences that blend design, code, and intelligence.",
        creator: "@theprosy",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className="dark"
            suppressHydrationWarning
        >
            <body className="bg-surface-900 text-slate-200 font-sans antialiased">
                <LoadingScreen />
                <ScrollProgress />
                <CustomCursor />
                <div className="noise-bg fixed inset-0 pointer-events-none z-0 opacity-30" />
                <div className="relative z-10 flex flex-col min-h-screen">
                    <Navbar />
                    <main className="flex-1">{children}</main>
                    <Footer />
                </div>
            </body>
        </html>
    );
}
