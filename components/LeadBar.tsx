"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTACT } from "@/lib/content";

/* Always-in-reach ways to get in touch: Call, WhatsApp, Get a quote.
   A bottom bar on phones, a small floating group on larger screens. */
const HIDDEN = /^\/(referral|careers|certificates|contact)(\/|$)/;

export default function LeadBar() {
  const path = usePathname() ?? "/";
  if (HIDDEN.test(path)) return null;
  const academy = path.startsWith("/academy");
  return (
    <nav className="lb" aria-label="Contact GOBT">
      <a className="lb-btn lb-call" href={CONTACT.tel}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        <span>Call</span>
      </a>
      <a className="lb-btn lb-wa" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.25.7-1.45 1.33-2 1.4-.52.08-1.17.11-1.9-.12a17 17 0 0 1-1.7-.63 13.4 13.4 0 0 1-5.1-4.5 5.9 5.9 0 0 1-1.22-3.1 3.4 3.4 0 0 1 1.05-2.5 1.1 1.1 0 0 1 .8-.38h.58c.18 0 .43-.07.68.52l.93 2.27c.08.15.13.33.03.53l-.4.6-.6.64c-.18.18-.37.38-.16.74a11 11 0 0 0 2 2.5 9.9 9.9 0 0 0 2.9 1.8c.36.18.57.15.78-.09l1.1-1.3c.24-.35.47-.3.8-.18l2.24 1.06c.33.16.55.24.63.38.08.13.08.78-.17 1.48z" />
        </svg>
        <span>WhatsApp</span>
      </a>
      <Link className="lb-btn lb-quote" href={academy ? "/academy/form" : "/contact"}>
        <span>{academy ? "Register" : "Get a quote"}</span>
      </Link>
    </nav>
  );
}
