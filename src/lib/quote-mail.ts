import "server-only";
import { createHash } from "node:crypto";
import { company } from "./company";
import type { readQuote } from "./quote";

type Quote = ReturnType<typeof readQuote>;
type Delivery = "sent" | "failed";

export function getQuoteMailConfig() {
  const apiKey = process.env.SMTP_API?.trim();
  const channel = process.env.SMTP_CHANNEL?.trim();
  return apiKey && channel ? { apiKey, channel } : null;
}

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

async function deliverQuote(quote: Quote, config: { apiKey: string; channel: string }): Promise<Delivery> {
  const rows = quote.lines.map(([label, value]) =>
    `<tr><th align="left" valign="top">${escapeHtml(label)}</th><td style="white-space:pre-wrap">${escapeHtml(value)}</td></tr>`
  ).join("");
  try {
    const response = await fetch("https://api.smtp.com/v4/messages", {
      method: "POST",
      redirect: "error",
      headers: {
        "X-SMTPCOM-API": config.apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        channel: config.channel,
        originator: {
          from: { name: company.name, address: company.email },
          reply_to: { address: quote.replyEmail ?? company.email },
        },
        recipients: { to: [{ address: company.email }] },
        subject: quote.subject,
        body: { parts: [
          { type: "text/plain", charset: "UTF-8", content: quote.body },
          { type: "text/html", charset: "UTF-8", content: `<h1>${escapeHtml(quote.subject)}</h1><table cellpadding="6">${rows}</table>` },
        ] },
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      console.error("SMTP.com rejected the quote request", response.status);
      return "failed";
    }
    const result = await response.json();
    const data = result?.data;
    if (result?.status === "success" && (
      (typeof data?.msg_id === "string" && data.msg_id.trim()) ||
      (typeof data?.message === "string" && /^accepted,\s*msg_id:\s*[a-z\d][a-z\d._-]*\s*$/i.test(data.message))
    )) return "sent";
    console.error("SMTP.com did not confirm acceptance of the quote request");
  } catch {
    console.error("Could not confirm quote request with SMTP.com");
  }
  return "failed";
}

type Attempt = { time: number; contact: string; key: string; delivery?: Promise<Delivery> };
const attempts: Attempt[] = [];

export async function sendQuoteMail(quote: Quote, requestId: string) {
  const config = getQuoteMailConfig();
  if (!config) return "failed";
  const now = Date.now();
  while (attempts.length && attempts[0].time <= now - 15 * 60_000) attempts.shift();
  const contact = createHash("sha256").update(quote.reply.toLowerCase()).digest("hex");
  const key = createHash("sha256").update(requestId).update(quote.body).digest("hex");
  const previous = attempts.findLast(attempt => attempt.key === key);
  if (previous?.delivery) return previous.delivery;
  if (attempts.filter(attempt => attempt.time > now - 60_000).length >= 30 ||
      attempts.filter(attempt => attempt.contact === contact).length >= 3) return "limited";

  // Share in-flight and accepted submissions across retries on this server instance.
  const delivery = deliverQuote(quote, config);
  const attempt: Attempt = { time: now, contact, key, delivery };
  attempts.push(attempt);
  const result = await delivery;
  if (result === "failed") attempt.delivery = undefined;
  return result;
}
