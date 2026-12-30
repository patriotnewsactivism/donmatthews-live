import { NextResponse } from "next/server";
import { budgetOptions, projectTypeOptions } from "@/lib/freelance";
import { forwardLeadToBuildMyBot, notifyDiscordComplete } from "@/lib/portfolio";

const SUPABASE_URL =
  process.env.SUPABASE_URL || "https://evkjlnbpntimbxklnhoz.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Y1T9LKB0riaKXzzDa27zeA_g7zgx9kp";

function isValidEmail(value: string) {
  return value.length >= 3 && value.length <= 320 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const projectType = typeof body.projectType === "string" ? body.projectType.trim() : "";
    const budget = typeof body.budget === "string" ? body.budget.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

    if (!name) {
      return NextResponse.json({ error: "Enter your name" }, { status: 400 });
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Enter a valid email address" }, { status: 400 });
    }
    if (!projectTypeOptions.some((option) => option.id === projectType)) {
      return NextResponse.json({ error: "Choose a project type" }, { status: 400 });
    }
    if (!budgetOptions.includes(budget as (typeof budgetOptions)[number])) {
      return NextResponse.json({ error: "Choose a budget range" }, { status: 400 });
    }
    if (message.length < 8) {
      return NextResponse.json({ error: "Tell Don a bit more about the project" }, { status: 400 });
    }

    const source = `donmatthews.live/quote/${projectType}|${budget}|${message}`.slice(0, 500);
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseKey = serviceKey || SUPABASE_PUBLISHABLE_KEY;
    let durable = false;
    try {
      const eventResponse = await fetch(`${SUPABASE_URL}/rest/v1/portfolio_events`, {
        method: "POST",
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          email,
          event_type: "freelance_quote",
          source,
          metadata: { name, projectType, budget, message },
        }),
        signal: AbortSignal.timeout(8000),
      });
      durable = eventResponse.ok;
      if (!durable) {
        const detail = await eventResponse.text();
        console.error("[quote] durable event insert failed:", eventResponse.status, detail.slice(0, 300));
      }
    } catch (error) {
      console.error("[quote] durable event insert error:", error);
    }

    const crm = await forwardLeadToBuildMyBot(email, source, name, {
      budget,
      message,
      projectType,
    });
    if (!crm.forwarded) {
      console.error("[quote] CRM sync failed:", crm.error);
    }

    const discordText = [
      "💼 **Freelance quote request**",
      `Name: ${name}`,
      `Email: ${email}`,
      `Project: ${projectType}`,
      `Budget: ${budget}`,
      `Message: ${message}`,
      durable ? "Saved to portfolio_events." : "Durable insert failed.",
      crm.forwarded ? `CRM lead ${crm.leadId ?? "created"}.` : `CRM: ${crm.error}`,
    ].join("\n");

    const discordDelivered = await notifyDiscordComplete(discordText);

    if (!durable && !crm.forwarded && !discordDelivered) {
      return NextResponse.json({ error: "Quote requests are temporarily unavailable" }, { status: 503 });
    }

    return NextResponse.json({ success: true, message: "Quote request saved" });
  } catch (error) {
    console.error("[quote] error:", error);
    return NextResponse.json({ error: "Unable to save your request" }, { status: 500 });
  }
}
