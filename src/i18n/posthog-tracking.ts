/** Explicit, consent-gated events. Never pass text entered by a visitor here. */
import { consentKey } from "./analytics";

type EventName = "visitor_session_started" | "page_viewed" | "service_viewed" | "pricing_viewed" | "evaluation_clicked" | "whatsapp_clicked" | "demo_requested" | "contact_form_started" | "contact_form_success";
const routes = new Set(["/", "/contacto/", "/soluciones/", "/industrias/", "/industrias/restaurantes/", "/industrias/warehouse/", "/plataforma/", "/ia-y-automatizacion/", "/marketing-digital/", "/software-a-medida/", "/redes-e-infraestructura/", "/seguridad-y-control/", "/soporte-it/", "/diseno-web/", "/nosotros/", "/guias/", "/medicion-de-productividad/"]);
const serviceRoutes = new Set(["/ia-y-automatizacion/", "/marketing-digital/", "/software-a-medida/", "/redes-e-infraestructura/", "/seguridad-y-control/", "/soporte-it/", "/diseno-web/"]);
const sessionKey = "datalink-monitor-session";
let lastPath = "";
let initialization: Promise<typeof import("posthog-js").default | null> | undefined;
function granted() { try { return localStorage.getItem(consentKey) === "granted"; } catch { return false; } }
function safePath(path: string) {
  const english = path === "/en" || path.startsWith("/en/");
  const bare = english ? path.slice(3) || "/" : path;
  const normalized = bare.endsWith("/") ? bare : bare + "/";
  return routes.has(normalized) ? (english ? "/en" : "") + normalized : "/other/";
}
function session() {
  try { let id = sessionStorage.getItem(sessionKey); if (!id) { id = crypto.randomUUID(); sessionStorage.setItem(sessionKey, id); } return id; } catch { return null; }
}
function traffic() {
  try { const saved = sessionStorage.getItem("datalink-monitor-source"); if (saved && ["instagram", "facebook", "google", "other", "direct"].includes(saved)) return saved; } catch { return "other"; }
  const source = (new URLSearchParams(location.search).get("utm_source") || "").toLowerCase();
  const host = (() => { try { return new URL(document.referrer).hostname.toLowerCase(); } catch { return ""; } })();
  const candidate = source || host;
  let result = candidate ? "other" : "direct";
  if (/^(instagram|ig)(\.com)?$|(^|\.)instagram\.com$/.test(candidate)) result = "instagram";
  else if (/^(facebook|fb)(\.com)?$|(^|\.)facebook\.com$/.test(candidate)) result = "facebook";
  else if (/^google$|(^|\.)google\.[a-z.]+$/.test(candidate)) result = "google";
  try { sessionStorage.setItem("datalink-monitor-source", result); } catch { /* storage unavailable */ }
  return result;
}
function isBot() { return /bot|crawler|spider|headless|lighthouse|pagespeed/i.test(navigator.userAgent) || navigator.webdriver; }
async function client() {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_PROXY_HOST;
  if (!granted() || !key || !host || isBot()) return null;
  // Require an explicitly configured HTTPS privacy proxy. Direct PostHog hosts are not permitted.
  try { const u = new URL(host); if (u.protocol !== "https:" || /(^|\.)posthog\.com$/i.test(u.hostname)) return null; } catch { return null; }
  if (!initialization) initialization = import("posthog-js").then(({ default: ph }) => {
    if (!granted()) return null;
    ph.init(key, {
      api_host: host, autocapture: false, capture_pageview: false, capture_pageleave: false,
      disable_session_recording: true, disable_surveys: true, disable_web_experiments: true,
      advanced_disable_flags: true, disable_external_dependency_loading: true, capture_exceptions: false,
      person_profiles: "never", persistence: "sessionStorage", request_batching: false, disable_compression: true,
      before_send: (event) => {
        if (!event || !["visitor_session_started", "page_viewed", "service_viewed", "pricing_viewed", "evaluation_clicked", "whatsapp_clicked", "demo_requested", "contact_form_started", "contact_form_success"].includes(event.event)) return null;
        const props = event.properties || {};
        const allowed = ["token", "distinct_id", "$distinct_id", "session_id", "path", "previous_path", "service", "device", "source", "event_time"];
        event.properties = { ...Object.fromEntries(allowed.filter(k => k in props).map(k => [k, props[k]])), $process_person_profile: false };
        return event;
      },
    });
    ph.opt_in_capturing();
    return ph;
  }).catch(() => null);
  return initialization;
}
export async function monitor(name: EventName, path = location.pathname, previous?: string) {
  if (!granted()) return;
  const id = session(); if (!id) return;
  const ph = await client(); if (!ph || !granted()) return;
  const clean = safePath(path);
  const base = clean.startsWith("/en/") ? clean.slice(3) : clean;
  ph.capture(name, { session_id: id, path: clean, ...(previous ? { previous_path: safePath(previous) } : {}), ...(serviceRoutes.has(base) ? { service: base.slice(1, -1) } : {}), device: innerWidth < 768 ? "mobile" : innerWidth < 1024 ? "tablet" : "desktop", source: traffic(), event_time: new Date().toISOString() });
}
export function monitorPage(path: string) {
  if (!granted() || isBot()) return;
  const current = safePath(path);
  if (current === lastPath) return;
  const previous = lastPath;
  lastPath = current;
  try {
    if (!sessionStorage.getItem("datalink-monitor-started")) {
      sessionStorage.setItem("datalink-monitor-started", "1");
      void monitor("visitor_session_started", path);
    }
  } catch { return; }
  void monitor("page_viewed", path, previous || undefined);
  const base = current.startsWith("/en/") ? current.slice(3) : current;
  if (serviceRoutes.has(base)) void monitor("service_viewed", path);
}
export function stopMonitoring() {
  lastPath = "";
  try { sessionStorage.removeItem(sessionKey); sessionStorage.removeItem("datalink-monitor-started"); sessionStorage.removeItem("datalink-monitor-source"); } catch { /* storage unavailable */ }
  void initialization?.then(ph => ph?.opt_out_capturing());
  initialization = undefined;
}
