import type { Metadata } from "next";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/referral/auth";
import { audit } from "@/lib/referral/audit";
import { db } from "@/lib/referral/db";
import { APP_STATUSES, listApplications } from "@/lib/referral/applications";
import { JOBS } from "@/lib/content";
import { PageHead, StatusChip } from "@/components/referral/adminui";
import { Card, Empty, fmtTime } from "@/components/referral/ui";

export const metadata: Metadata = { title: "Applications" };

const roleTitle = (id: string) => JOBS.find((j) => j.id === id)?.title ?? id;
const TONE: Record<string, string> = { new: "new", shortlisted: "contacted", interview: "qualified", selected: "won", rejected: "rejected" };

async function setStatus(fd: FormData) {
  "use server";
  const admin = await requireAdmin();
  const id = Number(fd.get("id"));
  const status = String(fd.get("status"));
  if (!APP_STATUSES.some((s) => s.id === status)) return;
  const c = await db();
  const r = (await c.execute({ sql: "SELECT name, role FROM applications WHERE id = ?", args: [id] })).rows[0];
  if (!r) return;
  await c.execute({ sql: "UPDATE applications SET status = ? WHERE id = ?", args: [status, id] });
  await audit(admin, "applications.status", `Marked ${String(r.name)} (${roleTitle(String(r.role))}) as ${status}`, `application:${id}`);
  revalidatePath("/referral/admin", "layout");
}

export default async function Applications({ searchParams }: { searchParams: Promise<{ role?: string; status?: string }> }) {
  await requireAdmin();
  const { role = "", status = "" } = await searchParams;
  const rows = await listApplications({ role, status });

  return (
    <>
      <PageHead title="Applications" help="Internship applications from gobt.in/careers. Open a row to see the details and resume, then move it along with the status buttons." />
      <Card
        title={`${rows.length} application${rows.length === 1 ? "" : "s"}`}
        action={
          <form className="ad-inline" action="/referral/admin/applications">
            <select name="role" defaultValue={role} aria-label="Role">
              <option value="">All roles</option>
              {JOBS.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </select>
            <select name="status" defaultValue={status} aria-label="Status">
              <option value="">Any status</option>
              {APP_STATUSES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <button className="ad-btn ad-btn-sm">Filter</button>
            {(role || status) && (
              <Link className="ad-link" href="/referral/admin/applications">
                Clear
              </Link>
            )}
          </form>
        }
      >
        {rows.length === 0 ? (
          <Empty>No applications{role || status ? " match" : " yet"}.</Empty>
        ) : (
          <ul className="apl">
            {rows.map((a) => (
              <li key={a.id}>
                <details>
                  <summary>
                    <b>{a.name}</b>
                    <span>{roleTitle(a.role)}</span>
                    <span>
                      {a.college} · {a.year}
                    </span>
                    <small>{fmtTime(a.at)}</small>
                    <StatusChip status={TONE[a.status] ?? "new"} label={APP_STATUSES.find((s) => s.id === a.status)?.label ?? a.status} />
                  </summary>
                  <dl className="qv-facts">
                    <div>
                      <dt>Email</dt>
                      <dd>
                        <a href={`mailto:${a.email}`}>{a.email}</a>
                      </dd>
                    </div>
                    <div>
                      <dt>Mobile</dt>
                      <dd>
                        <a href={`tel:+91${a.phone}`}>+91 {a.phone}</a> ·{" "}
                        <a href={`https://wa.me/91${a.phone}`} target="_blank" rel="noopener noreferrer">
                          WhatsApp
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt>Course</dt>
                      <dd>
                        {a.course}, {a.college} ({a.year})
                      </dd>
                    </div>
                    {a.links && (
                      <div>
                        <dt>Links</dt>
                        <dd className="apl-text">{a.links}</dd>
                      </div>
                    )}
                    {a.message && (
                      <div>
                        <dt>Message</dt>
                        <dd className="apl-text">{a.message}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="ad-inline apl-actions">
                    <a className="ad-btn ad-btn-sm ad-btn-primary" href={`/api/referral/admin/applications/${a.id}/resume`} target="_blank" rel="noopener noreferrer">
                      Open resume (PDF)
                    </a>
                    {a.status === "selected" && (
                      <a className="ad-btn ad-btn-sm" href={`/api/referral/admin/applications/${a.id}/offer`} target="_blank" rel="noopener noreferrer">
                        Offer letter (PDF)
                      </a>
                    )}
                    {APP_STATUSES.filter((s) => s.id !== a.status).map((s) => (
                      <form key={s.id} action={setStatus}>
                        <input type="hidden" name="id" value={a.id} />
                        <input type="hidden" name="status" value={s.id} />
                        <button className={`ad-btn ad-btn-sm${s.id === "rejected" ? " ad-btn-danger" : ""}`}>{s.label}</button>
                      </form>
                    ))}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
