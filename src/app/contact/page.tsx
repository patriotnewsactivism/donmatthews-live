import type { Metadata } from "next";
import { Suspense } from "react";
import FlagshipLeadForm from "@/components/FlagshipLeadForm";
import QuoteForm from "@/components/QuoteForm";
import { FlagshipPage, PageHero } from "@/components/FlagshipShell";
import { CONTACT_EMAIL } from "@/lib/freelance";
import { DON_VOICE_DISPLAY, DON_VOICE_TEL } from "@/lib/voice";

export const metadata: Metadata = {
  title: "Contact | Don Matthews — Get a quote",
  description: "Hire Don Matthews for a website or app, or contact him for media, collaboration, and updates.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <FlagshipPage>
      <PageHero
        eyebrow="CONTACT"
        title="Hire Don, or get in touch."
        intro="Use the quote form for website and app work. Press stays on the media address. Broader updates still go through the retained list."
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-8">
          <p className="text-xs font-black tracking-[0.18em] text-[#c9a84c]">CALL</p>
          <h2 className="mt-3 text-3xl font-black">Book a call</h2>
          <p className="mt-4 leading-8 text-white/55">Call the We the People News main line and ask for Don Matthews. Barbara can connect you.</p>
          <a href={DON_VOICE_TEL} className="mt-7 inline-block font-bold text-[#c9a84c]">{DON_VOICE_DISPLAY} →</a>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-8">
          <p className="text-xs font-black tracking-[0.18em] text-[#c9a84c]">EMAIL</p>
          <h2 className="mt-3 text-3xl font-black">Project inquiries</h2>
          <p className="mt-4 leading-8 text-white/55">For freelance website and app work, email Don directly or use the quote form below.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-7 inline-block font-bold text-[#c9a84c]">{CONTACT_EMAIL} →</a>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-8 md:col-span-2 xl:col-span-1">
          <p className="text-xs font-black tracking-[0.18em] text-[#c9a84c]">MEDIA & BOOKINGS</p>
          <h2 className="mt-3 text-3xl font-black">Press inquiries</h2>
          <p className="mt-4 leading-8 text-white/55">For interviews, commentary, podcast appearances, licensing, and media requests.</p>
          <a href="mailto:press@wtpnews.org" className="mt-7 inline-block font-bold text-[#c9a84c]">press@wtpnews.org →</a>
        </div>
      </section>
      <Suspense fallback={<div id="quote" className="px-5 py-16 text-center text-white/50">Loading quote form…</div>}>
        <QuoteForm />
      </Suspense>
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-8">
          <p className="text-xs font-black tracking-[0.18em] text-[#c9a84c]">UPDATES</p>
          <h2 className="mt-3 text-3xl font-black">Stay connected</h2>
          <p className="mt-4 leading-8 text-white/55">Get major project, book, music, journalism, and public-record updates.</p>
          <FlagshipLeadForm />
        </div>
      </section>
    </FlagshipPage>
  );
}
