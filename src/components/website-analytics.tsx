"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { analyticsId, analyticsKey, trackEvent, setAnalyticsAllowed, startAnalytics, stopAnalytics, trackPage } from "@/lib/analytics";

type Preference = "granted" | "denied" | "unset";

export function WebsiteAnalytics() {
  const pathname = usePathname();
  const [preference, setPreference] = useState<Preference>("unset");
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState(false);

  useEffect(() => {
    if (!analyticsId) return;
    try {
      const saved = localStorage.getItem(analyticsKey);
      if (saved === "granted" || saved === "denied") setPreference(saved);
    } catch { /* storage unavailable: default to no tracking */ }
    setReady(true);
    const sync = (event: StorageEvent) => {
      if (event.key !== analyticsKey && event.key !== null) return;
      const next = event.newValue === "granted" ? "granted" : "denied";
      if (next === "denied") stopAnalytics();
      setPreference(next);
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!ready || preference !== "granted" || !analyticsId) return;
    setAnalyticsAllowed(true);
    startAnalytics();
    trackPage();
  }, [ready, preference, pathname]);

  useEffect(() => {
    if (preference !== "granted" || !ready || !analyticsId) return;
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      let url: URL;
      try { url = new URL(anchor.href, window.location.href); } catch { return; }
      const host = url.hostname.toLowerCase();
      if (host === "wa.me" || host === "whatsapp.com" || host.endsWith(".whatsapp.com") || url.protocol === "whatsapp:") {
        trackEvent("whatsapp_click");
      } else if (host === "linkedin.com" || host.endsWith(".linkedin.com")) {
        trackEvent("linkedin_click");
      } else if (host === "github.com" || host.endsWith(".github.com")) {
        trackEvent("github_click");
      } else if (url.protocol === "mailto:") {
        trackEvent("email_click");
      } else if (url.protocol === "tel:") {
        trackEvent("phone_click");
      } else if (url.pathname.toLowerCase().includes("/resume/") && url.pathname.toLowerCase().endsWith(".pdf") && url.origin === window.location.origin) {
        const template = /classic/i.test(url.pathname) ? "classic" : /modern/i.test(url.pathname) ? "modern" : "other";
        trackEvent("resume_download", { template });
      } else if (url.origin === window.location.origin && /#(contact|quote)$/.test(url.hash)) {
        trackEvent("contact_click");
      }
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [preference, ready]);

  const choose = (next: Preference) => {
    if (next === "denied") stopAnalytics();
    try { localStorage.setItem(analyticsKey, next); } catch { /* choice lasts this page only */ }
    setPreference(next);
    setSettings(false);
  };

  if (!analyticsId || !ready) return null;
  const open = settings || preference === "unset";
  return (
    <div className="no-print print:hidden" style={{ position: "fixed", left: 12, bottom: 12, zIndex: 60, maxWidth: "min(360px, calc(100vw - 24px))", fontFamily: "system-ui, sans-serif", fontSize: 13, lineHeight: 1.5 }}>
      {open ? (
        <section aria-label="Analytics privacy settings" style={{ padding: 16, background: "#101a2b", color: "#f1f5f9", border: "1px solid #64748b", borderRadius: 12, boxShadow: "0 4px 24px #0003" }}>
          <strong>Analytics privacy</strong>
          <p style={{ margin: "8px 0" }}>Allow optional Google Analytics cookies to measure visits and interactions. We do not send your contact form contents or contact details. Advertising tracking stays disabled. Change your choice anytime.</p>
          <a style={{ color: "#93c5fd", textDecoration: "underline" }} href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a>
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            <button type="button" onClick={() => choose("granted")} style={{ background: "#e2e8f0", color: "#101a2b", padding: "8px 12px", borderRadius: 6, fontWeight: 600 }}>Accept analytics</button>
            <button type="button" onClick={() => choose("denied")} style={{ background: "#e2e8f0", color: "#101a2b", padding: "8px 12px", borderRadius: 6, fontWeight: 600 }}>Reject analytics</button>
          </div>
        </section>
      ) : (
        <button type="button" onClick={() => setSettings(true)} style={{ background: "#101a2b", color: "#f1f5f9", border: "1px solid #64748b", borderRadius: 6, padding: "6px 10px" }}>Privacy settings</button>
      )}
    </div>
  );
}
