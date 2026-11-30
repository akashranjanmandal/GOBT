import { currentAdmin } from "@/lib/referral/auth";
import { audit } from "@/lib/referral/audit";
import { db } from "@/lib/referral/db";
import { JOBS } from "@/lib/content";
import { marksFor } from "@/lib/quotations/marks";
import { DEFAULT_SIGN, blankQuote } from "@/lib/quotations/model";
import { renderLetterPdf } from "@/lib/quotations/pdf";

export const dynamic = "force-dynamic";

/* the internship offer letter for a selected applicant, on the GOBT letterhead */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await currentAdmin();
  if (!admin) return new Response("Not logged in", { status: 401 });
  const id = Number((await params).id);
  const c = await db();
  const r = (await c.execute({ sql: "SELECT name, email, phone, college, course, year, role FROM applications WHERE id = ?", args: [id] })).rows[0];
  if (!r) return new Response("Not found", { status: 404 });

  const name = String(r.name);
  const role = JOBS.find((j) => j.id === String(r.role))?.title ?? String(r.role);
  const today = new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);
  const sign = DEFAULT_SIGN;
  const pdf = await renderLetterPdf({
    ref: `GOBT/INT/${today.slice(0, 4)}/${String(id).padStart(4, "0")}`,
    date: today,
    title: "Offer of Internship",
    to: [`**${name}**`, `${String(r.course)}, ${String(r.college)} (${String(r.year)})`, `${String(r.email)} · +91 ${String(r.phone)}`],
    subject: `Offer of Internship – ${role}`,
    salutation: `Dear ${name.split(" ")[0]},`,
    paragraphs: [
      `Following your application and selection, we are pleased to offer you an internship as **${role}** with **Group of Blooming Technicians** (GOBT), on the terms below.`,
    ],
    points: [
      "Mode and duration: Work from home, for 6 months from your joining date, which we will confirm by email.",
      "Probation: The first 2 months are an unpaid probation period. At the end of month 2, we will evaluate your work.",
      "Paid internship: If your performance is satisfactory, you will be converted to a paid internship for the remaining 4 months. The stipend and its terms will be confirmed to you in writing at that time. Conversion is at GOBT's sole discretion.",
      "Not employment: This internship is a learning engagement and not an offer or contract of employment.",
      "Confidentiality: You will keep all information about GOBT, its clients and its projects confidential, during and after the internship.",
      "Intellectual property: All work, code, designs and documents you create during the internship belong to GOBT or its clients. You may show it in your portfolio only with GOBT's written permission.",
      "Ending the internship: GOBT may end the internship early for misconduct, breach of confidentiality or sustained non-participation. You may leave by informing us in writing.",
      "Certificate: On satisfactory completion you will receive an internship certificate, verifiable at gobt.in/certificates.",
      "College permission: If your college requires permission or a letter for this internship, arranging it is your responsibility.",
    ],
    closing: ["Please confirm that you accept this offer by replying to this letter by email within 7 days. We look forward to working with you."],
    sign,
    marks: await marksFor({ ...blankQuote(today), sign }),
  });
  await audit(admin, "applications.offer", `Downloaded the internship offer letter for ${name} (${role})`, `application:${id}`);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="Offer-Letter-${name.replace(/[^A-Za-z0-9]+/g, "-")}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
