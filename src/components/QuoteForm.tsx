"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { budgetOptions, CONTACT_EMAIL, projectTypeOptions } from "@/lib/freelance";
import { DON_VOICE_DISPLAY, DON_VOICE_TEL } from "@/lib/voice";

export default function QuoteForm() {
  const searchParams = useSearchParams();
  const preset = searchParams.get("tier") || "";
  const defaultType = useMemo(
    () => (projectTypeOptions.some((option) => option.id === preset) ? preset : "simple-website"),
    [preset],
  );
  const [projectType, setProjectType] = useState(defaultType);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setProjectType(defaultType);
  }, [defaultType]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus("saving");
    setMessage("Sending your quote request…");

    const form = new FormData(formElement);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      projectType: String(form.get("projectType") || "").trim(),
      budget: String(form.get("budget") || "").trim(),
      message: String(form.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to send your request");
      formElement.reset();
      setStatus("saved");
      setMessage("Got it. Don will follow up with a quote.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your request");
    }
  }

  return (
    <section id="quote" aria-labelledby="quote-title" className="scroll-mt-24 border-b border-white/10 bg-[radial-gradient(circle_at_50%_0%,rgba(201,168,76,0.08),transparent_32rem),#090807]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:py-24 lg:grid-cols-[.85fr_1.15fr]">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#c9a84c] sm:text-xs">GET A QUOTE</p>
          <h2 id="quote-title" className="display-serif mt-4 text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
            Tell Don what you need.
          </h2>
          <p className="mt-4 text-base leading-8 text-white/55">
            Share the project type, budget, and a short brief. You can also call{" "}
            <a href={DON_VOICE_TEL} className="font-bold text-[#d8b85e]">{DON_VOICE_DISPLAY}</a>
            {" "}or email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="break-all font-bold text-[#d8b85e]">{CONTACT_EMAIL}</a>.
          </p>
        </div>
        <form onSubmit={submit} className="grid min-w-0 w-full max-w-full gap-3 rounded-[1.35rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <label className="grid min-w-0 gap-1 text-sm font-bold text-white/70">
            Name
            <input name="name" required autoComplete="name" className="w-full min-w-0 rounded-md border border-white/15 bg-black/40 px-4 py-3 font-medium text-white outline-none focus:border-[#c9a84c]" />
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-bold text-white/70">
            Email
            <input name="email" type="email" required autoComplete="email" className="w-full min-w-0 rounded-md border border-white/15 bg-black/40 px-4 py-3 font-medium text-white outline-none focus:border-[#c9a84c]" />
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-bold text-white/70">
            Project type
            <select
              name="projectType"
              value={projectType}
              onChange={(event) => setProjectType(event.target.value)}
              className="w-full min-w-0 max-w-full rounded-md border border-white/15 bg-black/40 px-4 py-3 font-medium text-white outline-none focus:border-[#c9a84c]"
            >
              {projectTypeOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-bold text-white/70">
            Budget
            <select name="budget" defaultValue="Not sure yet" className="w-full min-w-0 max-w-full rounded-md border border-white/15 bg-black/40 px-4 py-3 font-medium text-white outline-none focus:border-[#c9a84c]">
              {budgetOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="grid min-w-0 gap-1 text-sm font-bold text-white/70">
            Message
            <textarea name="message" required rows={5} className="w-full min-w-0 rounded-md border border-white/15 bg-black/40 px-4 py-3 font-medium text-white outline-none focus:border-[#c9a84c]" placeholder="What should the site or app do?" />
          </label>
          <button
            type="submit"
            disabled={status === "saving"}
            className="mt-2 rounded-md bg-[#c9a84c] px-5 py-3 font-black text-black transition hover:bg-[#d9bb64] disabled:cursor-wait disabled:opacity-60"
          >
            {status === "saving" ? "Sending…" : "Get a quote"}
          </button>
          {message ? (
            <p className={`text-sm ${status === "error" ? "text-red-300" : "text-white/60"}`} aria-live="polite">
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
