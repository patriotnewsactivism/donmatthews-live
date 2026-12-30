import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="scroll-mt-24 border-b border-white/10 bg-[#0b0a09]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#c9a84c] sm:text-xs">TESTIMONIALS</p>
        <h2 id="testimonials-title" className="display-serif mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
          What clients say.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <figure key={`${item.name}-${item.quote.slice(0, 24)}`} className="rounded-[1.25rem] border border-white/10 bg-white/[0.025] p-6">
              <blockquote className="text-base leading-8 text-white/75">“{item.quote}”</blockquote>
              <figcaption className="mt-5 text-sm font-bold text-[#d8b85e]">
                {item.name}
                {item.role ? <span className="mt-1 block font-medium text-white/45">{item.role}</span> : null}
                {item.source ? <span className="mt-1 block font-medium text-white/35">{item.source}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
