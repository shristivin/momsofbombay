"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { galleryData, GalleryImage } from "@/data/gallery";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("studio");
  const [filteredImages, setFilteredImages] = useState<GalleryImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Filter images based on tab selection
  useEffect(() => {
    setFilteredImages(
      galleryData.images.filter((img) => img.category === activeCategory)
    );
  }, [activeCategory]);

  const openLightbox = (imgId: string) => {
    const idx = filteredImages.findIndex((img) => img.id === imgId);
    if (idx !== -1) {
      setLightboxIndex(idx);
      document.body.style.overflow = "hidden";
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = "unset";
  };

  const navigateLightbox = (direction: "next" | "prev") => {
    if (lightboxIndex === null) return;
    let nextIdx = lightboxIndex;
    if (direction === "next") {
      nextIdx = (lightboxIndex + 1) % filteredImages.length;
    } else {
      nextIdx = (lightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    }
    setLightboxIndex(nextIdx);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") navigateLightbox("next");
      if (e.key === "ArrowLeft") navigateLightbox("prev");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredImages]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (diff > threshold) navigateLightbox("next");
    else if (diff < -threshold) navigateLightbox("prev");
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Helper to split filtered images into 3 staggered columns
  const getColumns = () => {
    const col1: GalleryImage[] = [];
    const col2: GalleryImage[] = [];
    const col3: GalleryImage[] = [];

    filteredImages.forEach((img, idx) => {
      if (idx % 3 === 0) col1.push(img);
      else if (idx % 3 === 1) col2.push(img);
      else col3.push(img);
    });

    return [col1, col2, col3];
  };

  const [col1, col2, col3] = getColumns();

  // Determine aspect ratio class based on column position to stagger heights
  const getAspectClass = (colIdx: number, itemIdx: number) => {
    // Col 1: Tall / Square
    if (colIdx === 0) {
      return itemIdx === 0 ? "aspect-[3/4]" : "aspect-[1/1]";
    }
    // Col 2: Square / Tall
    if (colIdx === 1) {
      return itemIdx === 0 ? "aspect-[1/1]" : "aspect-[3/4]";
    }
    // Col 3: Tall / Square
    return itemIdx === 0 ? "aspect-[3/4]" : "aspect-[1/1]";
  };

  return (
    <section id="portfolio" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Gallery Header with Filters */}
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 text-left border-b border-brand-dark/5 pb-8">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.25em] text-brand-rosegold font-bold block uppercase">
              {galleryData.title}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-brand-dark tracking-wide leading-tight">
              {galleryData.subtitle}
            </h2>
          </div>

          {/* Clean Text-Link Filters */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-2">
            {galleryData.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer pb-2 relative ${
                  activeCategory === cat.id
                    ? "text-brand-rosegold"
                    : "text-brand-grey hover:text-brand-dark"
                }`}
              >
                {cat.label}
                {activeCategory === cat.id && (
                  <motion.div
                    layoutId="activeTabBorder"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-brand-rosegold"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Staggered Masonry Layout (Shows all 6 images) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {[col1, col2, col3].map((columnItems, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-8">
              <AnimatePresence mode="popLayout">
                {columnItems.map((img, itemIdx) => {
                  const aspectClass = getAspectClass(colIdx, itemIdx);

                  return (
                    <motion.div
                      key={img.id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
                      whileHover={{ scale: 1.025 }}
                      className={`relative rounded-[2rem] overflow-hidden group cursor-pointer border border-brand-secondary/40 shadow-sm will-change-transform ${aspectClass}`}
                      onClick={() => openLightbox(img.id)}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out will-change-transform"
                        priority={colIdx === 0 && itemIdx === 0}
                      />
                      
                      {/* Vignette Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

                      {/* Left Bottom Text Overlay */}
                      <div className="absolute bottom-6 left-6 text-left pointer-events-none z-10 overflow-hidden">
                        <span className="text-[9px] uppercase tracking-[0.2em] text-brand-rosegold font-bold block mb-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out will-change-transform">
                          {img.seriesLabel}
                        </span>
                        <h4 className="font-serif text-base sm:text-lg text-white font-light tracking-wide translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out delay-75 will-change-transform">
                          {img.title}
                        </h4>
                      </div>

                      {/* Expand Icon trigger on Hover */}
                      <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 glass-panel border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                        <Maximize2 className="w-3.5 h-3.5 text-white" />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-brand-dark/95 backdrop-blur-md flex flex-col items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer z-50"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={() => navigateLightbox("prev")}
              className="absolute left-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer z-40 hidden sm:flex"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => navigateLightbox("next")}
              className="absolute right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer z-40 hidden sm:flex"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="w-full max-w-4xl max-h-[85vh] px-4 flex flex-col items-center justify-center">
              <div className="relative w-full aspect-[2/3] sm:aspect-[4/5] max-h-[65vh] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={filteredImages[lightboxIndex].src}
                  alt={filteredImages[lightboxIndex].alt}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="mt-6 text-center text-white max-w-xl">
                <span className="text-[10px] uppercase tracking-[0.2em] text-brand-rosegold font-bold block mb-1">
                  {filteredImages[lightboxIndex].seriesLabel}
                </span>
                <h3 className="font-serif text-2xl font-light tracking-wide mb-2">
                  {filteredImages[lightboxIndex].title}
                </h3>
              </div>
            </div>

            <div className="absolute bottom-6 text-white/30 text-[9px] uppercase tracking-widest sm:hidden">
              Swipe Left/Right to Navigate
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
