"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    // Smooth springing for the follower
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorX = useSpring(0, springConfig);
    const cursorY = useSpring(0, springConfig);

    useEffect(() => {
        // Only show on desktop devices (no touch)
        if (typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches) {
            setIsVisible(true);
        }

        const moveCursor = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Check if hovering over clickable elements
            if (
                target.tagName.toLowerCase() === "a" ||
                target.tagName.toLowerCase() === "button" ||
                target.closest("a") ||
                target.closest("button") ||
                target.classList.contains("cursor-pointer")
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [cursorX, cursorY]);

    if (!isVisible) return null;

    return (
        <>
            {/* The main solid dot */}
            <motion.div
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference"
                animate={{
                    x: mousePosition.x - 3,
                    y: mousePosition.y - 3,
                    scale: isHovering ? 0 : 1,
                }}
                transition={{ type: "spring", damping: 30, stiffness: 250, mass: 0.5 }}
            />

            {/* The follower ring - Luminous UX Enhancement */}
            <motion.div
                className="fixed top-0 left-0 w-12 h-12 border border-brand-500/20 rounded-full pointer-events-none z-[99] flex items-center justify-center"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-33.33%", // Adjust for 12w (48px) centering vs 8w (32px)
                    translateY: "-33.33%",
                }}
                animate={{
                    scale: isHovering ? 1.4 : 1,
                    backgroundColor: isHovering ? "rgba(99, 112, 245, 0.15)" : "rgba(99, 112, 245, 0.03)",
                    borderColor: isHovering ? "rgba(99, 112, 245, 0.6)" : "rgba(99, 112, 245, 0.2)",
                    backdropFilter: isHovering ? "blur(4px)" : "blur(0px)",
                    boxShadow: isHovering ? "0 0 20px rgba(99, 112, 245, 0.4)" : "0 0 0px rgba(99, 112, 245, 0)",
                }}
                transition={{ type: "spring", damping: 20, stiffness: 150, mass: 0.6 }}
            >
                {/* Inner core glow */}
                <AnimatePresence>
                    {isHovering && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="w-1.5 h-1.5 bg-brand-400 rounded-full shadow-[0_0_10px_rgba(99,112,245,0.8)]"
                        />
                    )}
                </AnimatePresence>
            </motion.div>
        </>
    );
}
