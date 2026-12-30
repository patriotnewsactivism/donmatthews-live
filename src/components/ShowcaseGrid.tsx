import Image from "next/image";
import Link from "next/link";
import { pricingHref, pricingTiers, quoteHref } from "@/lib/freelance";
import type { ShowcaseItem } from "@/lib/showcase";

function ProjectPricing({ item }: { item: ShowcaseItem }) {
  const tierId = item.id === "codeforge" ? "custom-mvp" : item.tierId;
  const tier = pricingTiers.find((entry) => entry.id === tierId);
  const scope: Record<string, string> = {
    "simple-website": "One-page website",
    "small-business": "Multi-section website",
    "quick-app": "Single-feature app",
    "custom-mvp": "First version with accounts and saved data",
    "full-platform": "Custom platform",
    "ai-voice": "AI receptionist with lead capture",
  };

  return (
    <>
      <Link href={pricingHref(tierId)} className="inline-flex min-h-11 flex-col justify-center text-sm font-black text-[#d8b85e]">
        <span>Get something like this →</span>
        {tier && (
          <span className="mt-1 text-xs font-medium leading-5 text-white/75">
            {item.id === "codeforge" ? "First version with accounts and saved projects" : scope[tierId] ?? tier.name}
            {" · Starting at "}<strong className="text-[#f0e6d3]">{tier.price.replace(/^from /, "")}</strong>
          </span>
        )}
      </Link>
      <Link href={quoteHref(tierId)} className="inline-flex min-h-11 items-center text-sm font-black text-white/70">
        Request a quote →
      </Link>
    </>
  );
}

export default function ShowcaseGrid({
  id,
  eyebrow,
  title,
  intro,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  items: ShowcaseItem[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-b border-white/10 bg-[linear-gradient(180deg,#100e0c,#090807)]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#c9a84c] sm:text-xs">{eyebrow}</p>
        <h2 id={`${id}-title`} className="display-serif mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
          {title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-white/55 sm:text-lg">{intro}</p>

        {items.some((item) => item.id === "hudsoncountytruth") && (
          <div className="mt-9 rounded-2xl border border-[#c9a84c]/35 bg-[#c9a84c]/5 p-6 sm:p-9">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-[#e0c16b]">Fast turnaround on websites and apps</p>
            <figure>
              <blockquote className="display-serif max-w-4xl text-2xl leading-snug text-[#f0e6d3] sm:text-3xl">
                “Don built Hudson County Truth from the ground up and had it live incredibly fast. He understood what I needed, handled the technical side so I didn’t have to, and delivered a site I’m proud to send people to.”
              </blockquote>
              <figcaption className="mt-5 text-sm leading-6 text-white/75">
                <strong className="text-[#e0c16b]">Leroy Truth</strong> · Hudson County Truth and Leroy Truth Investigations
              </figcaption>
            </figure>
            <p className="mt-5 border-t border-white/10 pt-4 text-sm text-white/75">
              Also in Don’s portfolio — <a href="https://www.freepresspass.com/" className="font-bold text-[#e0c16b] underline underline-offset-4">FreePressPass.com</a>, a press pass generator for independent journalists.
            </p>
          </div>
        )}

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className={`overflow-hidden rounded-[1.35rem] border bg-[linear-gradient(160deg,#14110e,#0d0b09)] ${
                item.flagship ? "border-[#c9a84c]/45 lg:col-span-2" : "border-white/10"
              }`}
            >
              <div className={`grid ${item.flagship ? "lg:grid-cols-[1.15fr_.85fr]" : ""}`}>
                <div className="relative aspect-[16/10] bg-black">
                  <Image
                    src={item.screenshot}
                    alt={item.screenshotAlt}
                    fill
                    sizes={item.flagship ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 1024px) 100vw, 50vw"}
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    {item.flagship ? (
                      <span className="rounded-full border border-[#c9a84c]/40 bg-[#c9a84c]/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#e0c16b]">
                        Flagship platform
                      </span>
                    ) : null}
                    <span className="text-[10px] font-black uppercase tracking-[0.16em] text-white/35">
                      {item.kind === "app" ? "App" : "Website"}
                    </span>
                  </div>
                  <h3 className="display-serif mt-3 text-3xl font-semibold text-[#f0e6d3]">{item.name}</h3>
                  <p className="mt-2 text-sm font-semibold leading-6 text-[#d8b85e]">{item.oneLiner}</p>
                  <p className="mt-3 text-sm leading-7 text-white/55">{item.does}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-white/35">
                    {item.tech.join(" · ")}
                  </p>
                  {item.note ? <p className="mt-3 text-xs leading-6 text-white/40">{item.note}</p> : null}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center rounded-lg border border-[#c9a84c]/40 bg-[#c9a84c]/10 px-4 py-2 text-sm font-black text-[#e0c16b]"
                      >
                        Live: {item.liveLabel ?? "Open"} →
                      </a>
                    ) : (
                      <span className="inline-flex min-h-11 items-center rounded-lg border border-white/10 px-4 py-2 text-sm font-bold text-white/40">
                        Live link unavailable
                      </span>
                    )}
                    <ProjectPricing item={item} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
