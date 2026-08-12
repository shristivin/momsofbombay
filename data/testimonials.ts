export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
}

export interface TestimonialsData {
  title: string;
  subtitle: string;
 // googleRatingText: string;
  testimonials: Testimonial[];
}

export const testimonialsData: TestimonialsData = {
  title: " — LOVED BY MOMS OF BOMBAY — ",
  subtitle: "Kind words from mothers",
  // googleRatingText: "5.0 on Google Reviews",
  testimonials: [
    {
      id: "t-1",
      name: "Ananya Mehta",
      location: "BANDRA",
      rating: 5,
      quote: "Shristi made me feel like a queen. I was nervous about my bump but she captured me at my most confident. The photos are stunning and I will treasure them forever."
    },
    {
      id: "t-2",
      name: "Priya Nair & Rohan",
      location: "SOUTH MUMBAI",
      rating: 5,
      quote: "The most relaxed shoot of my life. My husband joined and we have frames we'll cherish forever. Worth every rupee."
    },
    {
      id: "t-3",
      name: "Sana Kapoor",
      location: "POWAI",
      rating: 5,
      quote: "Every Mom of Bombay deserves to experience this, everything was luxurious. Highly recommend to every mom-to-be in Mumbai."
    }
  ]
};
