import nodemailer from "nodemailer";

/**
 * POST /api/book: a repair booking from the Bijay Electronics page, sent as an email through Gmail.
 *
 * Needs three settings in .env.local (never committed):
 *   GMAIL_USER          the Gmail address that sends the email
 *   GMAIL_APP_PASSWORD  a 16-character Google "app password" for that account (not the normal password)
 *   BOOKING_TO          where bookings arrive; leave empty to send to GMAIL_USER itself
 */
export const runtime = "nodejs";

const AREAS = ["Kathmandu", "Lalitpur", "Bhaktapur"] as const;
const VISITS = ["home", "shop"] as const;
const WHEN = ["today", "tomorrow", "week", "any"] as const;
const WHEN_LABEL: Record<(typeof WHEN)[number], string> = { today: "Today", tomorrow: "Tomorrow", week: "This week", any: "Any time" };

// a light guard against floods: at most 5 bookings per visitor, and 3 per phone number, in 10 minutes. It counts per
// server instance; a rate limit on /api/book in the Vercel Firewall is what counts across all of them.
const WINDOW = 10 * 60_000;
const hits = new Map<string, number[]>();
function limited(key: string, max: number) {
  const now = Date.now();
  if (hits.size > 1000) for (const [k, times] of hits) if (times.every((t) => now - t >= WINDOW)) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}

/** Browsers say which site a form was sent from; a booking may only come from this one. */
function foreign(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== request.headers.get("host");
  } catch {
    return true;
  }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function POST(request: Request) {
  if (foreign(request)) return Response.json({ ok: false, error: "forbidden" }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // bots fill every field; people never see this one
  if (clip(body.website, 200)) return Response.json({ ok: true });

  const name = clip(body.name, 80);
  const phone = clip(body.phone, 20).replace(/[^\d]/g, "").replace(/^977/, "");
  const device = clip(body.device, 80);
  const problem = clip(body.problem, 1500);
  const area = clip(body.area, 20) as (typeof AREAS)[number];
  const visit = clip(body.visit, 10) as (typeof VISITS)[number];
  const when = clip(body.when, 10) as (typeof WHEN)[number];
  const address = clip(body.address, 200);
  const lang = body.lang === "ne" ? "Nepali" : "English";

  const bad: string[] = [];
  if (name.length < 2) bad.push("name");
  if (!/^9\d{9}$/.test(phone)) bad.push("phone");
  if (!device) bad.push("device");
  if (problem.length < 3) bad.push("problem");
  if (!AREAS.includes(area)) bad.push("area");
  if (!VISITS.includes(visit)) bad.push("visit");
  if (!WHEN.includes(when)) bad.push("when");
  if (bad.length) return Response.json({ ok: false, error: "invalid", fields: bad }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(`ip:${ip}`, 5) || limited(`phone:${phone}`, 3)) return Response.json({ ok: false, error: "too_many" }, { status: 429 });

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const to = process.env.BOOKING_TO || user;
  if (!user || !pass || !to) {
    console.error("[book] Gmail is not set up: add GMAIL_USER and GMAIL_APP_PASSWORD to .env.local");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const received = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", dateStyle: "medium", timeStyle: "short" }).format(new Date());
  const visitLabel = visit === "home" ? "Home visit" : "Bring to shop (Madhyapur Thimi)";
  const rows: [string, string][] = [
    ["Name", esc(name)],
    ["Phone", `<a href="tel:${phone}">${phone}</a> &nbsp;·&nbsp; <a href="https://wa.me/977${phone}">WhatsApp</a>`],
    ["Device", esc(device)],
    ["Problem", esc(problem).replace(/\n/g, "<br>")],
    ["Area", area],
    ["Address / landmark", address ? esc(address) : "<i>not given</i>"],
    ["Service", visitLabel],
    ["When", WHEN_LABEL[when]],
    ["Page language", lang],
    ["Received", `${received} (Nepal time)`],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#14161c;max-width:560px">
<h2 style="margin:0 0 4px;font-size:20px">New repair booking</h2>
<p style="margin:0 0 16px;color:#555">Call ${esc(name)} back to confirm the price.</p>
<table cellpadding="8" style="border-collapse:collapse;width:100%">${rows
    .map(([k, v]) => `<tr><td style="border-bottom:1px solid #e4e7ee;color:#666;width:150px;vertical-align:top">${k}</td><td style="border-bottom:1px solid #e4e7ee">${v}</td></tr>`)
    .join("")}</table>
<p style="margin:20px 0 0"><a href="tel:${phone}" style="display:inline-block;background:#ffd21f;color:#14161c;padding:12px 20px;border-radius:8px;font-weight:bold;text-decoration:none">Call ${phone}</a></p>
</div>`;
  const text = [
    `New repair booking. Call ${name} back to confirm the price.`,
    "",
    `Name: ${name}`,
    `Phone: ${phone} (WhatsApp: https://wa.me/977${phone})`,
    `Device: ${device}`,
    `Problem: ${problem}`,
    `Area: ${area}`,
    `Address / landmark: ${address || "not given"}`,
    `Service: ${visitLabel}`,
    `When: ${WHEN_LABEL[when]}`,
    `Page language: ${lang}`,
    `Received: ${received} (Nepal time)`,
  ].join("\n");

  try {
    const mail = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await mail.sendMail({
      from: `"Bijay Electronics website" <${user}>`,
      to,
      subject: `New booking: ${device} – ${name} (${area})`,
      text,
      html,
    });
  } catch (e) {
    console.error("[book] sending failed:", e instanceof Error ? e.message : e);
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
