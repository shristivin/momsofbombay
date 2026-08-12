import Hero from "@/components/hero/Hero";
import TrustBadges from "@/components/shared/TrustBadges";
import About from "@/components/about/About";
// Commented out per request: instead of Why Choose Us elaborated version we will only use icons (TrustBadges)
// import WhyUs from "@/components/why-us/WhyUs";
import Featured from "@/components/featured/Featured";
// Commented out per request: REMOVE FULL PORTFOLIO (NO IMAGES AT ALL)
// import Gallery from "@/components/gallery/Gallery";
import Testimonials from "@/components/testimonials/Testimonials";
// Commented out per request: REMOVE GOOGLE REVIEW
// import GoogleRating from "@/components/shared/GoogleRating";
// Commented out per request: REMOVE TEXT REAL SCARCITY above FAQ section
// import Scarcity from "@/components/shared/Scarcity";
import FAQ from "@/components/faq/FAQ";
import StickyCTA from "@/components/shared/StickyCTA";
import Footer from "@/components/footer/Footer";
// Commented out per request: remove refer and early bird offer
// import SpecialOffers from "@/components/shared/SpecialOffers";

export default function Home() {
  return (
    <>
      <main className="flex-1 flex flex-col w-full relative">
        {/* 1. Hero Section */}
        <div id="hero">
          <Hero />
        </div>

        {/* 2. Featured In Section (Moved here: FEATURED IN section will come after the hero section) */}
        <Featured />

        {/* 3. About Photographer Section */}
        <About />

        {/* 4. Trust Badges / Why Mothers Trust Us (Moved here: This section will come below MY STORY instead of Why Choose Us elaborated version) */}
        <TrustBadges />

        {/* Commented out per request: remove refer and early bird offer
        <SpecialOffers />
        */}

        {/* Why Choose Us Section (Elaborated version commented out per request: instead we only use icons/badges above)
        <WhyUs />
        */}

        {/* Original Featured In Section position commented out
        <Featured />
        */}

        {/* Portfolio Gallery Section (Commented out per request: REMOVE FULL PORTFOLIO)
        <Gallery />
        */}

        {/* 9. Testimonials Section */}
        <Testimonials />

        {/* Google Rating Section (Commented out per request: REMOVE GOOGLE REVIEW)
        <GoogleRating />
        */}

        {/* Scarcity Section (Commented out per request: REMOVE TEXT REAL SCARCITY above FAQ section)
        <Scarcity />
        */}

        {/* 13. FAQ Section */}
        <FAQ />

      </main>

      {/* 15. Sticky CTA (Mobile Only) */}
      <StickyCTA />

      {/* 16. Footer Section */}
      <Footer />
    </>
  );
}

