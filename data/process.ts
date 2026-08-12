export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ProcessData {
  title: string;
  subtitle: string;
  steps: ProcessStep[];
}

export const processData: ProcessData = {
  title: "The Fine Art Process",
  subtitle: "We believe in a slow, premium, and stress-free journey from the initial chat to the delivery of your heirloom portraits.",
  steps: [
    {
      stepNumber: "01",
      title: "WhatsApp Booking",
      subtitle: "Claim promotion & secure date",
      description: "Chat with Shristi on WhatsApp to find a convenient slot, select your base package, and pay a secure deposit to lock in your photoshoot date."
    },
    {
      stepNumber: "02",
      title: "Styling Consultation",
      subtitle: "Tailor your visual theme",
      description: "A digital styling consultation to discuss your wardrobe preferences, select gowns from our wardrobe, and outline set setups tailored to your style."
    },
    {
      stepNumber: "03",
      title: "The Portrait Shoot",
      subtitle: "A comfortable, slow session",
      description: "Enjoy a fully private session at our climate-controlled studio. Hair & makeup is done on-site, and Shristi guides you step-by-step into natural, comfortable poses."
    },
    {
      stepNumber: "04",
      title: "Private Selection",
      subtitle: "Curate your heritage archive",
      description: "Within 48 hours, receive access to a private, password-secured online proof gallery containing light edits to select your favorite portraits."
    },
    {
      stepNumber: "05",
      title: "Delivery & Prints",
      subtitle: "Handcrafted master retouching",
      description: "Our artists hand-retouch your chosen photos. High-resolution digital files and physical canvas prints are securely dispatched to your doorstep within 14 days."
    }
  ]
};
