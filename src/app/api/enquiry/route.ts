import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  FIELD_LABELS,
  enquirySchema,
  normalisePhone,
  type Enquiry,
} from "@/lib/schema";

/* ------------------------------------------------------------------
   Simple in-memory rate limit: 5 submissions per IP per minute.
   On serverless hosts each instance keeps its own memory, so this is a
   speed bump against bursts, not a hard guarantee.
   ------------------------------------------------------------------ */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Lead = Omit<Enquiry, "website" | "consent"> & { consent: true };

function rows(lead: Lead): [string, string][] {
  return (Object.keys(FIELD_LABELS) as (keyof typeof FIELD_LABELS)[]).map((k) => [
    FIELD_LABELS[k],
    String((lead as Record<string, unknown>)[k] ?? "") || "—",
  ]);
}

const AUTO_REPLY =
  "Thanks for writing to Vervana. We have your enquiry and will reply within one working day. — Vervana Services Private Limited";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // 1. Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
  if (body && typeof body === "object" && "website" in body) {
    const w = (body as { website?: unknown }).website;
    if (typeof w === "string" && w.trim() !== "") {
      return NextResponse.json({ ok: true });
    }
  }

  // 2. Rate limit.
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries in a short time. Please wait a minute and try again." },
      { status: 429 },
    );
  }

  // 3. Validate again on the server.
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Some fields need attention. Please check the form and try again." },
      { status: 400 },
    );
  }
  const { website: _hp, ...rest } = parsed.data;
  void _hp;
  const lead: Lead = {
    ...rest,
    phone: normalisePhone(rest.phone),
    cities: rest.cities || "",
    volume: rest.volume || "",
  };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const sheetUrl = process.env.LEADS_SHEET_WEBHOOK_URL;

  // Dev fallback: no email config → log the payload and succeed so the form is testable.
  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] Email not configured; dev payload:", lead);
    } else {
      console.error("[enquiry] Email env vars missing in production; enquiry not emailed.");
    }
  } else {
    const resend = new Resend(apiKey);
    const r = rows(lead);
    const text = r.map(([k, v]) => `${k}: ${v}`).join("\n");
    const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${r
      .map(
        ([k, v]) =>
          `<tr><th align="left" style="border:1px solid #E3DACA;background:#F1E9DA">${escapeHtml(k)}</th><td style="border:1px solid #E3DACA">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("")}</table>`;

    try {
      const { error } = await resend.emails.send({
        from,
        to,
        replyTo: lead.email,
        subject: `New supply enquiry — ${lead.company}`,
        text,
        html,
      });
      if (error) throw new Error(error.name || "resend_error");
    } catch (e) {
      console.error("[enquiry] Failed to send notification email:", e instanceof Error ? e.message : "unknown");
      return NextResponse.json(
        { ok: false, error: "We couldn't send your enquiry just now. Please try again, or message us on WhatsApp." },
        { status: 502 },
      );
    }

    // Auto-reply to the submitter. A failure here must not fail the request.
    try {
      await resend.emails.send({
        from,
        to: lead.email,
        replyTo: to,
        subject: "We have your enquiry — Vervana",
        text: AUTO_REPLY,
      });
    } catch (e) {
      console.error("[enquiry] Auto-reply failed:", e instanceof Error ? e.message : "unknown");
    }
  }

  // Optional Google Sheet webhook (Apps Script). Failure must not fail the request.
  if (sheetUrl) {
    try {
      const res = await fetch(sheetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timestamp: new Date().toISOString(), ...lead }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) console.error(`[enquiry] Sheet webhook returned ${res.status}`);
    } catch (e) {
      console.error("[enquiry] Sheet webhook failed:", e instanceof Error ? e.message : "unknown");
    }
  }

  return NextResponse.json({ ok: true });
}
