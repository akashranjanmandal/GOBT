import { currentAdmin } from "@/lib/referral/auth";
import { audit } from "@/lib/referral/audit";
import { db } from "@/lib/referral/db";

export const dynamic = "force-dynamic";

/* an applicant's resume PDF, admins only */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await currentAdmin();
  if (!admin) return new Response("Not logged in", { status: 401 });
  const id = Number((await params).id);
  const c = await db();
  const r = (await c.execute({ sql: "SELECT name, resume, resume_name FROM applications WHERE id = ?", args: [id] })).rows[0];
  const m = r && String(r.resume ?? "").match(/^data:application\/pdf;base64,(.+)$/);
  if (!m) return new Response("Not found", { status: 404 });
  await audit(admin, "applications.resume", `Opened ${String(r.name)}'s resume`, `application:${id}`);
  return new Response(new Uint8Array(Buffer.from(m[1], "base64")), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${String(r.resume_name || "resume.pdf").replace(/["\r\n]/g, "")}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
