import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: "#f0f4ff",
                    100: "#e0e9ff",
                    200: "#c7d7fe",
                    300: "#a5bbfd",
                    400: "#8196fa",
                    500: "#6370f5",
                    600: "#5a4de8",
                    700: "#4c3dce",
                    800: "#3e33a6",
                    900: "#352f83",
                    950: "#201b4d",
                },
                accent: {
                    400: "#34d399",
                    500: "#10b981",
                    600: "#059669",
                },
                surface: {
                    900: "#080b14",
                    800: "#0d1117",
                    700: "#111827",
                    600: "#1a2234",
                    500: "#243048",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
                display: ["var(--font-outfit)", "system-ui", "sans-serif"],
                mono: ["var(--font-fira-code)", "monospace"],
            },
            animation: {
                "fade-in": "fadeIn 0.6s ease-out forwards",
                "slide-up": "slideUp 0.6s ease-out forwards",
                float: "float 6s ease-in-out infinite",
                shimmer: "shimmer 2.5s linear infinite",
                "pulse-glow": "pulseGlow 2s ease-in-out infinite",
                marquee: "marquee 30s linear infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(30px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% center" },
                    "100%": { backgroundPosition: "200% center" },
                },
                pulseGlow: {
                    "0%, 100%": { boxShadow: "0 0 20px 0px rgba(99,112,245,0.3)" },
                    "50%": { boxShadow: "0 0 40px 10px rgba(99,112,245,0.6)" },
                },
                marquee: {
                    "0%": { transform: "translateX(0%)" },
                    "100%": { transform: "translateX(-50%)" },
                },
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
                "hero-glow":
                    "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,112,245,0.3), transparent)",
                "card-shine":
                    "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%, rgba(255,255,255,0.02) 100%)",
            },
            boxShadow: {
                glow: "0 0 30px rgba(99,112,245,0.4)",
                "glow-sm": "0 0 15px rgba(99,112,245,0.3)",
                "glow-accent": "0 0 30px rgba(52,211,153,0.4)",
                card: "0 10px 40px -10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
                "luminous-sm": "0 4px 20px -2px rgba(99,112,245,0.2), 0 2px 10px -2px rgba(99,112,245,0.1)",
                "luminous-md": "0 12px 32px -4px rgba(99,112,245,0.25), 0 4px 16px -2px rgba(99,112,245,0.15)",
                "luminous-lg": "0 20px 48px -8px rgba(99,112,245,0.3), 0 8px 24px -4px rgba(99,112,245,0.2)",
            },
            borderRadius: {
              "3xl": "1.75rem",
              "4xl": "2.5rem",
              "5xl": "3.5rem",
            }
        },
    },
    plugins: [],
};
export default config;
