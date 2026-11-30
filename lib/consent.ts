"use client";

import { useSyncExternalStore } from "react";

/* The visitor's cookie choice: "all" allows analytics, "essential" doesn't.
   Stored in this browser only. */
export type Consent = "all" | "essential";
const KEY = "gobt_consent";

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(v: Consent) {
  try {
    localStorage.setItem(KEY, v);
    /* saying no later also removes the analytics ids already stored */
    if (v === "essential") ["gobt_a_v", "gobt_a_s"].forEach((k) => localStorage.removeItem(k));
  } catch {
    /* storage blocked: the choice lasts for this page */
  }
  window.dispatchEvent(new CustomEvent("gobt:consent", { detail: v }));
}

export const openConsent = () => window.dispatchEvent(new Event("gobt:consent-open"));

const subscribe = (cb: () => void) => {
  window.addEventListener("gobt:consent", cb);
  return () => window.removeEventListener("gobt:consent", cb);
};

/* null on the server and until the visitor chooses */
export const useConsent = () => useSyncExternalStore(subscribe, getConsent, () => null);
