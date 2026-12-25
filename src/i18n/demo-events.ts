import { consentKey } from "./analytics";

type DemoEvent = "demo_started" | "demo_completed" | "demo_cta_clicked";

/** Fixed, anonymous event names only; never include conversation or form data. */
export function trackDemo(event: DemoEvent) {
  try {
    if (typeof window === "undefined" || localStorage.getItem(consentKey) !== "granted") return;
    const analytics = window as Window & { gtag?: (command: string, event: string, params: Record<string, string>) => void };
    analytics.gtag?.("event", event, { page_path: window.location.pathname, page_location: window.location.origin + window.location.pathname, language: document.documentElement.lang });
  } catch {
    // Measurement must not affect the demonstration.
  }
}
