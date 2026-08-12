"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BackgroundEffects() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect reduced motion preference
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Disable on small screens to avoid heavy repaints on mobile
    const isSmallScreen = window.innerWidth < 1024;

    if (!prefersReduced && !isSmallScreen) setShouldRender(true);
  }, []);

  if (!shouldRender) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Noise Grain Overlay */}
      <div className="grain-overlay" />

      {/* Floating Blob 1 - Rose Gold Accent (Optimized with radial gradients to avoid Gaussian blur repaints) */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -60, 40, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/4 left-1/4 w-[45vw] h-[45vw] rounded-full pointer-events-none will-change-transform"
        style={{
          background: "radial-gradient(circle, rgba(199, 154, 123, 0.05) 0%, transparent 70%)",
        }}
      />

      {/* Floating Blob 2 - Warm Cream Accent (Optimized with radial gradients) */}
      <motion.div
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 50, -40, 0],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-1/4 right-1/4 w-[50vw] h-[50vw] rounded-full pointer-events-none will-change-transform"
        style={{
          background: "radial-gradient(circle, rgba(183, 134, 102, 0.04) 0%, transparent 70%)",
        }}
      />

      {/* Floating Blob 3 - Secondary Accent (Optimized with radial gradients) */}
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 40, 50, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-2/3 left-10 w-[35vw] h-[35vw] rounded-full pointer-events-none will-change-transform"
        style={{
          background: "radial-gradient(circle, rgba(244, 239, 232, 0.25) 0%, transparent 70%)",
        }}
      />

      {/* Soft overlay gradient that binds the aesthetic */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-bg via-transparent to-brand-bg/50 opacity-95 pointer-events-none" />
    </div>
  );
}
