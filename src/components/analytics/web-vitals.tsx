"use client";

import { useEffect } from "react";
import { onCLS, onINP, onLCP, onFCP, onTTFB } from "web-vitals";

/**
 * Reports Core Web Vitals to:
 *   1. GA4 (if configured) — for ranking-impact monitoring
 *   2. Our internal /api/vitals endpoint — for the admin dashboard
 *
 * Uses sendBeacon when available so the request survives page unload.
 */
export function WebVitals() {
  useEffect(() => {
    const send = (metric: {
      name: string;
      value: number;
      id: string;
      rating?: string;
    }) => {
      // GA4
      if (typeof window !== "undefined" && (window as any).gtag) {
        (window as any).gtag("event", metric.name, {
          value: Math.round(metric.value),
          metric_id: metric.id,
          metric_value: metric.value,
          metric_rating: metric.rating,
          non_interaction: true,
        });
      }

      // Internal endpoint
      const payload = JSON.stringify({
        ...metric,
        url: window.location.href,
      });
      const url = "/api/vitals";
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(
            url,
            new Blob([payload], { type: "application/json" }),
          );
        } else {
          fetch(url, {
            method: "POST",
            body: payload,
            headers: { "Content-Type": "application/json" },
            keepalive: true,
          }).catch(() => {});
        }
      } catch {}
    };
    onCLS(send);
    onINP(send);
    onLCP(send);
    onFCP(send);
    onTTFB(send);
  }, []);

  return null;
}
