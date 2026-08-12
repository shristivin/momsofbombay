export interface BTSItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
}

export interface BTSData {
  title: string;
  subtitle: string;
  items: BTSItem[];
}

export const btsData: BTSData = {
  title: "Inside the Atelier Studio",
  subtitle: "Every corner of our private Bandra sanctuary is designed to offer maximum comfort, utility, and a premium experience.",
  items: [
    {
      id: "wardrobe",
      title: "Couture Wardrobe Area",
      description: "Step into our wardrobe suite housing over 40 imported designer gowns, silk drapes, floral wreaths, and luxury robes tailored to fit and flatter your curves.",
      imageSrc: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "makeup",
      title: "Makeup & Prep Vanity",
      description: "Our studio features a professional, fully lit vanity station where our expert hair and makeup artists prepare you comfortably over coffee.",
      imageSrc: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "changing",
      title: "Private Changing Suite",
      description: "A cozy, completely secure room with comfortable seating, full-length vanity mirrors, and basic amenities for nursing and dressing in absolute privacy.",
      imageSrc: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "lighting",
      title: "Calibrated Portrait Lighting",
      description: "Equipped with state-of-the-art broncolor softboxes designed specifically to emulate natural window glow while highlighting your bump with soft gradients.",
      imageSrc: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop"
    }
  ]
};
