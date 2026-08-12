"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Gift, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { heroData } from "@/data/hero";
import { offerData } from "@/data/offer";
import { footerData } from "@/data/footer";

// Lead validation schema
const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone number must be at least 10 digits").regex(/^[0-9+\s-]+$/, "Invalid phone format"),
  dueDate: z.string().min(1, "Expected due date or week is required"),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export default function Hero() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const slides = isMounted && isMobile ? heroData.mobileSlides : heroData.desktopSlides;
  const activeIndex = currentSlide >= slides.length ? 0 : currentSlide;

  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
  });

  // Background carousel auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Countdown timer logic
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(offerData.endDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft({hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
      
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  const onSubmit = async (data: LeadFormValues) => {
    setLoading(true);

    /* Commented out Web3Forms logic
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE";
    try {
      if (accessKey && accessKey !== "YOUR_ACCESS_KEY_HERE") {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: data.name,
            phone: data.phone,
            dueDate: data.dueDate,
            subject: `New Maternity Photography Lead: ${data.name}`,
            from_name: "Maternity Atelier Mumbai",
          }),
        });
      }
    } catch (err) {
      console.error("Email notification dispatch failed:", err);
    }
    */

    // Commented out per request: leads exclusively on WhatsApp (no email)
    /*
    // Workable Zero-Setup Form Submission via FormSubmit.co
    try {
      await fetch("https://formsubmit.co/ajax/info.momsofbombay@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          "Due Date or Pregnancy Week": data.dueDate,
          _subject: `New Lead from Moms of Bombay: ${data.name}`,
        }),
      });
    } catch (err) {
      console.error("FormSubmit lead dispatch failed:", err);
    }
    */

    setLoading(false);
    setIsSubmitted(true);

    const studioPhone = footerData.contact.phone.replace(/[^0-9]/g, "");
    const message = `Hi Moms of Bombay, I'd like to check date availability for a maternity session.\n\n*Name:* ${data.name}\n*Phone:* ${data.phone}\n*Due Date/Week:* ${data.dueDate}\n\nI want to claim the Limited Offer: Book Now to get Free Printed Polaroid Photos.`;
    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${studioPhone}?text=${encodedMsg}`;

    window.open(whatsappUrl, "_blank");

    // Redirect to Thank You page after a short delay
    setTimeout(() => {
      router.push("/thank-you");
    }, 1500);
  };

  const handleWhatsAppDirect = () => {
    const studioPhone = footerData.contact.phone.replace(/[^0-9]/g, "");
    const message = `Hi Shristi, I would like to inquire about booking a maternity session.`;
    window.open(`https://wa.me/${studioPhone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section className="relative min-h-screen lg:min-h-[720px] lg:h-[85vh] w-full flex flex-col justify-start lg:justify-between pt-24 pb-16 lg:pt-32 lg:pb-16 bg-brand-dark">
      {/* 1. Background Slider */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={slides[activeIndex].src}
              alt={slides[activeIndex].alt}
              fill
              priority
              className="object-cover object-center scale-100 animate-kenburns will-change-transform"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/55 z-1" />
      </div>

      {/* 2. Top Header Navigation */}
      {/* Commented out per request: remove ugly black border line
      <header className="absolute top-0 left-0 right-0 z-50 py-6 px-4 md:px-8 border-b border-white/5 bg-gradient-to-b from-black/40 to-transparent">
      */}
      <header className="absolute top-0 left-0 right-0 z-50 py-4 sm:py-6 px-4 md:px-8 bg-gradient-to-b from-black/40 to-transparent">
        <div className="container mx-auto flex items-center justify-center lg:justify-between">
          {/* Logo Brand */}
          <div className="text-center lg:text-left">
            <h1 className="font-serif text-sm sm:text-lg tracking-[0.15em] text-white font-medium leading-none uppercase">
              Moms of Bombay
            </h1>
            <span className="font-sans text-[7px] sm:text-[8px] tracking-[0.25em] text-white/50 block mt-1 uppercase font-semibold">
              Shristi Gupta — Mumbai
            </span>
          </div>

          {/* Right Header: Dynamic Countdown + WhatsApp Pill */}
          <div className="flex items-center gap-6">
            {/* Commented out per request: remove this too.. ugly af (header countdown)
            <div className="hidden sm:block text-right">
              <span className="text-[9px] uppercase tracking-widest text-white/40 block">
                Offer Ends
              </span>
              <span className="font-sans text-xs font-semibold text-white tracking-wider">
                 {String(timeLeft.hours).padStart(2, "0")}h : {String(timeLeft.minutes).padStart(2, "0")}m
              </span>
            </div>
            */}

            {/* Commented out per request: replace with circular green WhatsApp button
            <button
              onClick={handleWhatsAppDirect}
              className="px-5 py-2.5 bg-white border border-white rounded-full flex items-center gap-2 hover:bg-brand-secondary hover:border-brand-secondary transition-all cursor-pointer shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-brand-dark fill-brand-dark/10" />
              <span className="font-sans text-xs font-semibold tracking-wider text-brand-dark">
                WhatsApp
              </span>
            </button>
            */}
            {/* Commented out per request: remove this whatsapp in icon bar (header direct link)
            <button
              onClick={handleWhatsAppDirect}
              className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 hover:bg-[#20ba59] active:scale-95 transition-all cursor-pointer shadow-md"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-5 h-5 fill-white/10" />
            </button>
            */}
          </div>
        </div>
      </header>

      {/* 3. Main Hero Body Content */}
      <div className="container mx-auto px-4 md:px-12 max-w-7xl relative z-10 my-8 lg:my-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-8 lg:gap-y-0 items-center pt-8">
          
          {/* Left Column: Headlines & Sub-elements */}
          <div className="lg:col-span-7 text-white text-center lg:text-left max-w-xl mx-auto lg:mx-0 space-y-6 flex flex-col items-center lg:items-start">
            
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[10px] tracking-[0.3em] text-brand-rosegold font-semibold block uppercase text-center lg:text-left"
            >
              Est. Mumbai
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.0rem] font-light leading-[1.1] text-brand-bg tracking-wide text-center lg:text-left"
            >
              Timeless Maternity <br className="hidden md:inline" />
              Photography in <br className="hidden md:inline" />
              Mumbai
            </motion.h2>

            {/* Commented out per request: DELETE Celebrate your pregnancy...
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans text-white/80 text-sm sm:text-base font-light leading-relaxed max-w-md"
            >
              Celebrate your pregnancy with comfortable, stress-free sessions in our climate-controlled studio, at home, or outdoors.
            </motion.p>
            */}

            {/* Unified Luxury Voucher Card (Merges offer and countdown into a single high-end pass) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col items-center lg:items-start p-5 sm:p-6 rounded-3xl border border-brand-rosegold/30 bg-brand-dark/45 backdrop-blur-md shadow-xl shadow-brand-rosegold/5 max-w-md w-full"
            >
              {/* Top part: Voucher Value */}
              <div className="flex flex-col items-center lg:items-start gap-4 w-full">
                <div className="p-3 bg-brand-rosegold/20 rounded-2xl text-brand-rosegold shrink-0 animate-pulse">
                  <Gift className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 text-center lg:text-left w-full">
                  <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.25em] font-extrabold text-brand-rosegold uppercase block">
                    Exclusive Booking Gift
                  </span>
                  <p className="font-serif text-lg sm:text-xl font-light leading-snug text-white text-center lg:text-left">
                    <strong className="text-brand-rosegold font-semibold">Book Now</strong> to Claim <strong className="text-brand-rosegold font-semibold">Free</strong> Polaroid Photos
                  </p>
                </div>
              </div>

              {/* Dotted Divider */}
              <div className="w-full border-t border-dashed border-white/15 my-4" />

              {/* Bottom part: Minimal Luxury Timer */}
              <div className="flex flex-col items-center lg:items-start w-full space-y-2">
                <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-white/50 uppercase font-semibold text-center lg:text-left w-full">
                  Voucher Claim Window Closes In
                </span>
                <div className="flex items-center gap-3 text-white justify-center lg:justify-start w-full">
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-serif text-2xl sm:text-3xl font-light text-white tracking-wide font-numbers">
                      {String(timeLeft.hours).padStart(2, "0")}
                    </span>
                    <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-white/40 ml-0.5">h</span>
                  </div>
                  <span className="text-white/40 font-serif text-xl sm:text-2xl font-light">:</span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-serif text-2xl sm:text-3xl font-light text-white tracking-wide font-numbers">
                      {String(timeLeft.minutes).padStart(2, "0")}
                    </span>
                    <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-white/40 ml-0.5">m</span>
                  </div>
                  <span className="text-white/40 font-serif text-xl sm:text-2xl font-light">:</span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="font-serif text-2xl sm:text-3xl font-light text-white tracking-wide font-numbers">
                      {String(timeLeft.seconds).padStart(2, "0")}
                    </span>
                    <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-white/40 ml-0.5">s</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Solid White Lead Capture Form Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-md bg-white rounded-3xl p-5 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6"
                  >
                    {/* Form header */}
                    <div className="text-left space-y-1">
                      <span className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold block uppercase">
                        Check your date
                      </span>
                      <h3 className="font-serif text-2xl text-brand-dark font-light tracking-wide leading-tight">
                        Reply within minutes on WhatsApp.
                      </h3>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      {/* Name input */}
                      <div className="space-y-1 text-left">
                        <Label htmlFor="name" className="text-[9px] uppercase tracking-wider text-brand-grey font-bold">
                          Your Name
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="e.g. Ananya"
                          className="bg-transparent border-0 border-b border-brand-dark/10 rounded-none text-brand-dark placeholder:text-brand-grey/40 focus:border-brand-rosegold focus:ring-0 px-0 h-10 shadow-none font-sans text-sm focus-visible:ring-0 focus-visible:border-b-2"
                          {...register("name")}
                        />
                        {errors.name && (
                          <p className="text-red-500 text-[10px] tracking-wide mt-0.5">{errors.name.message}</p>
                        )}
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1 text-left">
                        <Label htmlFor="phone" className="text-[9px] uppercase tracking-wider text-brand-grey font-bold">
                          WhatsApp / Phone
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 ..."
                          className="bg-transparent border-0 border-b border-brand-dark/10 rounded-none text-brand-dark placeholder:text-brand-grey/40 focus:border-brand-rosegold focus:ring-0 px-0 h-10 shadow-none font-sans text-sm focus-visible:ring-0 focus-visible:border-b-2"
                          {...register("phone")}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-[10px] tracking-wide mt-0.5">{errors.phone.message}</p>
                        )}
                      </div>

                      {/* Due Date Input - Flexible Text Field */}
                      <div className="space-y-1 text-left">
                        <Label htmlFor="dueDate" className="text-[9px] uppercase tracking-wider text-brand-grey font-bold">
                          Due Date / Week of Pregnancy
                        </Label>
                        <Input
                          id="dueDate"
                          type="text"
                          placeholder="e.g. Week 30 / 15 Jan"
                          className="bg-transparent border-0 border-b border-brand-dark/10 rounded-none text-brand-dark placeholder:text-brand-grey/40 focus:border-brand-rosegold focus:ring-0 px-0 h-10 shadow-none font-sans text-sm focus-visible:ring-0 focus-visible:border-b-2"
                          {...register("dueDate")}
                        />
                        {errors.dueDate && (
                          <p className="text-red-500 text-[10px] tracking-wide mt-0.5">{errors.dueDate.message}</p>
                        )}
                      </div>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-brand-accent text-white hover:bg-brand-rosegold transition-all h-12 rounded-xl text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer shadow-md mt-6"
                      >
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            Check Available Dates on WhatsApp
                          </>
                        )}
                      </Button>
                    </form>

                    {/* Subtext */}
                    <p className="text-[10px] text-brand-grey/80 tracking-wide text-center">
                      No spam. Just a warm reply on WhatsApp.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 flex flex-col items-center justify-center space-y-4"
                  >
                    <div className="w-12 h-12 bg-brand-rosegold/20 rounded-full flex items-center justify-center text-brand-rosegold">
                      <MessageCircle className="w-6 h-6 fill-brand-rosegold/10" />
                    </div>
                    <h2 className="font-serif text-2xl font-light text-brand-dark">
                      Connecting...
                    </h2>
                    <p className="font-sans text-brand-grey text-xs font-light leading-relaxed max-w-xs">
                      Redirecting you to WhatsApp to connect with Shristi and claim your exclusive bonuses.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="link"
                      className="text-brand-rosegold hover:text-brand-accent text-xs uppercase tracking-wider"
                    >
                      Go back & edit
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Commented out per request: Put TIMER BELOW THE OFFER
      <div className="container mx-auto px-4 md:px-8 relative z-10 w-full">
        <div className="flex flex-col items-start space-y-4">
          <span className="text-[9px] uppercase tracking-[0.25em] text-brand-rosegold font-semibold">
          <br/><br/>  
            Special Offer Expires In
          </span>
          
          <div className="flex items-start gap-4 sm:gap-6 text-left">
            <div className="flex flex-col">
              <span className="font-serif text-4xl sm:text-5xl font-light text-white tracking-wide font-numbers">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-[8px] uppercase tracking-widest text-white/40 mt-1 font-semibold">
                Hrs
              </span>
            </div>
            <span className="font-serif text-4xl sm:text-5xl font-light text-white/30">:</span>
            <div className="flex flex-col">
              <span className="font-serif text-4xl sm:text-5xl font-light text-white tracking-wide font-numbers">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-[8px] uppercase tracking-widest text-white/40 mt-1 font-semibold">
                Min
              </span>
            </div>
            <span className="font-serif text-4xl sm:text-5xl font-light text-white/30">:</span>
            <div className="flex flex-col">
              <span className="font-serif text-4xl sm:text-5xl font-light text-white tracking-wide font-numbers">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="text-[8px] uppercase tracking-widest text-white/40 mt-1 font-semibold">
                Sec
              </span>
            </div>
          </div>
        </div>
      </div>
      */}
    </section>
  );
}
