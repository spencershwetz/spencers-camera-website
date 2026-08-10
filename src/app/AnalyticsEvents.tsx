"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | number | boolean>,
    ) => void;
  }
}

export function AnalyticsEvents() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest<HTMLAnchorElement>("[data-analytics-event]");
      if (!link) return;

      const eventName = link.dataset.analyticsEvent ?? "link_click";
      const location = link.dataset.analyticsLocation ?? "";
      const vercelEventName =
        eventName === "app_store_click" ? "App Store Click" : eventName;

      track(vercelEventName, {
        app_name: "Spencer's Camera",
        click_location: location,
        link_url: link.href,
      });

      window.gtag?.("event", eventName, {
        event_category: "engagement",
        link_url: link.href,
        link_text: link.textContent?.trim() ?? "",
        click_location: location,
        outbound: true,
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
