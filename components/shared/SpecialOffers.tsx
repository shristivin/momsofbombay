"use client";

import { motion } from "framer-motion";
import { Calendar, Users, ArrowRight } from "lucide-react";

export default function SpecialOffers() {
  const offers = [
    {
      title: "Early Bird Offer",
      description: "Book your maternity shoot 7 days in advance",
      discount: "10% OFF",
      details: "Plan ahead to secure your preferred date and enjoy a special courtesy reduction on any package.",
      icon: Calendar,
    },
    {
      title: "Refer-a-Friend Offer",
      description: "Refer another expecting couple",
      discount: "₹1,000 OFF",
      details: "Spread the love. You get ₹1,000 off your next session once your referred couple books theirs.",
      icon: Users,
    },
  ];

  const scrollToHero = () => {
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="offers" className="py-24 bg-brand-secondary/40 relative overflow-hidden border-t border-brand-dark/5">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold block uppercase">
            Special Offers
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark leading-tight tracking-wide">
            Active Promotions for Moms
          </h2>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {offers.map((offer, idx) => {
            const Icon = offer.icon;
            return (
              <motion.div
                key={offer.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white rounded-3xl p-8 border-2 border-brand-rosegold/10 shadow-xl shadow-brand-dark/[0.02] flex flex-col justify-between hover:border-brand-rosegold hover:shadow-brand-rosegold/5 transition-all duration-300 group"
              >
                <div className="space-y-6">
                  {/* Icon & Discount Badge */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-brand-secondary rounded-2xl text-brand-rosegold group-hover:bg-brand-rosegold/10 transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-serif text-lg sm:text-xl font-semibold text-brand-rosegold bg-brand-secondary/50 px-4 py-1.5 rounded-full">
                      {offer.discount}
                    </span>
                  </div>

                  {/* Offer Info */}
                  <div className="space-y-2 text-left">
                    <h3 className="font-serif text-xl font-medium text-brand-dark">
                      {offer.title}
                    </h3>
                    <p className="font-sans text-sm font-semibold text-brand-dark/90">
                      {offer.description}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-brand-grey font-light leading-relaxed pt-2">
                      {offer.details}
                    </p>
                  </div>
                </div>

                {/* Claim CTA */}
                <div className="pt-8 mt-auto text-left">
                  <button
                    onClick={scrollToHero}
                    className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-wider text-brand-rosegold hover:text-brand-accent transition-colors duration-300 cursor-pointer"
                  >
                    <span>Claim Offer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
