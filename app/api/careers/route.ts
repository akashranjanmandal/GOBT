import { NextResponse } from "next/server";
import { OPEN_JOBS } from "@/lib/content";
import { db } from "@/lib/referral/db";
import { LIMIT_MESSAGE, canSubmit, recordSubmit } from "@/lib/forms/limit";

/* Internship applications from gobt.in/careers → the admin panel (no email) */

const MAX_RESUME = 2 * 1024 * 1024;
const YEARS = ["Final year", "Pre-final year"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const text = (fd: FormData, k: string, max: number) => String(fd.get(k) ?? "").trim().slice(0, max);

export async function POST(req: Request) {
  try {
    const fd = await req.formData();
    /* bots fill every field, including the hidden one */
    if (text(fd, "website", 200)) return NextResponse.json({ success: true });

    const role = text(fd, "role", 60);
    const name = text(fd, "name", 100);
    const email = text(fd, "email", 150).toLowerCase();
    const phone = text(fd, "phone", 20).replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const college = text(fd, "college", 150);
    const course = text(fd, "course", 100);
    const year = text(fd, "year", 30);
    const links = text(fd, "links", 500);
    const message = text(fd, "message", 1500);
    const file = fd.get("resume");

    if (!OPEN_JOBS.some((j) => j.id === role)) return NextResponse.json({ error: "Choose the internship you're applying for." }, { status: 400 });
    if (name.length < 2) return NextResponse.json({ error: "Enter your full name." }, { status: 400 });
    if (!EMAIL.test(email)) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
    if (!/^[6-9]\d{9}$/.test(phone)) return NextResponse.json({ error: "Enter a 10-digit Indian mobile number." }, { status: 400 });
    if (college.length < 2 || course.length < 2) return NextResponse.json({ error: "Enter your college and course." }, { status: 400 });
    if (!YEARS.includes(year)) return NextResponse.json({ error: "This internship is for final and pre-final year students." }, { status: 400 });
    if (fd.get("consent") !== "1") return NextResponse.json({ error: "Please agree to the privacy policy to apply." }, { status: 400 });
    if (!(file instanceof File) || file.size === 0) return NextResponse.json({ error: "Attach your resume as a PDF." }, { status: 400 });
    if (file.size > MAX_RESUME) return NextResponse.json({ error: "Your resume must be under 2 MB." }, { status: 400 });
    const bytes = Buffer.from(await file.arrayBuffer());
    /* trust the file's contents, not its name */
    if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") return NextResponse.json({ error: "The resume must be a PDF file." }, { status: 400 });

    const limit = await canSubmit();
    if (!limit.ok) return NextResponse.json({ error: LIMIT_MESSAGE }, { status: 429 });

    const c = await db();
    const t = Date.now();
    /* the same person applying for the same role twice in a day is a double click */
    const dup = (await c.execute({ sql: "SELECT id FROM applications WHERE email = ? AND role = ? AND created_at > ?", args: [email, role, t - 86_400_000] })).rows[0];
    if (dup) return NextResponse.json({ success: true });

    await c.execute({
      sql: `INSERT INTO applications (role, name, email, phone, college, course, year, links, message, resume, resume_name, status, consent_at, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
      args: [role, name, email, phone, college, course, year, links || null, message || null, `data:application/pdf;base64,${bytes.toString("base64")}`, file.name.slice(0, 120), t, t],
    });
    await recordSubmit("careers", limit);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Application failed:", error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
