"use server";

import { readQuote } from "@/lib/quote";
import { sendQuoteMail } from "@/lib/quote-mail";

export async function sendQuote(form: FormData, requestId: string) {
  if (!(form instanceof FormData) || form.get("website") || typeof requestId !== "string" ||
      !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(requestId)) return "failed";
  const quote = readQuote(form);
  if (Object.keys(quote.errors).length) return "failed";
  return sendQuoteMail(quote, requestId);
}
