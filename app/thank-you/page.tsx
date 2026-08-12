"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import { footerData } from "@/data/footer";

export default function ThankYouPage() {
  const handleWhatsAppManual = () => {
    const cleanPhone = footerData.contact.phone.replace(/[^0-9]/g, "");
    const message = "Hi Moms of Bombay, I'd like to check date availability for a maternity session.";
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="min-h-screen w-full bg-brand-bg flex items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Decorative blurred background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-rosegold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container max-w-2xl mx-auto text-center relative z-10">
        
        {/* Animated Check Icon */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-20 h-20 bg-brand-rosegold/10 text-brand-rosegold rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm"
        >
          <CheckCircle2 className="w-10 h-10" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-brand-dark tracking-wide leading-tight mb-6"
        >
          Thank You
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-sans text-brand-grey text-sm sm:text-base font-light leading-relaxed max-w-lg mx-auto mb-10"
        >
          We've received your details and are preparing to check availability for your dates. 
          A WhatsApp window should have opened automatically to connect you directly with us.
        </motion.p>

        {/* Help box */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-brand-secondary/30 border border-brand-dark/5 rounded-2xl p-6 mb-12 max-w-md mx-auto text-left"
        >
          <span className="font-sans text-[10px] tracking-[0.2em] font-extrabold text-brand-rosegold uppercase block mb-1">
            Didn't redirect?
          </span>
          <p className="font-sans text-[11px] leading-relaxed text-brand-dark/85 font-light mb-4">
            If your browser blocked the WhatsApp tab or it failed to open, please click the button below to initiate the chat manually.
          </p>
          <button
            onClick={handleWhatsAppManual}
            className="w-full bg-[#25D366] text-white hover:bg-[#20ba59] transition-all h-11 rounded-xl text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-white/10" />
            Open WhatsApp Chat
          </button>
        </motion.div>

        {/* Back navigation */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-brand-dark/60 hover:text-brand-rosegold text-xs font-semibold uppercase tracking-widest transition-all group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

      </div>
    </main>
  );
}
