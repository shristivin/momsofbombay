"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the sticky CTA only after scrolling down 400px
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
          <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white/60 border-t border-brand-dark/5 lg:hidden flex justify-center items-center shadow-lg"
        >
          <Button
            onClick={handleScrollToTop}
            className="w-full max-w-md h-12 bg-brand-rosegold text-brand-dark hover:bg-brand-accent transition-all rounded-xl text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-brand-rosegold/20"
          >
            <Calendar className="w-4 h-4" />
            Reserve Your Session
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
