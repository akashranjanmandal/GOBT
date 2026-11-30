import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { MAIL_FROM, escapeHtml, mailer } from "@/lib/mailer";
import { REF_CHANNEL_COOKIE, REF_COOKIE } from "@/lib/referral/config";
import { attributeLinkLead } from "@/lib/referral/data";
import { db } from "@/lib/referral/db";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/* Website enquiries: saved first (Admin → Enquiries), then emailed to the team */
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

    /* arrived via someone's referral link? credit the lead to them */
    const jar = await cookies();
    const refCode = jar.get(REF_COOKIE)?.value;
    const referrer = refCode ? await attributeLinkLead(refCode, { name, email, company, message }, jar.get(REF_CHANNEL_COOKIE)?.value ?? null) : null;

    let stored = false;
    try {
      const c = await db();
      await c.execute({
        sql: "INSERT INTO enquiries (name, email, phone, company, message, page, referrer_code, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?)",
        args: [name, email, phone || null, company || null, message, page, referrer?.code ?? null, Date.now()],
      });
      stored = true;
    } catch (error) {
      console.error("Enquiry not stored:", error);
    }

    const rows: [string, string][] = [
      ["Name", name],
      ["Email", email],
      ["Phone / WhatsApp", phone],
      ["Company", company],
      ["Sent from", page ?? ""],
      ["Referred by", referrer ? `${referrer.name} (${referrer.code})` : ""],
    ].filter(([, v]) => v) as [string, string][];

    let emailed = false;
    try {
      await mailer.sendMail({
        from: MAIL_FROM,
        to: "info@gobt.in",
        replyTo: email,
        subject: `New enquiry: ${name}${company ? ` (${company})` : ""}${phone ? ` · ${phone}` : ""}`,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden;">
            <div style="background: #ff6a2b; padding: 20px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0; font-size: 24px;">New Project Enquiry</h1>
            </div>
            <div style="padding: 24px 30px; background: #ffffff; color: #333333;">
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                ${rows.map(([k, v]) => `<tr><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea; font-weight: bold; width: 140px;">${escapeHtml(k)}</td><td style="padding: 8px 0; border-bottom: 1px solid #eaeaea;">${escapeHtml(v)}</td></tr>`).join("")}
              </table>
              <h2 style="color: #1a1a1a; font-size: 16px;">Message</h2>
              <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #4d6bff; border-radius: 4px; white-space: pre-wrap;">${escapeHtml(message)}</div>
              ${phone ? `<p style="margin-top: 18px;"><a href="tel:${escapeHtml(phone.replace(/[^\d+]/g, ""))}" style="background:#ff6a2b;color:#fff;padding:10px 16px;border-radius:6px;text-decoration:none;font-weight:bold;">Call ${escapeHtml(phone)}</a></p>` : ""}
            </div>
            <div style="background: #f4f4f4; padding: 15px; text-align: center; color: #777777; font-size: 12px;">Also saved in the admin panel → Enquiries.</div>
          </div>`,
      });
      emailed = true;
    } catch (error) {
      console.error("Enquiry email failed:", error);
    }

    if (!stored && !emailed) return NextResponse.json({ error: "Failed to send" }, { status: 500 });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Enquiry failed:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
