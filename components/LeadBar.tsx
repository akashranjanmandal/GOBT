"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/lib/content";

/* Always-in-reach ways to get in touch: Call, WhatsApp, Get a quote.
   A vertical stack of icon-only buttons in the bottom-right corner on every screen size.
   Labels stay available to screen readers and as hover tooltips. */
const HIDDEN = /^\/(referral|careers|certificates|contact)(\/|$)/;

export default function LeadBar() {
  const path = usePathname() ?? "/";
  if (HIDDEN.test(path)) return null;
  const academy = path.startsWith("/academy");
  const quoteLabel = academy ? "Register" : "Get a quote";
  return (
    <nav className="lb" aria-label="Contact GOBT">
      <a className="lb-btn lb-call" href={CONTACT.tel} aria-label="Call us" title="Call us">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
      </a>
      <a className="lb-btn lb-wa" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.25.7-1.45 1.33-2 1.4-.52.08-1.17.11-1.9-.12a17 17 0 0 1-1.7-.63 13.4 13.4 0 0 1-5.1-4.5 5.9 5.9 0 0 1-1.22-3.1 3.4 3.4 0 0 1 1.05-2.5 1.1 1.1 0 0 1 .8-.38h.58c.18 0 .43-.07.68.52l.93 2.27c.08.15.13.33.03.53l-.4.6-.6.64c-.18.18-.37.38-.16.74a11 11 0 0 0 2 2.5 9.9 9.9 0 0 0 2.9 1.8c.36.18.57.15.78-.09l1.1-1.3c.24-.35.47-.3.8-.18l2.24 1.06c.33.16.55.24.63.38.08.13.08.78-.17 1.48z" />
        </svg>
      </a>
      <Link className="lb-btn lb-quote" href={academy ? "/academy/form" : "/contact"} aria-label={quoteLabel} title={quoteLabel}>
        {academy ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <line x1="19" y1="8" x2="19" y2="14" />
            <line x1="22" y1="11" x2="16" y2="11" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="8" y1="13" x2="16" y2="13" />
            <line x1="8" y1="17" x2="13" y2="17" />
          </svg>
        )}
      </Link>
    </nav>
  );
}
