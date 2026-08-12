export interface HeroSliderImage {
  src: string;
  alt: string;
}

export interface HeroData {
  title: string;
  subtitle: string;
  desktopSlides: HeroSliderImage[];
  mobileSlides: HeroSliderImage[];
  ctaText: string;
  form: {
    namePlaceholder: string;
    phonePlaceholder: string;
    dueDateLabel: string;
    submitText: string;
  };
}

export const heroData: HeroData = {
  title: "Timeless Maternity Photography in Mumbai",
  subtitle: "Celebrate your pregnancy with comfortable, stress-free sessions in our climate-controlled studio, at home, or outdoors.",
  desktopSlides: [
    {
      src: "/images/images001.jpeg",
      alt: "Luxury editorial studio maternity photography - warm light"
    },
    {
      src: "/images/images002.png",
      alt: "Elegant outdoor sunset maternity session in Mumbai"
    },
    {
      src: "/images/images003.png",
      alt: "Cosy minimalist home maternity photo shoot"
    },
    {
      src: "/images/images004.png",
      alt: "Fine art editorial maternity photography in Mumbai"
    }
  ],
  mobileSlides: [
    {
      src: "/images/img bg_01.jpg",
      alt: "Maternity session model pose 1"
    },
    
  ],
  ctaText: "Explore Portfolio",
  form: {
    namePlaceholder: "Your Full Name",
    phonePlaceholder: "WhatsApp Phone Number",
    dueDateLabel: "Expected Due Date",
    submitText: "Check Available Dates on WhatsApp"
  }
};
