import "server-only";
import { db } from "./db";

export const APP_STATUSES = [
  { id: "new", label: "New" },
  { id: "shortlisted", label: "Shortlisted" },
  { id: "interview", label: "Interview" },
  { id: "selected", label: "Selected" },
  { id: "rejected", label: "Rejected" },
] as const;

export async function listApplications(opts: { role?: string; status?: string }) {
  const c = await db();
  const where: string[] = [];
  const args: string[] = [];
  if (opts.role) {
    where.push("role = ?");
    args.push(opts.role);
  }
  if (opts.status) {
    where.push("status = ?");
    args.push(opts.status);
  }
  const rows = (
    await c.execute({
      sql: `SELECT id, role, name, email, phone, college, course, year, links, message, resume_name, status, created_at
              FROM applications ${where.length ? `WHERE ${where.join(" AND ")}` : ""} ORDER BY id DESC LIMIT 500`,
      args,
    })
  ).rows;
  return rows.map((r) => ({
    id: Number(r.id),
    role: String(r.role),
    name: String(r.name),
    email: String(r.email),
    phone: String(r.phone),
    college: String(r.college),
    course: String(r.course),
    year: String(r.year),
    links: String(r.links ?? ""),
    message: String(r.message ?? ""),
    resumeName: String(r.resume_name ?? ""),
    status: String(r.status),
    at: Number(r.created_at),
  }));
}

export async function newEnquiries() {
  const c = await db();
  return Number((await c.execute("SELECT COUNT(*) n FROM enquiries WHERE status = 'new'")).rows[0].n);
}

export async function newApplications() {
  const c = await db();
  return Number((await c.execute("SELECT COUNT(*) n FROM applications WHERE status = 'new'")).rows[0].n);
}
