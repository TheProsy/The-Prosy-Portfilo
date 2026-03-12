"use client";

import { motion } from "framer-motion";

interface BrandLogoProps {
    className?: string;
    showText?: boolean;
    size?: number;
    color?: string;
    variant?: "default" | "minimal";
}

export default function BrandLogo({
    className = "",
    showText = true,
    size = 40,
    color = "currentColor",
    variant = "default",
}: BrandLogoProps) {
    return (
        <div className={`inline-flex items-center gap-2 ${className}`}>
            <motion.svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                {/* Silhouette Profile - Approximated SVG Path */}
                <path
                    d="M50 15C42 15 35 22 35 30C35 35 38 40 42 42C35 48 30 55 30 65C30 75 35 85 50 85C65 85 70 75 70 65C70 55 65 48 58 42C62 40 65 35 65 30C65 22 58 15 50 15Z"
                    fill={color}
                />
                <circle cx="50" cy="30" r="12" fill={color} />
                <path
                    d="M50 45C35 45 25 55 25 70V80H75V70C75 55 65 45 50 45Z"
                    fill={color}
                />

                {/* Aesthetic Detail: Inner Glow/Highlight */}
                <path
                    d="M45 25C43 25 42 27 42 29"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.3"
                />
            </motion.svg>

            {showText && (
                <span className="font-display font-bold text-lg tracking-tight">
                    <span className="text-white">The</span>
                    <span className="text-brand-400">Prosy</span>
                </span>
            )}
        </div>
    );
}
