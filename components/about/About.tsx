"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sun, WandSparkles, Lock } from "lucide-react";
import { aboutData } from "@/data/about";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  sun: Sun,
  "wand-sparkles": WandSparkles,
  lock: Lock,
};

export default function About() {
  return (
    <section id="about" className="py-14 md:py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header (Centered above grid: i want all titles in center) */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold block uppercase"
          >
            {aboutData.title}
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark leading-tight tracking-wide max-w-2xl mx-auto"
          >
            {aboutData.subtitle}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          
          {/* Photographer portrait Image on the left (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-sm"
            >
              <Image
                src={aboutData.imageSrc}
                alt={aboutData.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 500px"
                className="object-cover object-center"
                priority
              />
            </motion.div>
          </div>

          {/* Story Column on the right (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-start text-left pt-2">
            {/* Original title/subtitle blocks commented out per request: i want all titles in center
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold mb-4 block uppercase"
            >
              {aboutData.title}
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark leading-tight mb-8 tracking-wide max-w-xl"
            >
              {aboutData.subtitle}
            </motion.h2>
            */}

            {/* Paragraph Stories */}
            <div className="space-y-6 text-brand-dark/85 font-sans font-light text-sm sm:text-base leading-relaxed max-w-2xl mb-12">
              {aboutData.story.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Commented out per request: REMOVE ICONS BELOW MY STORY
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-brand-dark/10">
              {aboutData.highlights.map((highlight, idx) => {
                const Icon = iconMap[highlight.iconName] || Sun;
                return (
                  <motion.div
                    key={highlight.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.08 }}
                    className="space-y-3"
                  >
                    <Icon className="w-5 h-5 text-brand-accent" />
                    <div>
                      <h4 className="font-sans text-xs font-semibold text-brand-dark tracking-wide mb-1.5 uppercase">
                        {highlight.title}
                      </h4>
                      <p className="font-sans text-[11px] text-brand-grey font-light leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            */}

          </div>

        </div>
      </div>
    </section>
  );
}
