import Link from "next/link";
import { pricingTiers, quoteHref } from "@/lib/freelance";

const groups = [
  { id: "websites", label: "Websites" },
  { id: "apps", label: "Apps" },
  { id: "ai", label: "AI add-ons" },
  { id: "addons", label: "Payments, care, and hourly" },
] as const;

export default function PricingSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 border-b border-white/10 bg-[#0a0908]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#c9a84c] sm:text-xs">PRICING</p>
        <h2 id="pricing-title" className="display-serif mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
          Clear prices. Fast starts.
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/55 sm:text-lg">
          Standard terms: 50% deposit, 50% at launch. Fast start: $500 launch page in 48–72 hours with a $250 deposit.
          Rush 24 hours: $750.
        </p>

        <div className="mt-10 space-y-10">
          {groups.map((group) => (
            <div key={group.id}>
              <h3 className="text-sm font-black uppercase tracking-[0.16em] text-[#d5b45b]">{group.label}</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {pricingTiers
                  .filter((tier) => tier.group === group.id)
                  .map((tier) => (
                    <article
                      key={tier.id}
                      id={tier.id}
                      className="scroll-mt-28 rounded-[1.2rem] border border-white/10 bg-white/[0.025] p-5"
                    >
                      <p className="text-2xl font-black text-[#e0c16b]">{tier.price}</p>
                      <h4 className="mt-2 text-xl font-bold text-[#f0e6d3]">{tier.name}</h4>
                      <p className="mt-2 text-sm leading-6 text-white/50">{tier.detail}</p>
                      <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-white/35">{tier.timeline}</p>
                      {!compact ? (
                        <Link href={quoteHref(tier.id)} className="mt-5 inline-flex text-sm font-black text-[#d8b85e]">
                          Get a quote →
                        </Link>
                      ) : null}
                    </article>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
