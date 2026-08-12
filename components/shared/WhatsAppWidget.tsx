"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { footerData } from "@/data/footer";

export default function WhatsAppWidget() {
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Do not auto-show bubble on mobile to prevent blocking layout/form card
    if (window.innerWidth < 1024) return;

    // Show the chat bubble popup after a 3-second delay
    const timer = setTimeout(() => {
      setShowBubble(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleOpenChat = () => {
    const cleanPhone = footerData.contact.phone.replace(/[^0-9]/g, "");
    const message = "Hi Moms of Bombay, I'd like to inquire about booking a maternity photography session.";
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="fixed bottom-24 right-6 lg:bottom-8 lg:right-8 z-50 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* 1. Dismissible Invitation Bubble */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-white text-brand-dark p-4 rounded-2xl shadow-xl border border-brand-dark/5 max-w-[260px] text-left relative pointer-events-auto flex items-start gap-2.5 mb-2 sm:mb-0 bottom-16 sm:bottom-0"
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowBubble(false);
              }}
              className="absolute top-2 right-2 p-1 text-brand-grey/50 hover:text-brand-dark hover:bg-brand-secondary/40 rounded-full transition-all cursor-pointer"
              aria-label="Close message"
            >
              <X className="w-3 h-3" />
            </button>

            {/* Bubble Message */}
            <div className="space-y-1 pr-3">
              <span className="text-[9px] uppercase tracking-wider text-brand-rosegold font-bold block">
                Moms of Bombay
              </span>
              <p className="font-sans text-[11px] leading-relaxed text-brand-dark/90 font-light">
                Hi! Got questions? Let's chat on WhatsApp to discuss your dream shoot!
              </p>
              <button
                onClick={handleOpenChat}
                className="text-[10px] text-brand-accent font-semibold hover:underline block pt-1.5 cursor-pointer text-left"
              >
                Start Chatting
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating Action Button */}
      <div className="pointer-events-auto relative">
        {/* Pulsing Outer Rings */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/20 animate-ping pointer-events-none" />
        
        <button
          onClick={handleOpenChat}
          className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 hover:bg-[#20ba59] active:scale-95 transition-all cursor-pointer relative group"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white/10" />
          
          <span className="sr-only">WhatsApp Chat</span>
        </button>
      </div>

      {/* Commented out per request: replaced with inline Tailwind bottom-24 lg:bottom-8
      <style jsx global>{`
        @media (max-width: 1023px) {
          .fixed.bottom-6.right-6 {
            bottom: 5.5rem !important;
          }
        }
      `}</style>
      */}

    </div>
  );
}
