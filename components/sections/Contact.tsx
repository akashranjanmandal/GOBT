"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/content";
import { EVT_PREFILL } from "@/lib/scroll";
import { markup } from "@/lib/markup";
import { IconCheck } from "@/components/ui/icons";
import { track } from "@/lib/analytics";
import { EVT_GUIDE_FILL, EVT_GUIDE_SUBMIT, explainEmail, explainMessage, guideSay, type GuideField } from "@/lib/guide";

type Field = "name" | "email" | "phone" | "company" | "message";
type Phase = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldOk = (k: Field, v: string) =>
  k === "name" ? !!v.trim() : k === "email" ? EMAIL_RE.test(v.trim()) : k === "message" ? v.trim().length >= 10 : true;

/* what the guide says about a field that isn't right yet */
const explain = (k: Field, v: string) =>
  k === "name"
    ? "I need your name so we know who we're replying to. Your full name is perfect."
    : k === "email"
      ? explainEmail(v)
      : explainMessage(v);

function validate(form: Record<Field, string>) {
  const errors: Partial<Record<Field, string>> = {};
  if (!form.name.trim()) errors.name = "Tell us who you are";
  if (!EMAIL_RE.test(form.email.trim())) errors.email = "We need a valid email to reply";
  if (form.message.trim().length < 10) errors.message = "A line or two about the project, please";
  return errors;
}

const SEND_FAILED = {
  text: "Hmm, that didn't send. Please try again, or message us on WhatsApp and we'll reply quickly.",
  mood: "worried" as const,
  ttl: 9000,
};

