// Portfolio pipeline: donmatthews.live is a lead source for BuildMyBot.app.
// Every capture is forwarded into the BuildMyBot CRM, where the autonomous
// lead-followup agent nurtures it. Discord is the redundant human-visible
// channel so a capture is never silent even if the CRM forward fails.
//
// Current runtime: Vercel. Railway is retired.
// Env:
//   BUILDMYBOT_INTAKE_URL      default https://www.buildmybot.app/api/leads/capture
//   PORTFOLIO_INTAKE_SECRET    must match the same var on the BuildMyBot Vercel project
//   DISCORD_WEBHOOK_URL        optional backup notification channel

const INTAKE_URL =
  process.env.BUILDMYBOT_INTAKE_URL ||
  "https://www.buildmybot.app/api/leads/capture";

export interface LeadForwardResult {
  forwarded: boolean;
  leadId?: string;
  error?: string;
}

/** Push a captured email into the BuildMyBot CRM as a portfolio lead. */
export async function forwardLeadToBuildMyBot(
  email: string,
  source: string,
  name?: string,
  details?: Record<string, string>,
): Promise<LeadForwardResult> {
  const secret = process.env.PORTFOLIO_INTAKE_SECRET;
  if (!secret) {
    return { forwarded: false, error: "PORTFOLIO_INTAKE_SECRET not configured" };
  }
  try {
    const res = await fetch(INTAKE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-portfolio-secret": secret,
      },
      body: JSON.stringify({
        portfolio: true,
        email,
        name: name || "",
        source,
        ...(details ?? {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      const body = await res.text();
      return { forwarded: false, error: `CRM returned ${res.status}: ${body.slice(0, 200)}` };
    }
    const data = (await res.json()) as { leadId?: string };
    return { forwarded: true, leadId: data.leadId };
  } catch (err) {
    return {
      forwarded: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

/** Best-effort Discord ping. Returns whether Discord accepted the message. */
export async function notifyDiscord(text: string): Promise<boolean> {
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) return false;
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "donmatthews.live",
        content: text.slice(0, 1900),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      console.error("[discord] webhook post failed:", res.status);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[discord] webhook post failed:", err);
    return false;
  }
}

/** Send a long Discord notice in 1,900-character parts. All parts must succeed. */
export async function notifyDiscordComplete(text: string): Promise<boolean> {
  const chunks: string[] = [];
  for (let index = 0; index < text.length; index += 1900) {
    chunks.push(text.slice(index, index + 1900));
  }
  if (chunks.length === 0) return false;
  for (const chunk of chunks) {
    const delivered = await notifyDiscord(chunk);
    if (!delivered) return false;
  }
  return true;
}
