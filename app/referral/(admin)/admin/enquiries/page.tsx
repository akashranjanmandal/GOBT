import type { Metadata } from "next";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/referral/auth";
import { audit } from "@/lib/referral/audit";
import { db } from "@/lib/referral/db";
import { PageHead, StatusChip } from "@/components/referral/adminui";
import { Card, Empty, ago, fmtTime } from "@/components/referral/ui";

export const metadata: Metadata = { title: "Enquiries" };

const STATUSES = [
  { id: "new", label: "New", tone: "new" },
  { id: "contacted", label: "Contacted", tone: "contacted" },
  { id: "quoted", label: "Quoted", tone: "qualified" },
  { id: "won", label: "Won", tone: "won" },
  { id: "lost", label: "Lost", tone: "rejected" },
] as const;

async function setStatus(fd: FormData) {
  "use server";
  const admin = await requireAdmin();
  const id = Number(fd.get("id"));
  const status = String(fd.get("status"));
  if (!STATUSES.some((s) => s.id === status)) return;
  const c = await db();
  const r = (await c.execute({ sql: "SELECT name FROM enquiries WHERE id = ?", args: [id] })).rows[0];
  if (!r) return;
  await c.execute({ sql: "UPDATE enquiries SET status = ? WHERE id = ?", args: [status, id] });
  await audit(admin, "lead.enquiry", `Marked the enquiry from ${String(r.name)} as ${status}`, `enquiry:${id}`);
  revalidatePath("/referral/admin", "layout");
}

export default async function Enquiries({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAdmin();
  const { status = "" } = await searchParams;
  const c = await db();
  const valid = STATUSES.some((s) => s.id === status);
  const rows = (
    await c.execute({ sql: `SELECT * FROM enquiries ${valid ? "WHERE status = ?" : ""} ORDER BY id DESC LIMIT 500`, args: valid ? [status] : [] })
  ).rows;
  const digits = (p: unknown) => String(p ?? "").replace(/\D/g, "").replace(/^0+/, "");
  const intl = (p: unknown) => (digits(p).length === 10 ? `91${digits(p)}` : digits(p));

  return (
    <>
      <PageHead title="Enquiries" help="Every message from the website contact form, saved even if the email fails. Call or WhatsApp new enquiries quickly: replies within the hour win far more projects." />
      <Card
        title={`${rows.length} enquir${rows.length === 1 ? "y" : "ies"}`}
        action={
          <form className="ad-inline" action="/referral/admin/enquiries">
            <select name="status" defaultValue={status} aria-label="Status">
              <option value="">Any status</option>
              {STATUSES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <button className="ad-btn ad-btn-sm">Filter</button>
          </form>
        }
      >
        {rows.length === 0 ? (
          <Empty>No enquiries{valid ? " with this status" : " yet"}.</Empty>
        ) : (
          <ul className="apl">
            {rows.map((r) => {
              const s = STATUSES.find((x) => x.id === r.status) ?? STATUSES[0];
              return (
                <li key={Number(r.id)}>
                  <details>
                    <summary>
                      <b>{String(r.name)}</b>
                      <span>{String(r.company ?? "") || String(r.email)}</span>
                      <span>{String(r.message).slice(0, 70)}…</span>
                      <small>{ago(Number(r.created_at))}</small>
                      <StatusChip status={s.tone} label={s.label} />
                    </summary>
                    <dl className="qv-facts">
                      <div>
                        <dt>Email</dt>
                        <dd>
                          <a href={`mailto:${String(r.email)}`}>{String(r.email)}</a>
                        </dd>
                      </div>
                      {r.phone && (
                        <div>
                          <dt>Phone</dt>
                          <dd>
                            <a href={`tel:+${intl(r.phone)}`}>{String(r.phone)}</a> ·{" "}
                            <a href={`https://wa.me/${intl(r.phone)}`} target="_blank" rel="noopener noreferrer">
                              WhatsApp
                            </a>
                          </dd>
                        </div>
                      )}
                      <div>
                        <dt>Message</dt>
                        <dd className="apl-text">{String(r.message)}</dd>
                      </div>
                      <div>
                        <dt>Sent</dt>
                        <dd>
                          {fmtTime(Number(r.created_at))}
                          {r.page ? ` · from ${String(r.page)}` : ""}
                          {r.referrer_code ? ` · referral ${String(r.referrer_code)}` : ""}
                        </dd>
                      </div>
                    </dl>
                    <div className="ad-inline apl-actions">
                      <Link className="ad-btn ad-btn-sm ad-btn-primary" href="/referral/admin/quotations/new">
                        Make a quotation
                      </Link>
                      {STATUSES.filter((x) => x.id !== s.id).map((x) => (
                        <form key={x.id} action={setStatus}>
                          <input type="hidden" name="id" value={Number(r.id)} />
                          <input type="hidden" name="status" value={x.id} />
                          <button className={`ad-btn ad-btn-sm${x.id === "lost" ? " ad-btn-danger" : ""}`}>{x.label}</button>
                        </form>
                      ))}
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </>
  );
}
