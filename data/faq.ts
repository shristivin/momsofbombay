export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQData {
  title: string;
  subtitle: string;
  faqs: FAQItem[];
}

export const faqData: FAQData = {
  title: "— QUESTIONS —",
  subtitle: "Everything you're wondering",
  faqs: [
    {
      id: "faq-best-week",
      question: "What is the best week to shoot?",
      answer: "The ideal window is between weeks 28 and 34 of your pregnancy. During this time, your bump is beautifully defined and round, but you still feel comfortable enough to stand, move, and pose. For twins, we recommend slightly earlier—around weeks 24 to 28."
    },
    {
      id: "faq-partner-included",
      question: "Can my partner and family join?",
      answer: "Yes, absolutely! Your partner and siblings are welcomed and highly encouraged to participate in the session at no additional cost. We will dedicate a portion of the session to beautiful couple portraits and family moments."
    },
    {
      id: "faq-privacy",
      question: "What about privacy and social media posting?",
      answer: "Your privacy is our absolute priority. The photos are reserved 100% exclusively for you, with only the photographer and a dedicated assistant present. No photos are shared on social media without your consent."
    },
    
  ]
};
