import { processSteps } from "@/lib/freelance";

export default function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-24 border-b border-white/10 bg-[#0b0a09]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#c9a84c] sm:text-xs">PROCESS</p>
        <h2 id="process-title" className="display-serif mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
          Call. Quote. Build. Launch.
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {processSteps.map((item) => (
            <li key={item.step} className="rounded-[1.2rem] border border-white/10 bg-white/[0.025] p-5">
              <p className="text-xs font-black tracking-[0.18em] text-[#c9a84c]">{item.step}</p>
              <h3 className="mt-3 text-xl font-bold text-[#f0e6d3]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/50">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
