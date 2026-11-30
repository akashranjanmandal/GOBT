"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { setConsent, useConsent } from "@/lib/consent";

/* Asks once; analytics only run after "Accept all". Reopened from the footer. */
export default function CookieConsent() {
  const consent = useConsent();
  const [reopened, setReopened] = useState(false);
  const [mounted, setMounted] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener("gobt:consent-open", reopen);
    /* wait for the browser before asking, so the server HTML never shows the banner */
    const id = requestAnimationFrame(() => setMounted(true));
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("gobt:consent-open", reopen);
    };
  }, []);

  /* the admin panel is staff-only and isn't tracked */
  if (!mounted || (consent && !reopened) || path?.startsWith("/referral/admin")) return null;
  const choose = (v: "all" | "essential") => {
    setConsent(v);
    setReopened(false);
  };
  return (
    <div className="ck" role="dialog" aria-live="polite" aria-label="Cookie choices">
      <p>
        We use essential storage to run this site (forms, logins, referral links). With your permission we also measure visits to improve it: no ads, no
        selling of data. <Link href="/privacy#cookies">Details</Link>
      </p>
      <div className="ck-actions">
        <button className="btn btn-ghost" onClick={() => choose("essential")}>
          <span className="btn-label">Essential only</span>
        </button>
        <button className="btn btn-gold" onClick={() => choose("all")}>
          <span className="btn-label">Accept all</span>
        </button>
      </div>
    </div>
  );
}
