"use client";

import { useReportWebVitals } from "next/web-vitals";

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params: Record<string, string | number>) => void;
  }
}

export function WebVitals() {
  useReportWebVitals((metric) => {
    window.dispatchEvent(new CustomEvent("daje:web-vital", { detail: metric }));
    window.gtag?.("event", metric.name, {
      event_category: "Web Vitals",
      event_label: metric.id,
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    });
  });

  return null;
}
