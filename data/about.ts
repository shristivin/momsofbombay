/* export interface AboutHighlight {
  title: string;
  description: string;
  iconName: string;
} */

export interface AboutData {
  title: string;
  subtitle: string;
  story: string[];
  imageSrc: string;
  imageAlt: string;
//  highlights: AboutHighlight[];
}

export const aboutData: AboutData = {
  title: "— MY STORY —",
  subtitle: "You are the art. I simply hold the light.",
  story: [
   "Im Shristi, for past 2 years I worked as a fashion photographer, mastering the art of light, styling and effortless compositions. But behind all the glamour, I found myself longing for something deeper than curated perfection I wanted to capture real, unfiltered love. That change brought me to maternity photography, the purest form of love that exists.It showed me the raw, sacred, and unconditional love of a mother holding space for a life she hasn't even met yet. ",
    "To me, maternity photography isn't just a single afternoon, it's the first chapter of a breathtaking story. I love walking alongside families from that very first quiet bump shoot, to the tiny toes of newborn days, to the joyful chaos of sitting up, all the way to blowing out that very first birthday candle. Your baby will grow in the blink of an eye, but these photographs ensure you can hold onto every precious, fleeting milestone forever."
  ],
  // imageSrc: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop",
  imageSrc: "/images/shristi.jpeg",
  imageAlt: "Shristi - Fine Art Maternity Photographer at Moms of Bombay",
 /* highlights: [
    {
      title: "Golden Hour Magic",
      description: "Natural, sun-drenched outdoor portraiture",
      iconName: "sun"
    },
    {
      title: "Editorial Expertise",
      description: "High-fashion technique meets authentic, raw emotion.",
      iconName: "wand-sparkles"
    },
    {
      title: "100% photo privacy option",
      description: "Your images stay yours, always.",
      iconName: "lock"
    }
  ] */
};
