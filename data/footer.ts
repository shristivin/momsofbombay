export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
}

export interface FooterData {
  brandName: string;
  tagline: string;
  contact: {
    phone: string;
    phoneFormatted: string;
    email: string;
    address: string;
    addressGoogleMaps: string;
  };
  navigation: {
    title: string;
    links: FooterLink[];
  };
  legal: {
    title: string;
    links: FooterLink[];
  };
  socials: SocialLink[];
  copyright: string;
}

export const footerData: FooterData = {
  // brandName: "SHRISTI",
  brandName: "MOMS OF BOMBAY",
  tagline: "Fine Art Maternity & Family Photography in Mumbai. Creating elegant visual legacies for modern mothers.",
  contact: {
    phone: "+917518527869", // WhatsApp format
    phoneFormatted: "+91 75185 27869",
    // email: "hello@shristiphotography.com",
    email: "info.momsofbombay@gmail.com",
    // address: "Suite 402, The Atelier, Landmark Building, Link Road, Bandra West, Mumbai 400050",
    address: "Brahmakumaris Marg, Apollo Bandar, Colaba, Mumbai, Maharashtra 400005.",
    // addressGoogleMaps: "https://maps.google.com/?q=Bandra+West+Mumbai"
    addressGoogleMaps: "https://share.google/oFVx5Y9nLdIWhBsKU"
  },
  navigation: {
    title: "Explore",
    links: [
      { label: "About", href: "#about" },
      { label: "Why Us", href: "#why-choose-us" },
      // { label: "Portfolio", href: "#portfolio" },
      { label: "Packages", href: "#packages" },
      { label: "Process", href: "#process" },
      { label: "FAQ", href: "#faq" }
    ]
  },
  legal: {
    // title: "Studio",
    title: "Office",
    links: [
      // { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Refund Policy", href: "#refunds" },
      { label: "Copyright Notice", href: "#copyright" }
    ]
  },
  socials: [
    { platform: "Instagram", url: "https://www.instagram.com/momsofbombay?igsh=MWZ5cmFtbnVkaDEyYg==", iconName: "Instagram" },
    { platform: "Facebook", url: "https://facebook.com/momsofbombay", iconName: "Facebook" },
    { platform: "Pinterest", url: "https://pinterest.com/momsofbombay", iconName: "Pin" }
  ],
  // copyright: "© 2026 SHRISTI PHOTOGRAPHY. All rights reserved. Designed with ultimate care in Mumbai."
  copyright: "© 2026 MOMS OF BOMBAY. All rights reserved. Designed with ultimate care in Mumbai."
};
