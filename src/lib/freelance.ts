export const CONTACT_EMAIL = "patriotnewsactivism@gmail.com";
export const PRESS_EMAIL = "press@wtpnews.org";

export const pricingTiers = [
  {
    id: "simple-website",
    name: "Simple website",
    detail: "One-page scrolling site",
    price: "$500",
    timeline: "2–3 days",
    group: "websites",
  },
  {
    id: "starter-news",
    name: "Starter news website",
    detail: "Local news homepage and article pages",
    price: "from $1,000",
    timeline: "Scoped after the call",
    group: "websites",
  },
  {
    id: "small-business",
    name: "Small business website",
    detail: "Multi-section site for a local or service business",
    price: "$1,500",
    timeline: "1–2 weeks",
    group: "websites",
  },
  {
    id: "ecommerce",
    name: "E-commerce store",
    detail: "Catalog, cart, and checkout",
    price: "from $3,000",
    timeline: "Scoped after the call",
    group: "websites",
  },
  {
    id: "quick-app",
    name: "Quick app",
    detail: "AI-assisted build",
    price: "from $2,000",
    timeline: "3–7 days",
    group: "apps",
  },
  {
    id: "starter-app",
    name: "Starter web app",
    detail: "One core workflow.",
    price: "from $3,000",
    timeline: "Scoped after the call",
    group: "apps",
  },
  {
    id: "starter-saas",
    name: "Ready-to-go SaaS",
    detail: "Your own branded SaaS like BuildMyBot.App",
    price: "from $4,000",
    timeline: "Scoped after the call",
    group: "apps",
  },
  {
    id: "custom-mvp",
    name: "Custom web app or MVP",
    detail: "Accounts, data, and a working product",
    price: "from $5,000",
    timeline: "3–6 weeks",
    group: "apps",
  },
  {
    id: "full-platform",
    name: "Full platform",
    detail: "Like Give-A-Gallon",
    price: "from $10,000",
    timeline: "6–10 weeks",
    group: "apps",
  },
  {
    id: "ai-chatbot",
    name: "AI chatbot for your website",
    detail: "Answers visitors from your own business knowledge",
    price: "from $1,500",
    timeline: "Scoped after the call",
    group: "ai",
  },
  {
    id: "ai-voice",
    name: "AI voice agent / receptionist",
    detail: "Answers calls and captures leads",
    price: "from $2,500",
    timeline: "Scoped after the call",
    group: "ai",
  },
  {
    id: "payments",
    name: "Payments integration",
    detail: "Checkout, donations, or deposits",
    price: "from $750",
    timeline: "Scoped after the call",
    group: "addons",
  },
  {
    id: "care-plan",
    name: "Monthly care plan",
    detail: "Updates, fixes, and hosting help",
    price: "$150/month",
    timeline: "Ongoing",
    group: "addons",
  },
  {
    id: "hourly",
    name: "Hourly",
    detail: "Fixes, changes, and consulting",
    price: "$75/hour",
    timeline: "As needed",
    group: "addons",
  },
] as const;

export type PricingTierId = (typeof pricingTiers)[number]["id"];

export const projectTypeOptions = [
  ...pricingTiers.map((tier) => ({
    id: tier.id,
    label: `${tier.name} — ${tier.price}`,
  })),
  { id: "fast-start", label: "Fast start launch page — $500" },
  { id: "rush-24h", label: "Rush 24-hour launch page — $750" },
  { id: "not-sure", label: "Not sure yet — help me pick" },
] as const;

export const budgetOptions = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $3,000",
  "$3,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Not sure yet",
] as const;

export const processSteps = [
  { step: "01", title: "Call", text: "Tell Don what you need. A short call is enough to size the job." },
  { step: "02", title: "Quote", text: "You get a written scope, price, and timeline before any work starts." },
  { step: "03", title: "50% deposit", text: "Work begins after the deposit. The remaining 50% is due at launch." },
  { step: "04", title: "Build", text: "Don builds the site or app, shares progress, and folds in your feedback." },
  { step: "05", title: "Launch", text: "The project goes live, you pay the balance, and the care plan is optional." },
] as const;

export const freelanceFaqs = [
  {
    q: "How fast can you start?",
    a: "A $500 launch page can go live in 48–72 hours with a $250 deposit. Rush 24-hour delivery is $750. Larger sites and apps start after the quote and 50% deposit.",
  },
  {
    q: "What do I need to provide?",
    a: "Your business name, what the site or app should do, any logo or photos you already have, and who should receive leads. Don can work from a rough brief.",
  },
  {
    q: "Do you build both websites and apps?",
    a: "Yes. Brochure sites, news sites, stores, custom web apps, AI chatbots, voice receptionists, and payment flows. The portfolio on this page shows live examples.",
  },
  {
    q: "How does payment work?",
    a: "Standard terms are 50% deposit and 50% at launch. The fast-start launch page uses a $250 deposit. Hourly work is $75/hour.",
  },
  {
    q: "Can you add a chatbot, voice agent, or payments later?",
    a: "Yes. Those are listed as separate add-ons, and they can also be built into a new site or app from the start.",
  },
  {
    q: "Who owns the finished work?",
    a: "You own the site or app built for your business. Don can host it, hand it off, or stay on with the monthly care plan.",
  },
] as const;

export function quoteHref(tierId?: string) {
  return tierId ? `/?tier=${encodeURIComponent(tierId)}#quote` : "/#quote";
}

export function pricingHref(tierId?: string) {
  return tierId ? `/pricing#${tierId}` : "/pricing";
}
