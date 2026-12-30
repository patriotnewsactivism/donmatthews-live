import type { Metadata } from "next";
import { FlagshipPage, PageHero } from "@/components/FlagshipShell";
import ShowcaseGrid from "@/components/ShowcaseGrid";
import { apps, moreWork, websites } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Projects | Don Matthews — Web & App Developer",
  description: "Apps, platforms, and websites built by Don Matthews, including Give-A-Gallon, BuildMyBot, APEX, CaseBuddy, and client sites.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <FlagshipPage>
      <PageHero
        eyebrow="DON MATTHEWS · PROJECTS"
        title="The work, all in one place."
        intro="Apps and platforms first, then websites. Every live link was checked. Cards without a working URL stay visible without a broken link."
      />
      <ShowcaseGrid
        id="work"
        eyebrow="APPS"
        title="Apps and platforms."
        intro="Give-A-Gallon is the flagship full-platform example. The rest show chatbots, legal tech, AI operations, and media tools."
        items={apps}
      />
      <ShowcaseGrid
        id="websites"
        eyebrow="WEBSITES"
        title="Websites."
        intro="News sites, tools, and business sites Don has built."
        items={websites}
      />
      <section className="mx-auto max-w-7xl px-5 py-14">
        <h2 className="display-serif text-4xl font-semibold text-[#f5eedb]">Also live</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {moreWork.map((item) => (
            <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/10 bg-white/[0.025] p-6">
              <h3 className="text-2xl font-bold">{item.name}</h3>
              <p className="mt-3 leading-7 text-white/65">{item.description}</p>
              <span className="mt-5 inline-block font-bold text-[#d9bc68]">Open →</span>
            </a>
          ))}
          <article id="aria" className="scroll-mt-24 rounded-xl border border-white/10 bg-white/[0.025] p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#d9bc68]">AI coworker</p>
            <h3 className="mt-4 text-2xl font-bold">ARIA</h3>
            <p className="mt-3 leading-7 text-white/65">An AI coworker concept with memory, a working shell, and an operator dashboard.</p>
            <p className="mt-5 text-sm font-bold text-white/40">In development</p>
          </article>
        </div>
      </section>
    </FlagshipPage>
  );
}
