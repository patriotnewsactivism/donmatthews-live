import type { Metadata } from "next";
import { Suspense } from "react";
import PricingSection from "@/components/PricingSection";
import ProcessSection from "@/components/ProcessSection";
import QuoteForm from "@/components/QuoteForm";
import { FlagshipPage, PageHero } from "@/components/FlagshipShell";

export const metadata: Metadata = {
  title: "Pricing | Don Matthews — Websites from $500",
  description: "Freelance website and app pricing from Don Matthews. Simple sites from $500, custom apps, AI chatbots, voice agents, and full platforms.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <FlagshipPage>
      <PageHero
        eyebrow="HIRE DON"
        title="Website and app pricing."
        intro="Fixed starting prices, a 50% deposit, and a quote before work begins. Fast-start launch pages can go live in 48–72 hours."
      />
      <PricingSection />
      <ProcessSection />
      <Suspense fallback={<div id="quote" className="px-5 py-16 text-center text-white/50">Loading quote form…</div>}>
        <QuoteForm />
      </Suspense>
    </FlagshipPage>
  );
}
