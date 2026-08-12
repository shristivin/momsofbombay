"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonialsData } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-14 md:py-24 bg-brand-bg relative overflow-hidden border-t border-brand-dark/5">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Commented out per request: original left-aligned header
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 text-left border-b border-brand-dark/5 pb-8">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold block uppercase">
              {testimonialsData.title}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark tracking-wide leading-tight">
              {testimonialsData.subtitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 pt-2 md:pb-1">
            <div className="flex gap-1 text-brand-rosegold">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-brand-rosegold text-brand-rosegold" />
              ))}
            </div>
            <span className="font-sans text-[10px] sm:text-xs font-semibold text-brand-grey tracking-wider">
              {testimonialsData.googleRatingText}
            </span>
          </div>
        </div>
        */}

        {/* Centered Section Header per request: i want all titles in center */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-20 border-b border-brand-dark/5 pb-8">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold block uppercase">
              {testimonialsData.title}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark tracking-wide leading-tight">
              {testimonialsData.subtitle}
            </h2>
          </div>

          {testimonialsData.googleRatingText && (
            <div className="flex flex-col items-center gap-2 pt-1">
              <div className="flex gap-1 text-brand-rosegold justify-center">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-brand-rosegold text-brand-rosegold" />
                ))}
              </div>
              <span className="font-sans text-[10px] sm:text-xs font-semibold text-brand-grey tracking-wider">
                {testimonialsData.googleRatingText}
              </span>
            </div>
          )}
        </div>

        {/* 3-Column Reviews Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto items-start text-left">
          {testimonialsData.testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="space-y-6 flex flex-col justify-between h-full"
            >
              {/* Star Rating for individual review */}
              <div className="flex gap-0.5 text-brand-rosegold">
                {Array.from({ length: t.rating }).map((_, sIdx) => (
                  <Star key={sIdx} className="w-3.5 h-3.5 fill-brand-rosegold text-brand-rosegold" />
                ))}
              </div>

              {/* Quote Block */}
              <p className="font-serif text-base sm:text-lg text-brand-dark/95 leading-relaxed font-light">
                "{t.quote}"
              </p>

              {/* Author Credits */}
              <div className="space-y-1 pt-4 border-t border-brand-dark/5">
                <h4 className="font-sans text-sm font-semibold text-brand-dark tracking-wide">
                  {t.name}
                </h4>
                <p className="font-sans text-[9px] tracking-[0.2em] text-brand-grey font-bold uppercase">
                  {t.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
