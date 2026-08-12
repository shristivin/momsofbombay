export interface Offer {
  badge: string;
  items: string[];
  endDate: string; // Date string format (ISO 8601) for the live countdown target
}

export const offerData: Offer = {
  badge: "🎁 Limited Offer",
  items: [
    "Free Designer Gown Access (Value ₹15,000)",
    "Complimentary 12x18 Canvas Print (Value ₹5,000)"
  ],
  endDate: "2026-08-15T23:59:59+05:30", // Mumbai time zone countdown target
};
