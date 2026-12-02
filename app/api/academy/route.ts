import { NextResponse } from "next/server";
import { normaliseMobile, validateAcademy, type AcademyForm } from "@/lib/academy";
import { db } from "@/lib/referral/db";
import { LIMIT_MESSAGE, canSubmit, recordSubmit } from "@/lib/forms/limit";

/* Academy registrations → Admin → Academy (no email). One per session per day. */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    /* bots fill every field, including the hidden one */
    if (body.website) return NextResponse.json({ success: true });

    const form: AcademyForm = {
      name: String(body.name ?? "").slice(0, 100),
      studentClass: String(body.studentClass ?? ""),
      school: String(body.school ?? "").slice(0, 150),
      mobile: String(body.mobile ?? ""),
      whatsapp: String(body.whatsapp ?? ""),
      address: String(body.address ?? "").slice(0, 400),
      course: String(body.course ?? ""),
      location: String(body.location ?? ""),
    };
    /* a parent or guardian must agree (the form requires the tick) */
    if (body.consent !== true) return NextResponse.json({ error: "Consent required" }, { status: 400 });
    if (Object.keys(validateAcademy(form)).length) {
      return NextResponse.json({ error: "Invalid form" }, { status: 400 });
    }

    const limit = await canSubmit();
    if (!limit.ok) return NextResponse.json({ error: LIMIT_MESSAGE }, { status: 429 });

    const mobile = normaliseMobile(form.mobile)!;
    const whatsapp = normaliseMobile(form.whatsapp)!;
    /* saved to Admin → Academy (no email) */
    const c = await db();
    await c.execute({
      sql: `INSERT INTO academy_regs (name, class, school, mobile, whatsapp, address, course, location, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [form.name.trim(), form.studentClass, form.school.trim(), mobile, whatsapp, form.address.trim(), form.course, form.location, Date.now()],
    });
    await recordSubmit("academy", limit);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Academy registration failed:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
