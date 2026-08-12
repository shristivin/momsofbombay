export interface PackageFeature {
  text: string;
  included: boolean;
}

export interface PhotographyPackage {
  id: string;
  name: string;
  price: string;
  valuePrice?: string;
  description: string;
  features: PackageFeature[];
  isPopular: boolean;
  ctaText: string;
  details: {
    duration: string;
    gowns: string;
    images: string;
    retouched: string;
    location: string;
  };
}

export interface PackagesData {
  title: string;
  subtitle: string;
  note: string;
  packages: PhotographyPackage[];
}

export const packagesData: PackagesData = {
  title: "Bespoke Packages",
  subtitle: "Choose from our signature experiences, tailored to document your pregnancy with style and luxury.",
  note: "All packages include partner and sibling participation. Custom framing options are available.",
  packages: [
    {
      id: "essential",
      name: "Essential Collection",
      price: "₹35,000",
      description: "Perfect for capturing core, minimalist portraits of this beautiful phase.",
      isPopular: false,
      ctaText: "Inquire on WhatsApp",
      details: {
        duration: "60 Mins Session",
        gowns: "1 Designer Gown Access",
        images: "50+ High-Resolution Digital Images",
        retouched: "10 Editorial Retouched Prints",
        location: "Studio Only"
      },
      features: [
        { text: "Access to Standard Gown Wardrobe", included: true },
        { text: "Dedicated Dressing Assistant", included: true },
        { text: "Partner & Sibling Inclusion", included: true },
        { text: "Professional Hair & Makeup", included: false },
        { text: "Fine-art Canvas Print (12x18)", included: false },
        { text: "Full Raw Files Delivery", included: false }
      ]
    },
    {
      id: "premium",
      name: "Premium Collection",
      price: "₹55,000",
      valuePrice: "₹70,000",
      description: "Our most requested experience, offering expanded options and full pampering.",
      isPopular: true,
      ctaText: "Reserve Premium Plan",
      details: {
        duration: "2 Hours Session",
        gowns: "2 Designer Gown Outfits",
        images: "100+ High-Resolution Digital Images",
        retouched: "20 Editorial Retouched Prints",
        location: "Studio OR Outdoor"
      },
      features: [
        { text: "Access to Premium Gown Wardrobe", included: true },
        { text: "Dedicated Dressing Assistant", included: true },
        { text: "Partner & Sibling Inclusion", included: true },
        { text: "Professional Hair & Makeup (1 Look)", included: true },
        { text: "Complimentary 12x18 Canvas Print", included: true },
        { text: "Full Raw Files Delivery", included: false }
      ]
    },
    {
      id: "signature",
      name: "Signature Legacy",
      price: "₹85,000",
      valuePrice: "₹1,10,000",
      description: "An ultimate fine-art editorial production creating timeless heritage archives.",
      isPopular: false,
      ctaText: "Book Signature Experience",
      details: {
        duration: "Half-Day Session (4 Hours)",
        gowns: "Unlimited Wardrobe Changes",
        images: "200+ High-Resolution Digital Images",
        retouched: "35 Editorial Retouched Prints",
        location: "Studio AND Outdoor/Home"
      },
      features: [
        { text: "Access to Premium & Couture Wardrobe", included: true },
        { text: "Dedicated Dressing Assistant", included: true },
        { text: "Partner & Sibling Inclusion", included: true },
        { text: "Professional Hair & Makeup (2 Looks)", included: true },
        { text: "Premium Fine-art Heirloom Album (20 pages)", included: true },
        { text: "Complimentary 16x24 Framed Canvas", included: true }
      ]
    }
  ]
};
