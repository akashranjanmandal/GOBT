import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { db } from "@/lib/referral/db";

/* Public forms (contact, internship application, academy registration):
   one submission per browser session per 24 hours, and at most a few per
   network address (many mobile users in India share one address). */
const SESSION_COOKIE = "gobt_sid";
const DAY = 86_400_000;
const PER_SESSION = 1;
const PER_ADDRESS = 5;

export const LIMIT_MESSAGE =
  "You've already sent us a request today, and our team will get back to you. For anything urgent, please call or WhatsApp us at +91 89722 97093.";

async function ipHash() {
  const h = await headers();
  const ip = (h.get("x-nf-client-connection-ip") || h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip") || "").trim();
  if (!ip) return null;
  return createHash("sha256").update(`${process.env.REFERRAL_SECRET ?? "gobt"}:${ip}`).digest("hex").slice(0, 32);
}

/* call before saving: false means this session (or address) already used today's submission */
export async function canSubmit() {
  const jar = await cookies();
  let session = jar.get(SESSION_COOKIE)?.value;
  if (!session || !/^[A-Za-z0-9_-]{16,64}$/.test(session)) {
    session = randomBytes(18).toString("base64url");
    jar.set(SESSION_COOKIE, session, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 365 * 86_400 });
  }
  const ip = await ipHash();
  const c = await db();
  const since = Date.now() - DAY;
  /* keep the table small and the hashes short-lived */
  await c.execute({ sql: "DELETE FROM form_writes WHERE created_at < ?", args: [Date.now() - 2 * DAY] });
  const bySession = Number((await c.execute({ sql: "SELECT COUNT(*) n FROM form_writes WHERE session = ? AND created_at > ?", args: [session, since] })).rows[0].n);
  const byIp = ip ? Number((await c.execute({ sql: "SELECT COUNT(*) n FROM form_writes WHERE ip_hash = ? AND created_at > ?", args: [ip, since] })).rows[0].n) : 0;
  return { ok: bySession < PER_SESSION && byIp < PER_ADDRESS, session, ip };
}

/* call after the submission was saved */
export async function recordSubmit(form: string, who: { session: string; ip: string | null }) {
  const c = await db();
  await c.execute({ sql: "INSERT INTO form_writes (form, session, ip_hash, created_at) VALUES (?, ?, ?, ?)", args: [form, who.session, who.ip, Date.now()] });
}
