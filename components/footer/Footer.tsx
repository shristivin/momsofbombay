"use client";

import { motion } from "framer-motion";
import { MessageCircle, MapPin, Mail, Instagram, Phone } from "lucide-react";
import { footerData } from "@/data/footer";

export default function Footer() {
  const handleWhatsAppChat = () => {
    const cleanPhone = footerData.contact.phone.replace(/[^0-9]/g, "");
    const message = "Hi Shristi, I'd like to chat about booking a maternity photography session.";
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <footer className="bg-[#181818] text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-rosegold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10 text-left items-start max-w-6xl mx-auto">
          
          {/* Left Column: Timeless together & WhatsApp Pill (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight tracking-wide max-w-md">
              Let's create something timeless together.
            </h2>
            
            <div className="pt-2">
              <button
                onClick={handleWhatsAppChat}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white text-[#181818] hover:bg-brand-secondary transition-all rounded-full text-xs sm:text-sm font-semibold tracking-wider cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-[#181818] fill-[#181818]/10" />
                <span>Chat on WhatsApp — {footerData.contact.phoneFormatted}</span>
              </button>
            </div>
          </div>

          {/* Middle Column: OFFICE Details (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-sans text-[10px] tracking-[0.25em] font-bold text-brand-rosegold uppercase">
              Office
            </h4>
            <div className="space-y-4 font-sans text-[11px] sm:text-xs text-white/80 font-light leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-rosegold shrink-0 mt-0.5" />
                <a
                  href={footerData.contact.addressGoogleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-rosegold transition-colors"
                >
                  {footerData.contact.address}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-rosegold shrink-0" />
                <a href={`tel:${footerData.contact.phone}`} className="hover:text-brand-rosegold transition-colors">
                  {footerData.contact.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-rosegold shrink-0" />
                <a href={`mailto:${footerData.contact.email}`} className="hover:text-brand-rosegold transition-colors">
                  {footerData.contact.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: FOLLOW Details (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-sans text-[10px] tracking-[0.25em] font-bold text-brand-rosegold uppercase">
              Follow
            </h4>
            <div className="space-y-4 font-sans text-[11px] sm:text-xs text-white/80 font-light leading-relaxed">
              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-brand-rosegold shrink-0" />
                <a
                  href="https://www.instagram.com/momsofbombay?igsh=MWZ5cmFtbnVkaDEyYg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-rosegold transition-colors"
                >
                  @momsofbombay
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 text-left md:text-left text-[10px] text-white/40 tracking-wider uppercase font-semibold">
          {/* Logo brand */}
          <span className="font-serif text-sm text-white font-medium normal-case tracking-wide">
            Moms of Bombay
          </span>

          {/* Copyright center */}
          <span>
            © 2026 Moms of Bombay. All rights reserved.
          </span>

          {/* Privacy Policy link commented out per request: REMOVE PRIVACY POLICY */}
          {/* <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a> */}
        </div>

      </div>
    </footer>
  );
}
