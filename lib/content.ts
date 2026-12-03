export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About Us", href: "#about", id: "about" },
  { label: "Benefit", href: "#benefit", id: "benefit" },
  { label: "Community", href: "#community", id: "community" },
];

export const stats = [
  { value: 120, suffix: "k+", label: "quiet check-ins", decimals: 0 },
  { value: 94, suffix: "%", label: "feel clearer in a week", decimals: 0 },
  { value: 4.9, suffix: "/5", label: "average member rating", decimals: 1 },
  { value: 24, suffix: "/7", label: "human care, on hand", decimals: 0 },
];

export type Benefit = {
  number: string;
  title: string;
  body: string;
  icon: "sparkles" | "compass" | "care" | "shield";
};

export const benefits: Benefit[] = [
  {
    number: "01",
    title: "Insight, not information",
    body: "We turn sleep, HRV and biomarkers into one clear next step — not another dashboard to decode.",
    icon: "sparkles",
  },
  {
    number: "02",
    title: "Guidance that knows you",
    body: "Recommendations adapt to your patterns, your pace and what actually helps on the harder days.",
    icon: "compass",
  },
  {
    number: "03",
    title: "Care when you need more",
    body: "Move from a check-in to a licensed clinician without repeating your story from the beginning.",
    icon: "care",
  },
  {
    number: "04",
    title: "Private by design",
    body: "Encrypted, consent-first and never sold. Your signals stay yours — full stop.",
    icon: "shield",
  },
];

export type Step = {
  number: string;
  title: string;
  body: string;
  detail: string;
};

export const steps: Step[] = [
  {
    number: "01",
    title: "Arrive",
    body: "A two-minute check-in with how you actually feel. No scores to chase, no streak to protect.",
    detail: "2 min",
  },
  {
    number: "02",
    title: "Understand",
    body: "Mindora connects the signals behind your day into a pattern you can finally see clearly.",
    detail: "In context",
  },
  {
    number: "03",
    title: "Act",
    body: "Small practices, timely nudges and human care — sized to the moment you are actually in.",
    detail: "Right on time",
  },
];

export type Mood = {
  id: string;
  label: string;
  coherence: number;
  insight: string;
  note: string;
};

export const moods: Mood[] = [
  {
    id: "light",
    label: "Light",
    coherence: 88,
    note: "Ready, with room to spare",
    insight:
      "You are arriving with energy. Protect one deep block today, then let the rest of the day stay lighter.",
  },
  {
    id: "tender",
    label: "Tender",
    coherence: 82,
    note: "Softly stretched, still steady",
    insight:
      "Your HRV is 12% above your weekly baseline. A slower morning may serve you better than a faster one.",
  },
  {
    id: "heavy",
    label: "Heavy",
    coherence: 64,
    note: "Running on a shorter night",
    insight:
      "Sleep ran short and your readiness is low. Start with the smallest useful thing, and count that as enough.",
  },
  {
    id: "restless",
    label: "Restless",
    coherence: 71,
    note: "Heart rate still elevated",
    insight:
      "Your heart rate is still elevated. Two minutes of grounding breath can change the shape of the next hour.",
  },
];

export const planItems = [
  "Four-minute grounding breath",
  "Ten minutes outside before your first meeting",
  "Write down the one thing that matters today",
];

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
  initials: string;
  tone: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "It feels less like an app and more like a place I can put my thoughts down.",
    name: "Maya R.",
    detail: "Eight months with Mindora",
    initials: "MR",
    tone: "#A9D18E",
  },
  {
    quote:
      "The morning insight is eerily accurate. I finally understand why some days feel heavier.",
    name: "Daniel K.",
    detail: "Product designer, London",
    initials: "DK",
    tone: "#D8C08E",
  },
  {
    quote:
      "I love that it never pushes. It just quietly helps, then gets out of the way.",
    name: "Priya S.",
    detail: "New parent, Toronto",
    initials: "PS",
    tone: "#AFC4A2",
  },
  {
    quote:
      "My therapist and I use the weekly summary. It gives us a better place to start.",
    name: "Jonah M.",
    detail: "Two years with Mindora",
    initials: "JM",
    tone: "#C7B7A0",
  },
];

export const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#home" },
      { label: "About Us", href: "#about" },
      { label: "Benefit", href: "#benefit" },
      { label: "Community", href: "#community" },
    ],
  },
  {
    title: "Care",
    links: [
      { label: "Start a check-in", href: "#checkin" },
      { label: "Meet the clinicians", href: "#about" },
      { label: "Help centre", href: "mailto:care@mindora.app" },
      { label: "Contact us", href: "mailto:hello@mindora.app" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Privacy", href: "mailto:privacy@mindora.app" },
      { label: "Security", href: "mailto:security@mindora.app" },
      { label: "Clinical board", href: "#about" },
      { label: "Accessibility", href: "mailto:access@mindora.app" },
    ],
  },
];
