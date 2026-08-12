"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqData } from "@/data/faq";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-14 md:py-24 bg-brand-bg relative overflow-hidden border-t border-brand-dark/5">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Commented out per request: original left-aligned FAQ header
        <div className="text-left max-w-3xl mx-auto mb-16 space-y-3">
        */}
        {/* Centered Section Header per request: i want all titles in center */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold block uppercase"
          >
            {faqData.title}
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark tracking-wide leading-tight"
          >
            {faqData.subtitle}
          </motion.h2>
        </div>

        {/* Minimalist Collapsible Accordions (Flat lines, no cards) */}
        <div className="max-w-3xl mx-auto border-t border-brand-dark/10">
          {faqData.faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="border-b border-brand-dark/10 text-left"
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none cursor-pointer group"
                >
                  <span className="font-serif text-base sm:text-lg font-light text-brand-dark group-hover:text-brand-rosegold transition-colors duration-250 tracking-wide">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-grey transition-transform duration-300 shrink-0 ml-4 ${
                      isOpen ? "rotate-180 text-brand-rosegold" : ""
                    }`}
                  />
                </button>

                {/* Answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pt-0 font-sans text-xs sm:text-sm text-brand-grey font-light leading-relaxed pr-8">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
