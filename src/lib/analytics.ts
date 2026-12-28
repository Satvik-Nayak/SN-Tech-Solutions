// Set a real measurement ID in this file after creating the GA4 web stream.
const configuredId = "G-KGTB9Q1CQN";
export const analyticsId = /^G-[A-Z0-9]{6,20}$/.test(configuredId) ? configuredId : "";
export const analyticsKey = "sntech-analytics-consent-v1";
const cookiePrefix = "sntech";
const cookiePath = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/";
type EventName = "whatsapp_click" | "linkedin_click" | "github_click" | "email_click" | "phone_click" | "contact_click" | "resume_download" | "resume_print" | "enquiry_intent" | "generate_lead";
type Template = "classic" | "modern" | "other";
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let allowed = false;
let started = false;
let lastLocation = "";
let lastReferrer = "";

function browser(): AnalyticsWindow { return window as AnalyticsWindow; }
function disable(disabled: boolean) {
  const flags = window as unknown as Record<string, unknown>;
  flags["ga-disable-" + analyticsId] = disabled;
}
const denied = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
function safeLocation() { return window.location.origin + window.location.pathname; }
function safeReferrer() {
  try { return document.referrer ? new URL(document.referrer).origin : ""; } catch { return ""; }
}

export function setAnalyticsAllowed(value: boolean) {
  if (!analyticsId || typeof window === "undefined") return;
  allowed = value;
  disable(!value);
}

export function startAnalytics() {
  if (!analyticsId || !allowed || typeof window === "undefined") return;
  const w = browser();
  if (started) {
    w.gtag?.("consent", "update", { ...denied, analytics_storage: "granted" });
    return;
  }
  started = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() { w.dataLayer?.push(arguments); };
  w.gtag("consent", "default", denied);
  w.gtag("consent", "update", { ...denied, analytics_storage: "granted" });
  w.gtag("js", new Date());
  w.gtag("config", analyticsId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_prefix: cookiePrefix,
    cookie_path: cookiePath,
    cookie_domain: "none",
    page_location: safeLocation(),
    page_referrer: safeReferrer(),
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(analyticsId);
  document.head.appendChild(script);
}

export function stopAnalytics() {
  if (!analyticsId || typeof window === "undefined") return;
  setAnalyticsAllowed(false);
  lastLocation = "";
  lastReferrer = "";
  browser().gtag?.("consent", "update", denied);
  // Remove only this site's analytics cookies, not unrelated preferences.
  try {
    for (const entry of document.cookie.split(";")) {
      const name = entry.trim().split("=")[0];
      if (name.startsWith(cookiePrefix + "_ga")) {
        document.cookie = name + "=; Max-Age=0; path=" + cookiePath;
      }
    }
  } catch { /* browser storage unavailable */ }
}

export function trackPage() {
  if (!analyticsId || !allowed || typeof window === "undefined") return;
  const location = safeLocation();
  if (location === lastLocation) return;
  lastReferrer = lastLocation || safeReferrer();
  lastLocation = location;
  browser().gtag?.("set", { page_location: location, page_referrer: lastReferrer });
  browser().gtag?.("event", "page_view", { send_to: analyticsId, page_location: location, page_referrer: lastReferrer, page_title: document.title });
}

export function trackEvent(name: EventName, details?: { template: Template }) {
  if (!analyticsId || !allowed || typeof window === "undefined") return;
  const params = { send_to: analyticsId, page_location: safeLocation(), page_referrer: lastReferrer, ...(details ? { template: details.template } : {}) };
  browser().gtag?.("event", name, params);
}
