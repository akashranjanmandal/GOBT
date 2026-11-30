"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Role = { id: string; title: string };

/* The internship application: details, a PDF resume and consent */
export default function ApplyForm({ roles }: { roles: Role[] }) {
  const [role, setRole] = useState("");
  const [phase, setPhase] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  /* /careers?role=ai-intern#apply preselects the role */
  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get("role");
    if (r && roles.some((x) => x.id === r)) setRole(r);
  }, [roles]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setPhase("sending");
    setError("");
    try {
      const res = await fetch("/api/careers", { method: "POST", body: new FormData(form) });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Something went wrong. Please try again.");
      setPhase("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setPhase("idle");
    }
  };

  if (phase === "sent") {
    return (
      <div className="ap-done" role="status">
        <h3>Application received. Thank you!</h3>
        <p>Our team will review it and contact you by email or phone if you&apos;re shortlisted.</p>
      </div>
    );
  }

  return (
    <form className="ap-form" onSubmit={submit} data-track="internship-application">
      <label className="ap-field ap-wide">
        <span>Internship *</span>
        <select name="role" required value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">Choose a role</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title}
            </option>
          ))}
        </select>
      </label>
      <label className="ap-field">
        <span>Full name *</span>
        <input name="name" required minLength={2} maxLength={100} autoComplete="name" />
      </label>
      <label className="ap-field">
        <span>Email *</span>
        <input name="email" type="email" required maxLength={150} autoComplete="email" />
      </label>
      <label className="ap-field">
        <span>Mobile number *</span>
        <input name="phone" type="tel" required inputMode="numeric" pattern="(\+?91)?[\s-]?[6-9][0-9]{9}" title="10-digit Indian mobile number" autoComplete="tel" />
      </label>
      <label className="ap-field">
        <span>Year of study *</span>
        <select name="year" required defaultValue="">
          <option value="" disabled>
            Choose
          </option>
          <option>Final year</option>
          <option>Pre-final year</option>
        </select>
      </label>
      <label className="ap-field">
        <span>College *</span>
        <input name="college" required minLength={2} maxLength={150} />
      </label>
      <label className="ap-field">
        <span>Course *</span>
        <input name="course" required minLength={2} maxLength={100} placeholder="e.g. B.Tech CSE" />
      </label>
      <label className="ap-field ap-wide">
        <span>GitHub, portfolio or project links</span>
        <input name="links" maxLength={500} placeholder="https://github.com/…" />
      </label>
      <label className="ap-field ap-wide">
        <span>Why this internship? What have you built?</span>
        <textarea name="message" rows={4} maxLength={1500} />
      </label>
      <label className="ap-field ap-wide">
        <span>Resume (PDF, up to 2 MB) *</span>
        <input name="resume" type="file" accept="application/pdf,.pdf" required />
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="ap-trap" aria-hidden="true" />
      <label className="ap-check ap-wide">
        <input type="checkbox" name="consent" value="1" required />
        <span>
          I agree that GOBT may store and use these details and my resume to assess my application, as described in the{" "}
          <Link href="/privacy">Privacy Policy</Link>. I can ask for them to be deleted at any time.
        </span>
      </label>
      {error && (
        <p className="ap-error ap-wide" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn-gold btn-lg ap-wide" disabled={phase === "sending"}>
        <span className="btn-label">{phase === "sending" ? "Sending…" : "Submit application"}</span>
      </button>
    </form>
  );
}
