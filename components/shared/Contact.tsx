"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, MapPin, Instagram, ArrowUpRight } from "lucide-react";
import { footerData } from "@/data/footer";

export default function Contact() {
  const whatsappUrl = `https://wa.me/${footerData.contact.phone.replace(/[^0-9]/g, "")}`;

  return (
    <section id="contact" className="py-24 bg-brand-bg relative overflow-hidden border-t border-brand-dark/5">
      {/* Decorative blurred background gold light */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-brand-rosegold/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-widest text-brand-rosegold font-bold mb-3 block"
          >
            Connect
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark tracking-wide leading-tight mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-brand-grey text-sm sm:text-base font-light leading-relaxed"
          >
            Have questions or want to discuss a customized session concept? We are always here to chat.
          </motion.p>
        </div>

        {/* Contact Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Contact Details List - Left (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 text-left">
            
            {/* WhatsApp Block */}
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between p-6 rounded-2xl bg-brand-secondary/35 border border-brand-dark/5 hover:border-brand-rosegold/30 hover:bg-brand-secondary transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-bg flex items-center justify-center border border-brand-dark/5 group-hover:border-brand-rosegold/20 text-brand-rosegold">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-grey font-bold block mb-0.5">
                    WhatsApp Chat
                  </span>
                  <span className="font-serif text-base text-brand-dark font-light group-hover:text-brand-rosegold transition-colors duration-300">
                    {footerData.contact.phoneFormatted}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-brand-grey/40 group-hover:text-brand-rosegold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>

            {/* Email Block */}
            <motion.a
              href={`mailto:${footerData.contact.email}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center justify-between p-6 rounded-2xl bg-brand-secondary/35 border border-brand-dark/5 hover:border-brand-rosegold/30 hover:bg-brand-secondary transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-bg flex items-center justify-center border border-brand-dark/5 group-hover:border-brand-rosegold/20 text-brand-rosegold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-grey font-bold block mb-0.5">
                    Email Inquiry
                  </span>
                  <span className="font-sans text-sm text-brand-dark font-light group-hover:text-brand-rosegold transition-colors duration-300">
                    {footerData.contact.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-brand-grey/40 group-hover:text-brand-rosegold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>

            {/* Instagram Block */}
            <motion.a
              href={footerData.socials[0].url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-between p-6 rounded-2xl bg-brand-secondary/35 border border-brand-dark/5 hover:border-brand-rosegold/30 hover:bg-brand-secondary transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-bg flex items-center justify-center border border-brand-dark/5 group-hover:border-brand-rosegold/20 text-brand-rosegold">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-grey font-bold block mb-0.5">
                    Follow Portfolio
                  </span>
                  <span className="font-sans text-sm text-brand-dark font-light group-hover:text-brand-rosegold transition-colors duration-300">
                    @momsofbombay
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-brand-grey/40 group-hover:text-brand-rosegold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>

            {/* Address Location Block */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6 rounded-2xl bg-brand-secondary/35 border border-brand-dark/5 flex items-start gap-4 cursor-default"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-bg flex items-center justify-center border border-brand-dark/5 text-brand-rosegold shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-brand-grey font-bold block mb-0.5">
                  Studio Address
                </span>
                <p className="font-sans text-xs text-brand-dark font-light leading-relaxed">
                  {footerData.contact.address}
                </p>
              </div>
            </motion.div>

          </div>

          {/* Map Location Card - Right (6 cols) */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full h-full min-h-[300px] rounded-3xl bg-brand-secondary/50 border border-brand-dark/5 overflow-hidden relative shadow-md p-8 flex flex-col justify-between text-left"
            >
              <div className="absolute inset-4 border border-brand-rosegold/10 rounded-2xl pointer-events-none z-10" />

              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] text-brand-rosegold font-bold block mb-1">
                  Bandra Studio Location
                </span>
                <h3 className="font-serif text-2xl font-light text-brand-dark tracking-wide mb-3">
                  Mumbai Central Atelier
                </h3>
                <p className="font-sans text-xs text-brand-grey font-light leading-relaxed max-w-sm">
                  Located in the heart of Bandra West, our studio offers seamless transport connectivity and nearby parking slots for family convenience.
                </p>
              </div>

              {/* Styled Vector Map Placeholder */}
              <div className="w-full h-40 bg-brand-bg border border-brand-dark/5 rounded-xl mt-6 relative flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C79A7B_1.5px,transparent_1.5px)] [background-size:16px_16px]" />
                <div className="absolute w-20 h-20 bg-brand-rosegold/10 rounded-full blur-xl animate-pulse" />
                <motion.a
                  href={footerData.contact.addressGoogleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  className="px-4 py-2 bg-brand-rosegold text-brand-dark text-[10px] font-semibold uppercase tracking-widest rounded-lg flex items-center gap-1.5 shadow-sm border border-brand-rosegold z-10 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Open in Google Maps
                </motion.a>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
