import Link from "next/link";
import { DON_VOICE_DISPLAY, DON_VOICE_TEL } from "@/lib/voice";

export default function HireHero() {
  return (
    <section id="hire" className="relative isolate overflow-hidden border-b border-[#c9a84c]/15 bg-[#090807]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_0%,rgba(201,168,76,0.16),transparent_34rem),radial-gradient(circle_at_10%_90%,rgba(201,168,76,0.06),transparent_28rem)]" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#d5b45b] sm:text-xs">
          Freelance web & app developer
        </p>
        <h1 className="display-serif mt-4 max-w-4xl text-5xl font-semibold leading-[.92] tracking-[-0.04em] text-[#f5eedb] sm:text-7xl">
          Hire Don to build your website or app.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
          Websites from $500. Custom apps, AI chatbots, voice receptionists, and full platforms.
          Clear pricing, a 50% deposit, and a live portfolio you can click through today.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            href="/#quote"
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#d8b85e] bg-[#d8b85e] px-6 py-3 text-sm font-black text-[#100d08] transition hover:-translate-y-0.5 hover:bg-[#e7cb7c]"
          >
            Get a quote
          </Link>
          <a
            href={DON_VOICE_TEL}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#c9a84c]/40 bg-[#c9a84c]/10 px-6 py-3 text-sm font-black text-[#e0c16b] transition hover:-translate-y-0.5 hover:bg-[#c9a84c]/15"
          >
            Book a call · {DON_VOICE_DISPLAY}
          </a>
          <Link
            href="/#work"
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/15 px-6 py-3 text-sm font-black text-white/75 transition hover:-translate-y-0.5 hover:text-white"
          >
            See the work
          </Link>
        </div>
        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ["From $500", "One-page sites and fast-start launch pages"],
            ["3–7 days", "Quick AI-assisted apps"],
            ["50% / 50%", "Deposit to start, balance at launch"],
          ].map(([title, text]) => (
            <div key={title} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <dt className="text-lg font-black text-[#e0c16b]">{title}</dt>
              <dd className="mt-1 text-sm leading-6 text-white/50">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
