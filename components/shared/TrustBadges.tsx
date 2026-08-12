"use client";

import { motion } from "framer-motion";
import {
  Sun,
  WandSparkles,
  Compass,
  Users,
  ShieldCheck,
  Sparkles,
  Heart,
  Lightbulb,
  Infinity,
  Zap,
  Star,
} from "lucide-react";
import { whyUsData } from "@/data/why-us";

interface Badge {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const trustBadges: Badge[] = [
  { id: "Infinity", label: "Belly to 1st Birthday", icon: Infinity },
  { id: "delivery", label: "Quick Delivery", icon: Zap },
  { id: "family", label: "Family Welcome", icon: Heart }, 
  { id: "privacy", label: "100% Privacy", icon: ShieldCheck },
  { id: "sun", label: "Golden Hour Magic", icon: Sun },  
  { id: "Sparkles", label: "Editorial Expertise", icon: WandSparkles },   // { id: "lighting", label: "Studio Lighting", icon: Lightbulb },
//  { id: "rating", label: "Google Rated 4.9", icon: Star },
];

export default function TrustBadges() {
  return (
    <section id="why-choose-us" className="bg-brand-secondary/40 py-14 md:py-24 border-y border-brand-dark/5 relative overflow-hidden">
      {/* Decorative blurred gold blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-rosegold/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest text-brand-rosegold font-bold mb-3 block"
          >
            — Why Choose Us —
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark tracking-wide leading-tight mb-4"
          >
            {whyUsData.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-brand-grey text-sm sm:text-base font-light leading-relaxed"
          >
            {whyUsData.subtitle}
          </motion.p>
        </div>

        {/* 8-Icon Grid (2 rows of 4 columns on large screens, 2 columns on mobile) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-12 gap-x-8 max-w-5xl mx-auto justify-items-center">
          {trustBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="flex flex-col items-center justify-center text-center group cursor-default"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-bg border border-brand-rosegold/10 flex items-center justify-center mb-4 shadow-sm group-hover:border-brand-rosegold/40 group-hover:bg-brand-rosegold/5 transition-all duration-300">
                  <Icon className="w-6 h-6 text-brand-accent group-hover:text-brand-rosegold group-hover:scale-110 transition-all duration-300" />
                </div>
                <span className="font-sans text-xs font-semibold uppercase tracking-wider text-brand-dark/80 group-hover:text-brand-rosegold transition-colors duration-300">
                  {badge.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