export default function Contact() {
  const [form, setForm] = useState<Record<Field, string>>({ name: "", email: "", phone: "", company: "", message: "" });
  const [website, setWebsite] = useState(""); // hidden field that only bots fill in
  const [fail, setFail] = useState(""); // the server's reason, e.g. already sent today
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [phase, setPhase] = useState<Phase>("idle");
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  /* Bloom's chat fills the fields and sends the form for the visitor */
  useEffect(() => {
    const onFill = (e: Event) => {
      const { field, value } = (e as CustomEvent<{ field: GuideField; value: string }>).detail;
      setPhase("idle");
      setForm((f) => ({ ...f, [field]: value }));
      setErrors((er) => ({ ...er, [field]: undefined }));
    };
    const onSubmit = () => formRef.current?.requestSubmit();
    window.addEventListener(EVT_GUIDE_FILL, onFill);
    window.addEventListener(EVT_GUIDE_SUBMIT, onSubmit);
    return () => {
      window.removeEventListener(EVT_GUIDE_FILL, onFill);
      window.removeEventListener(EVT_GUIDE_SUBMIT, onSubmit);
    };
  }, []);

  /* the estimator hands over its selection */
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setForm((f) => ({ ...f, message: detail }));
      setPhase("idle");
      window.setTimeout(() => {
        const el = messageRef.current;
        if (!el) return;
        el.focus({ preventScroll: true });
        el.setSelectionRange(el.value.length, el.value.length);
      }, 1400);
    };
    window.addEventListener(EVT_PREFILL, onPrefill);
    return () => window.removeEventListener(EVT_PREFILL, onPrefill);
  }, []);

  const set = (k: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) {
      setErrors((er) => ({ ...er, [k]: undefined }));
      if (fieldOk(k, v)) guideSay({ text: "Perfect, that looks right!", mood: "happy", ttl: 2200 });
    }
  };

  /* a typo in the email gets explained as soon as the visitor moves on */
  const onBlur = (k: Field) => () => {
    const v = form[k];
    if (k === "email" && v.trim() && !fieldOk(k, v)) guideSay({ text: explainEmail(v), mood: "worried", ttl: 9000 });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const first = (["name", "email", "message"] as const).find((k) => found[k]);
    if (first) {
      guideSay({ text: explain(first, form[first]), mood: "worried", ttl: 9000 });
      document.getElementById(`cf-${first}`)?.focus({ preventScroll: true });
      return;
    }
    setPhase("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website, page: window.location.pathname }),
      });
      setPhase(res.ok ? "sent" : "error");
      setFail(res.status === 429 ? (((await res.json().catch(() => ({}))) as { error?: string }).error ?? "") : "");
      if (res.ok) {
        track("generate_lead", { form: "contact" });
        guideSay({ text: "Message sent! We'll get back to you within 24 hours.", mood: "happy", ttl: 6000 });
      } else guideSay(SEND_FAILED);
    } catch {
      setPhase("error");
      guideSay(SEND_FAILED);
    }
  };

  const field = (k: Field, label: string, type = "text", required = true) => (
    <div className={`cf-field${form[k] ? " has-value" : ""}${errors[k] ? " has-error" : ""}`}>
      <input
        id={`cf-${k}`}
        type={type}
        value={form[k]}
        onChange={set(k)}
        onBlur={onBlur(k)}
        autoComplete={k === "name" ? "name" : k === "email" ? "email" : k === "phone" ? "tel" : k === "company" ? "organization" : "off"}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `cf-${k}-err` : undefined}
        placeholder=" "
      />
      <label htmlFor={`cf-${k}`}>
        {label}
        {!required && <em> (optional)</em>}
      </label>
      <span className="cf-line" aria-hidden="true" />
      {errors[k] && (
        <span className="cf-error" id={`cf-${k}-err`}>
          {errors[k]}
        </span>
      )}
    </div>
  );

  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div className="contact-left">
          <h2
            className="contact-title"
            data-reveal="lines"
            dangerouslySetInnerHTML={{ __html: markup("Let’s build\n*something.*") }}
          />
          <p className="contact-lede" data-reveal="fade">
            Tell us what you&apos;re trying to build — we&apos;ll reply within 24 hours with next steps.
          </p>
          <dl className="contact-info" data-reveal="stagger">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`} data-magnetic>
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Call</dt>
              <dd>
                <a href={CONTACT.tel}>{CONTACT.phone}</a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  Message us directly ↗
                </a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>
                {CONTACT.location}
              </dd>
            </div>
            <div>
              <dt>Response time</dt>
              <dd>Within 24 hours</dd>
            </div>
          </dl>
          <div className="contact-fx" data-fx="ring" data-fx-opacity="0.85" data-fx-opacity-sm="0.5" aria-hidden="true" />
        </div>

        <div className="cf" data-reveal="fade">

          {phase === "sent" ? (
            <div className="cf-done" role="status">
              <span className="cf-done-mark">
                <span className="cf-done-ring" />
                <span className="cf-done-ring r2" />
                <IconCheck />
              </span>
              <h3>Message received.</h3>
              <p>
                We respond within 24 hours. For a faster response, reach us directly on{" "}
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                .
              </p>
              <button className="btn btn-ghost" onClick={() => {
                setForm({ name: "", email: "", phone: "", company: "", message: "" });
                setPhase("idle");
              }}>
                <span className="btn-label">Send another</span>
              </button>
            </div>
          ) : (
            <form className="cf-form" onSubmit={submit} noValidate ref={formRef}>
              <div className="cf-row">
                {field("name", "Full name")}
                {field("email", "Email address", "email")}
              </div>
              <div className="cf-row">
                {field("phone", "Phone / WhatsApp", "tel", false)}
                {field("company", "Company", "text", false)}
              </div>
              <input className="cf-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
              <div className={`cf-field cf-area${form.message ? " has-value" : ""}${errors.message ? " has-error" : ""}`}>
                <textarea
                  id="cf-message"
                  ref={messageRef}
                  rows={5}
                  value={form.message}
                  onChange={set("message")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "cf-message-err" : undefined}
                  placeholder=" "
                />
                <label htmlFor="cf-message">Project brief — goals, timeline, budget</label>
                <span className="cf-line" aria-hidden="true" />
                {errors.message && (
                  <span className="cf-error" id="cf-message-err">
                    {errors.message}
                  </span>
                )}
              </div>

              {phase === "error" && (
                <p className="cf-fail" role="alert">
                  {fail || (
                    <>
                      We couldn&apos;t send your message. Please call or WhatsApp us at <a href={CONTACT.tel}>{CONTACT.phone}</a>, or try again.
                    </>
                  )}
                </p>
              )}

              <button className={`btn btn-gold btn-lg cf-submit${phase === "sending" ? " is-sending" : ""}`} type="submit" disabled={phase === "sending"} data-magnetic>
                <span className="btn-label">{phase === "sending" ? "Sending…" : "Send message"}</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
                <span className="cf-progress" aria-hidden="true" />
              </button>
              <p className="cf-legal">
                We use your details only to reply to you. See our <a href="/privacy">Privacy Policy</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
