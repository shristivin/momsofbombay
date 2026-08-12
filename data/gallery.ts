export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "studio" | "outdoor" | "home";
  seriesLabel: string;
  title: string;
}

export interface GalleryCategory {
  id: string;
  label: string;
}

export interface GalleryData {
  title: string;
  subtitle: string;
  categories: GalleryCategory[];
  images: GalleryImage[];
}

export const galleryData: GalleryData = {
  title: "02 — PORTFOLIO",
  subtitle: "Three moods, one story",
  categories: [
    { id: "studio", label: "Studio Glamour" },
    { id: "outdoor", label: "Scenic Outdoor" },
    { id: "home", label: "Cozy At-Home" }
  ],
  images: [
    // STUDIO GLAMOUR (6 images)
    {
      id: "studio-1",
      src: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=800&auto=format&fit=crop",
      alt: "Studio Glamour - Elegant pink gown silhouette",
      category: "studio",
      seriesLabel: "SERIES 01",
      title: "Studio Glamour"
    },
    {
      id: "studio-2",
      src: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop",
      alt: "Studio Glamour - Minimal warm window lighting",
      category: "studio",
      seriesLabel: "SERIES 02",
      title: "Studio Glamour"
    },
    {
      id: "studio-3",
      src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800&auto=format&fit=crop",
      alt: "Studio Glamour - Flowing silk maternity art",
      category: "studio",
      seriesLabel: "SERIES 03",
      title: "Studio Glamour"
    },
    {
      id: "studio-4",
      src: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop",
      alt: "Studio Glamour - High fashion dark background",
      category: "studio",
      seriesLabel: "SERIES 04",
      title: "Studio Glamour"
    },
    {
      id: "studio-5",
      src: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
      alt: "Studio Glamour - Artistic mother and child warmth",
      category: "studio",
      seriesLabel: "SERIES 05",
      title: "Studio Glamour"
    },
    {
      id: "studio-6",
      src: "https://images.unsplash.com/photo-1510154221590-ff63e90a136f?q=80&w=800&auto=format&fit=crop",
      alt: "Studio Glamour - Couture veil maternity session",
      category: "studio",
      seriesLabel: "SERIES 06",
      title: "Studio Glamour"
    },

    // SCENIC OUTDOOR (6 images)
    {
      id: "outdoor-1",
      src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop",
      alt: "Scenic Outdoor - Sunset hills Mumbai",
      category: "outdoor",
      seriesLabel: "SERIES 01",
      title: "Scenic Outdoor"
    },
    {
      id: "outdoor-2",
      src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop",
      alt: "Scenic Outdoor - Deep forest light session",
      category: "outdoor",
      seriesLabel: "SERIES 02",
      title: "Scenic Outdoor"
    },
    {
      id: "outdoor-3",
      src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
      alt: "Scenic Outdoor - Marine Drive beach session",
      category: "outdoor",
      seriesLabel: "SERIES 03",
      title: "Scenic Outdoor"
    },
    {
      id: "outdoor-4",
      src: "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=800&auto=format&fit=crop",
      alt: "Scenic Outdoor - Golden field hour beach",
      category: "outdoor",
      seriesLabel: "SERIES 04",
      title: "Scenic Outdoor"
    },
    {
      id: "outdoor-5",
      src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
      alt: "Scenic Outdoor - Dramatic beach sunset waves",
      category: "outdoor",
      seriesLabel: "SERIES 05",
      title: "Scenic Outdoor"
    },
    {
      id: "outdoor-6",
      src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800&auto=format&fit=crop",
      alt: "Scenic Outdoor - Misty green valley session",
      category: "outdoor",
      seriesLabel: "SERIES 06",
      title: "Scenic Outdoor"
    },

    // COZY AT-HOME (6 images)
    {
      id: "home-1",
      src: "https://images.unsplash.com/photo-1543332164-6e82f355badc?q=80&w=800&auto=format&fit=crop",
      alt: "Cozy At-Home - Soft window backlighting",
      category: "home",
      seriesLabel: "SERIES 01",
      title: "Cozy At-Home"
    },
    {
      id: "home-2",
      src: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=800&auto=format&fit=crop",
      alt: "Cozy At-Home - Morning bedroom warm session",
      category: "home",
      seriesLabel: "SERIES 02",
      title: "Cozy At-Home"
    },
    {
      id: "home-3",
      src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop",
      alt: "Cozy At-Home - Fairy lights backdrop warmth",
      category: "home",
      seriesLabel: "SERIES 03",
      title: "Cozy At-Home"
    },
    {
      id: "home-4",
      src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
      alt: "Cozy At-Home - Morning bedroom sunset reflection",
      category: "home",
      seriesLabel: "SERIES 04",
      title: "Cozy At-Home"
    },
    {
      id: "home-5",
      src: "https://images.unsplash.com/photo-1505693395321-883724634266?q=80&w=800&auto=format&fit=crop",
      alt: "Cozy At-Home - Minimalist white sheets session",
      category: "home",
      seriesLabel: "SERIES 05",
      title: "Cozy At-Home"
    },
    {
      id: "home-6",
      src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=800&auto=format&fit=crop",
      alt: "Cozy At-Home - Nursery cradle moments",
      category: "home",
      seriesLabel: "SERIES 06",
      title: "Cozy At-Home"
    }
  ]
};
