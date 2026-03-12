"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BrandLogo from "./BrandLogo";

export default function LoadingScreen() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2500); // 2.5 seconds loading for premium feel

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-surface-900"
                >
                    <div className="relative flex flex-col items-center gap-6">
                        {/* Central Logo Animation */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{
                                duration: 1.2,
                                ease: "easeOut",
                                repeat: Infinity,
                                repeatType: "reverse",
                            }}
                        >
                            <BrandLogo size={80} showText={false} color="#6370f5" />
                        </motion.div>

                        {/* Text Animation */}
                        <div className="flex flex-col items-center gap-2">
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="font-display font-bold text-2xl text-white tracking-widest uppercase"
                            >
                                The Prosy
                            </motion.h2>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "100%" }}
                                transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                                className="h-0.5 bg-gradient-to-r from-transparent via-brand-500 to-transparent w-40"
                            />
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.5 }}
                                transition={{ delay: 1.5, duration: 0.8 }}
                                className="text-[10px] text-slate-400 tracking-[0.3em] uppercase"
                            >
                                Creative Intelligence
                            </motion.p>
                        </div>
                    </div>

                    {/* Background Accents */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.15 }}
                        className="absolute inset-0 bg-hero-glow pointer-events-none"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
