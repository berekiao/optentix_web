"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useTheme } from "@/lib/theme";
import { useEffect, useRef } from "react";

const namespace = "rendez-vous";

export default function BookingCalendar({ calLink, onReady }: { calLink: string; onReady: () => void }) {
  const ready = useRef(onReady);
  const theme = useTheme();

  useEffect(() => {
    let active = true;
    const callback = () => active && ready.current();
    const api = getCalApi({ namespace });
    api.then((cal) => {
      if (!active) return;
      cal("on", { action: "linkReady", callback });
    });
    return () => {
      active = false;
      api.then((cal) => cal("off", { action: "linkReady", callback }));
    };
  }, []);

  useEffect(() => {
    getCalApi({ namespace }).then((cal) => {
      cal("ui", {
        theme,
        layout: "month_view",
        hideEventTypeDetails: true,
        cssVarsPerTheme: {
          light: { "cal-brand": "#0e0e10", "cal-brand-text": "#ffffff" },
          dark: { "cal-brand": "#ffffff", "cal-brand-text": "#0e0e10", "cal-bg": "#0b0b0d", "cal-bg-muted": "#0b0b0d", "cal-border": "#29292e", "cal-border-subtle": "#1f1f24", "cal-border-booker": "#1f1f24" },
        },
      });
    });
  }, [theme]);

  return <Cal namespace={namespace} calLink={calLink} config={{ layout: "month_view" }} className="w-full" />;
}
