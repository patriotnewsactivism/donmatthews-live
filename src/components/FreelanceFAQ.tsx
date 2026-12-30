import { freelanceFaqs } from "@/lib/freelance";

export default function FreelanceFAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 border-b border-white/10 bg-[#090807]">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#c9a84c] sm:text-xs">FAQ</p>
        <h2 id="faq-title" className="display-serif mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
          Straight answers.
        </h2>
        <div className="mt-8 divide-y divide-white/10 rounded-[1.25rem] border border-white/10 bg-white/[0.02]">
          {freelanceFaqs.map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none text-base font-bold text-[#f0e6d3] marker:content-none">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-7 text-white/55">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
