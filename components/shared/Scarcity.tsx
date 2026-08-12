"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { scarcityData } from "@/data/scarcity";
import { Button } from "@/components/ui/button";

export default function Scarcity() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-28 bg-[#1e1e1e] text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-rosegold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8">
          
          {/* Section Tag */}
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold uppercase"
          >
            {scarcityData.title}
          </motion.span>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] font-light tracking-wide leading-tight text-white max-w-3xl"
          >
            {scarcityData.subtitle}
          </motion.h2>

          {/* Red-dot Availability Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4.5 py-1.5 rounded-full border border-white/10 bg-white/5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E57C7C]" />
            <span className="text-[10px] sm:text-xs font-sans font-light tracking-wider text-white/95">
              {scarcityData.availabilityLabel}
            </span>
          </motion.div>

          {/* White Pill-shaped Button with Up-Right Arrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-4"
          >
            <Button
              onClick={scrollToTop}
              className="bg-white text-brand-dark hover:bg-brand-secondary transition-all h-12 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-md px-8 border border-white"
            >
              {scarcityData.ctaText}
              <ArrowUpRight className="w-4 h-4 shrink-0 text-brand-dark" />
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
