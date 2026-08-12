import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope, DM_Sans } from "next/font/google";
import "./globals.css";
// LenisProvider disabled for performance testing
import BackgroundEffects from "@/components/shared/BackgroundEffects";
import { footerData } from "@/data/footer";
import { faqData } from "@/data/faq";
import { testimonialsData } from "@/data/testimonials";
import WhatsAppWidget from "@/components/shared/WhatsAppWidget";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Timeless Luxury Maternity Photography Mumbai | Moms of Bombay",
  description:
    "Celebrate your pregnancy with premium, stress-free maternity portrait sessions at Moms of Bombay's climate-controlled studio, outdoors, or in Colaba Mumbai. Includes gowns & styling.",
  keywords: [
    "Maternity Photography Mumbai",
    "Luxury Pregnancy Photoshoot Colaba",
    "Fine Art Maternity Studio Mumbai",
    "Best Maternity Photographer Mumbai",
    "Newborn Photography Mumbai",
    "Pregnancy Outfits Mumbai",
  ],
  alternates: {
    canonical: "https://shristiphotography.com",
  },
  openGraph: {
    title: "Luxury Maternity & Fine Art Photography Mumbai | Moms of Bombay",
    description:
      "Capturing the raw beauty and deep emotions of motherhood with a high-end, editorial fashion aesthetic in Colaba, Mumbai.",
    url: "https://shristiphotography.com",
    siteName: "Moms of Bombay",
    images: [
      {
        url: "https://shristiphotography.com/images/hero-1.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury Maternity Photography by Moms of Bombay",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Maternity Photography Mumbai | Moms of Bombay",
    description:
      "Timeless, elegant, and private pregnancy portrait sessions in Mumbai.",
    images: ["https://shristiphotography.com/images/hero-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Generate Local Business Schema
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Moms of Bombay",
    "image": "https://shristiphotography.com/images/about-photographer.jpg",
    "@id": "https://shristiphotography.com/#studio",
    "url": "https://shristiphotography.com",
    "telephone": footerData.contact.phone,
    "priceRange": "₹₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": footerData.contact.address,
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "400005",
      "addressCountry": "IN",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 18.9269,
      "longitude": 72.8236,
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      "opens": "09:00",
      "closes": "20:00",
    },
    "sameAs": footerData.socials.map((social) => social.url),
  };

  // Generate FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqData.faqs.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  // Generate Aggregate Review Rating Schema
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    "itemReviewed": {
      "@type": "LocalBusiness",
      "name": "Moms of Bombay",
      "image": "https://shristiphotography.com/images/about-photographer.jpg",
      "telephone": footerData.contact.phone,
      "priceRange": "₹₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": footerData.contact.address,
        "addressLocality": "Mumbai",
        "addressCountry": "IN",
      },
    },
    "ratingValue": "5.0",
    "reviewCount": "150",
  };

  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${manrope.variable} ${dmSans.variable} min-h-screen antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
        />
      </head>
      <body className="min-h-screen bg-brand-bg text-brand-dark flex flex-col font-sans">
        <BackgroundEffects />
        <div className="flex-1 flex flex-col relative z-10">{children}</div>
        <WhatsAppWidget />
      </body>
    </html>
  );
}

