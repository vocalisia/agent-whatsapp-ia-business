"use client";
import { useEffect, useRef } from "react";
const BOOKING_URL = "https://app.iclosed.io/e/VOCALIS/session-strat-gique-votre-agent-ia-whatsapp";
export default function CalEmbed() {
  const calendarRef = useRef<HTMLIFrameElement>(null);
  const trackedRef = useRef(false);
  useEffect(() => {
    const onMessage = (event: MessageEvent<unknown>) => {
      if (trackedRef.current || event.origin !== "https://app.iclosed.io" ||
          !calendarRef.current?.contentWindow || event.source !== calendarRef.current.contentWindow) return;
      const data = event.data;
      if (!data || typeof data !== "object" || Array.isArray(data) ||
          !("type" in data) || data.type !== "iclosed.call_scheduled") return;
      if (!/(?:^|;\s*)cookie_consent=accepted(?:;|$)/.test(document.cookie)) return;
      const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
      if (typeof analytics.gtag !== "function") return;
      try {
        const language = document.documentElement.lang.toLowerCase().split("-")[0];
        analytics.gtag("event", "booking_confirmed", {
          booking_provider: "iclosed",
          booking_form: "agentic_whatsapp",
          locale: ["fr", "en", "de", "nl"].includes(language) ? language : "unknown",
        });
        trackedRef.current = true;
      } catch {
        // Analytics failure must not affect scheduling.
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
  return <><iframe ref={calendarRef} className="w-full" src={BOOKING_URL} title="Session Stratégique : Votre Agent IA WhatsApp" loading="lazy" style={{border:0,minHeight:"700px",height:"700px"}} /><a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Ouvrir le calendrier si le chargement échoue</a></>;
}
