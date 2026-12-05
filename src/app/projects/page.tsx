import type { Metadata } from "next";
import { FlagshipPage, PageHero } from "@/components/FlagshipShell";
import { apex, portfolio } from "@/lib/portfolio-projects";

export const metadata: Metadata = {
  title: "Projects | Don Matthews",
  description: "Explore APEX, CodeForge, and Don Matthews’s software, legal technology, media, and journalism projects.",
  alternates: { canonical: "/projects" },
};

const apexWalkthrough = [
  ["01", "Start with a lead", "Open a CRM record to see the contact, pipeline stage, and next action."],
  ["02", "Review the work", "Rehearse a pitch or dry-run outreach without sending it. Review what the agents prepared."],
  ["03", "See the result", "Use reporting to track activity and outcomes instead of counting work that hasn’t happened."],
] as const;

export default function ProjectsPage() {
  return (
    <FlagshipPage>
      <PageHero
        eyebrow="DON MATTHEWS · PROJECTS"
        title="The work, all in one place."
        intro="Start with APEX, my AI operations platform. Then explore the software, legal tools, and independent media I’m building."
      />

      <section id={apex.id} aria-labelledby="apex-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pt-12 sm:pt-16">
        <div className="grid gap-8 rounded-[1.5rem] border border-[#c9a84c]/35 bg-[linear-gradient(145deg,#201a10,#10100e)] p-6 sm:p-9 lg:grid-cols-[.85fr_1.15fr] lg:p-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-black uppercase tracking-[0.17em] text-[#d9bc68]">Flagship product</p>
              <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white/75">{apex.status}</span>
            </div>
            <h2 id="apex-title" className="display-serif mt-4 text-5xl font-semibold text-[#f5eedb] sm:text-6xl">{apex.name}</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-white/70">{apex.description}</p>
            <a href={apex.href} className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#d7b760] px-5 py-2 text-sm font-black text-[#12100b] transition hover:bg-[#ebcf82] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ebcf82]">
              {apex.action} <span aria-hidden="true">→</span>
            </a>
            <p className="mt-2 text-xs text-white/60">Workspace requires sign-in.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/25 p-5 sm:p-6">
            <h3 className="text-sm font-black uppercase tracking-[0.13em] text-[#d9bc68]">One workflow, from lead to result</h3>
            <ol className="mt-3 divide-y divide-white/10">
              {apexWalkthrough.map(([step, title, description]) => (
                <li key={step} className="grid grid-cols-[2rem_1fr] gap-3 py-3.5">
                  <span aria-hidden="true" className="pt-0.5 text-xs font-bold text-[#d9bc68]">{step}</span>
                  <div><p className="font-bold text-[#f5eedb]">{title}</p><p className="mt-1 text-sm leading-6 text-white/65">{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="portfolio-title" className="mx-auto max-w-7xl px-5 py-14 sm:py-20">
        <h2 id="portfolio-title" className="display-serif text-4xl font-semibold text-[#f5eedb]">Explore the portfolio</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.slice(1).map(({ id, name, category, status, description, href, action }) => (
            <article key={id} id={id} className="flex scroll-mt-24 flex-col rounded-xl border border-white/10 bg-white/[0.025] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#d9bc68]">{category}</p>
                <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white/75">{status}</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold">{name}</h3>
              <p className="mt-3 flex-1 leading-7 text-white/65">{description}</p>
              {href ? <a href={href} className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 font-bold text-[#d9bc68] underline-offset-4 hover:underline focus-visible:underline">{action} <span aria-hidden="true">→</span></a> : null}
            </article>
          ))}
        </div>
      </section>
    </FlagshipPage>
  );
}
