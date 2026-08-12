export interface WhyUsCard {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide icons
}

export interface WhyUsData {
  title: string;
  subtitle: string;
  cards: WhyUsCard[];
}

export const whyUsData: WhyUsData = {
  title: "Why Mothers Trust Us",
  subtitle: "We believe in providing more than a photoshoot; we provide a stress-free luxury experience tailored entirely to your needs.",
  cards: [
    {
      id: "gowns",
      title: "Designer Gowns",
      description: "Access our exclusive collection of 40+ imported couture gowns, silk wraps, and delicate lace robes designed to celebrate your bump.",
      iconName: "Sparkles"
    },
    {
      id: "styling",
      title: "Professional Styling",
      description: "In-house hair, makeup, and drape styling artists trained to design glowing, timeless looks for photographic lighting.",
      iconName: "Palette"
    },
    {
      id: "sets",
      title: "Luxury Studio Sets",
      description: "Choose from minimalist editorial set ups, soft backdrops, natural window layouts, or floral fine art frames in our Bandra studio.",
      iconName: "Compass"
    },
    {
      id: "comfort",
      title: "Ultimate Comfort",
      description: "A slow-paced, relaxed shoot schedule with generous rest breaks, refreshments, and a cozy changing room designed for expecting moms.",
      iconName: "Smile"
    },
    {
      id: "scheduling",
      title: "Flexible Scheduling",
      description: "Easy rescheduling options to adjust for sudden medical appointments or physical changes, with no stress or penalties.",
      iconName: "CalendarRange"
    },
    {
      id: "safety",
      title: "Safe Environment",
      description: "Fully sanitized climate-controlled studio space adhering to strict hygiene guidelines to safeguard your pregnancy health.",
      iconName: "ShieldCheck"
    },
    {
      id: "partner",
      title: "Partner & Siblings Included",
      description: "Bring your partner and older children to document the family story. They are included in all packages at no extra cost.",
      iconName: "Heart"
    },
    {
      id: "editing",
      title: "Premium Hand Editing",
      description: "Every portrait goes through our signature hand-retouching process for natural skin tones and elegant editorial finishes.",
      iconName: "Crop"
    }
  ]
};
