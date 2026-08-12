"use client";

import { motion } from "framer-motion";
import { brandsData } from "@/data/brands";

export default function Featured() {
  // Duplicate the brand array to create a seamless infinite loop
  const duplicatedBrands = [...brandsData.brands, ...brandsData.brands, ...brandsData.brands];

  return (
    <section className="py-14 bg-brand-bg border-b border-brand-dark/5 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 mb-6 text-center">
        <h3 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-brand-grey/80">
          {brandsData.title}
        </h3>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full flex items-center overflow-x-hidden py-3">
        {/* Soft edge masking gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />

        {/* Scrolling flex row */}
        <motion.div
          animate={{ x: [0, "-33.33%"] }}
          transition={{
            ease: "linear",
            duration: 18,
            repeat: Infinity,
          }}
          className="flex items-center gap-16 shrink-0 whitespace-nowrap min-w-full"
        >
          {duplicatedBrands.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="flex items-center justify-center font-serif text-lg sm:text-xl md:text-2xl font-light text-brand-dark/40 tracking-widest hover:text-brand-rosegold transition-colors duration-300 cursor-default uppercase"
            >
              {brand.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
