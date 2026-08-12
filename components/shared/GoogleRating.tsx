"use client";

import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";

interface CounterProps {
  endValue: number;
  duration?: number;
}

function AnimatedNumber({ endValue, duration = 1200 }: CounterProps) {
  const [value, setValue] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = endValue;
    const totalSteps = 45;
    const stepTime = duration / totalSteps;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setValue(end);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, endValue, duration]);

  return <span ref={ref}>{value}</span>;
}

export default function GoogleRating() {
  return (
    <section className="py-20 bg-brand-bg relative overflow-hidden border-t border-brand-dark/5">
      {/* Decorative blurred gold blob */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-rosegold/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mx-auto flex flex-col items-center"
        >
          {/* Google badge icon */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-secondary border border-brand-dark/5 mb-6">
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#4285F4]">G</span>
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#EA4335]">o</span>
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#FBBC05]">o</span>
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#4285F4]">g</span>
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#34A853]">l</span>
            <span className="font-sans text-[10px] uppercase tracking-widest font-bold text-[#EA4335]">e</span>
            <span className="font-sans text-[9px] uppercase tracking-widest font-medium text-brand-grey ml-1">Verified Partner</span>
          </div>

          {/* Large Average Rating */}
          <h2 className="font-numbers text-7xl sm:text-8xl font-light text-brand-dark tracking-tighter mb-4">
            5.0
            <span className="text-2xl sm:text-3xl text-brand-grey font-light tracking-normal">/5</span>
          </h2>

          {/* Five Stars Row */}
          <div className="flex gap-1.5 mb-6 text-brand-rosegold">
            {Array.from({ length: 5 }).map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
              >
                <Star className="w-6 sm:w-8 h-6 sm:h-8 fill-brand-rosegold text-brand-rosegold" />
              </motion.div>
            ))}
          </div>

          {/* Review Counter */}
          <p className="font-sans text-sm sm:text-base font-light text-brand-grey leading-relaxed max-w-sm mb-2">
            Based on <span className="font-semibold text-brand-dark"><AnimatedNumber endValue={150} />+</span> client reviews on our Google Business Profile in Mumbai.
          </p>

          <p className="text-[10px] uppercase tracking-widest text-brand-rosegold font-bold">
            100% Satisfaction Rate
          </p>
        </motion.div>
      </div>
    </section>
  );
}
