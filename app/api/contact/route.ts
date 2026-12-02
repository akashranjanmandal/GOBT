import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { REF_CHANNEL_COOKIE, REF_COOKIE } from "@/lib/referral/config";
import { attributeLinkLead } from "@/lib/referral/data";
import { db } from "@/lib/referral/db";
import { LIMIT_MESSAGE, canSubmit, recordSubmit } from "@/lib/forms/limit";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/* Website enquiries → Admin → Enquiries (no email). One per session per day. */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    /* bots fill every field, including the hidden one */
    if (str(body.website, 200)) return NextResponse.json({ success: true });

    const name = str(body.name, 100);
    const email = str(body.email, 150);
    const phone = str(body.phone, 30);
    const company = str(body.company, 150);
    const message = str(body.message, 5000);
    const page = str(body.page, 200) || null;
    if (!name || !EMAIL.test(email) || message.length < 10) return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

    const limit = await canSubmit();
    if (!limit.ok) return NextResponse.json({ error: LIMIT_MESSAGE }, { status: 429 });

    /* arrived via someone's referral link? credit the lead to them */
    const jar = await cookies();
    const refCode = jar.get(REF_COOKIE)?.value;
    const referrer = refCode ? await attributeLinkLead(refCode, { name, email, company, message }, jar.get(REF_CHANNEL_COOKIE)?.value ?? null) : null;

    const c = await db();
    await c.execute({
      sql: "INSERT INTO enquiries (name, email, phone, company, message, page, referrer_code, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?)",
      args: [name, email, phone || null, company || null, message, page, referrer?.code ?? null, Date.now()],
    });
    await recordSubmit("contact", limit);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Enquiry failed:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
