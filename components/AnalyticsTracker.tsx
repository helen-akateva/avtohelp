"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { TrackingConfig } from "@/lib/tracking";
import { getTrackingConfig } from "@/lib/tracking";

const SEND_ENDPOINT = "https://universal.gipnoz-space.workers.dev/";
const UTM_KEYS = [
  "utm_term",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "gclid",
  "device",
  "placement",
  "geo",
  "geo_int",
] as const;

type TrackingEvent = "visit" | "call" | "telegram" | "viber" | "whatsapp";
type ContactEvent = Exclude<TrackingEvent, "visit">;

type EventPayload = Record<string, string> & {
  site: string;
  event: TrackingEvent;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

function queryValue(name: string): string {
  try {
    return new URLSearchParams(window.location.search).get(name) ?? "";
  } catch {
    return "";
  }
}

function basePayload(config: TrackingConfig): Record<string, string> {
  const payload: Record<string, string> = {
    region: config.region,
    region_name: config.regionName,
    lang: navigator.language || "uk",
    page: window.location.href,
  };

  for (const key of UTM_KEYS) payload[key] = queryValue(key);
  return payload;
}

function getContactType(href: string): ContactEvent | null {
  const value = href.toLowerCase();
  if (value.startsWith("tel:")) return "call";
  if (value.includes("viber")) return "viber";
  if (value.includes("whatsapp") || value.includes("wa.me")) return "whatsapp";
  if (value.includes("t.me") || value.includes("telegram") || value.startsWith("tg:")) {
    return "telegram";
  }
  return null;
}

function sendEvent(
  config: TrackingConfig,
  event: TrackingEvent,
  details: { phone?: string; contact?: string } = {},
) {
  const payload: EventPayload = {
    ...basePayload(config),
    site: config.site,
    event,
    ...(details.phone ? { phone: details.phone } : {}),
    ...(details.contact ? { contact: details.contact } : {}),
  };

  return fetch(SEND_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  });
}

export default function AnalyticsTracker() {
  const pathname = usePathname() || "/";
  const config = getTrackingConfig(pathname);
  const { site, region, regionName } = config;

  useEffect(() => {
    const currentConfig = { site, region, regionName };

    // Для AvtoHelp первый визит за скользящие 24 часа воркер игнорирует, повторный отправляет в Telegram.
    void sendEvent(currentConfig, "visit").catch(() => {});

    const handleContactClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      const contactType = getContactType(href);
      if (!contactType) return;

      const phone = contactType === "call" ? href.replace(/^tel:/i, "") : "";
      const contact = phone || href;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: contactType === "call" ? "click_phone" : `click_${contactType}`,
        site,
        region,
        contact_type: contactType,
        contact,
        ...(phone ? { phone } : {}),
      });

      void sendEvent(currentConfig, contactType, { phone, contact }).catch(() => {});
    };

    document.addEventListener("click", handleContactClick);
    return () => document.removeEventListener("click", handleContactClick);
  }, [site, region, regionName]);

  return null;
}
