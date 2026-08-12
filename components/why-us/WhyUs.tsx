"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Palette,
  Compass,
  Smile,
  CalendarRange,
  ShieldCheck,
  Heart,
  Crop,
} from "lucide-react";
import { whyUsData } from "@/data/why-us";

// Map string icon names to Lucide components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Palette,
  Compass,
  Smile,
  CalendarRange,
  ShieldCheck,
  Heart,
  Crop,
};

export default function WhyUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-brand-secondary/40 relative overflow-hidden">
      {/* Decorative blurred gold blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-rosegold/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest text-brand-rosegold font-bold mb-3 block"
          >
          —  Why Choose Us —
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

        {/* Features Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {whyUsData.cards.map((card, idx) => {
            const IconComponent = iconMap[card.iconName] || Sparkles;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                whileHover={{ y: -8, boxShadow: "0 20px 40px -15px rgba(47, 47, 47, 0.08)" }}
                className="bg-brand-bg rounded-3xl p-8 border border-brand-dark/5 flex flex-col items-start text-left transition-all duration-300 relative group overflow-hidden"
              >
                {/* Micro reflection effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="w-12 h-12 rounded-2xl bg-brand-secondary border border-brand-rosegold/10 flex items-center justify-center mb-6 group-hover:bg-brand-rosegold/10 group-hover:border-brand-rosegold/30 transition-colors duration-300">
                  <IconComponent className="w-5 h-5 text-brand-accent group-hover:text-brand-rosegold transition-colors duration-300" />
                </div>

                <h3 className="font-serif text-lg font-light text-brand-dark mb-3 tracking-wide group-hover:text-brand-rosegold transition-colors duration-300">
                  {card.title}
                </h3>

                <p className="font-sans text-xs text-brand-grey font-light leading-relaxed flex-grow">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
