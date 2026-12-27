"use client";

import { useEffect, useState } from "react";
import { notifications } from "@/lib/content";

export function NotificationStack() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % notifications.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-36 w-full max-w-md" aria-live="polite">
      {notifications.map((n, i) => {
        const offset = (i - index + notifications.length) % notifications.length;
        const visible = offset < 3;
        return (
          <article
            key={n.title}
            aria-hidden={offset !== 0}
            className="absolute inset-x-0 top-0 rounded-2xl bg-white p-5 shadow-[0_20px_50px_rgba(120,110,0,0.18)] transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
            style={{
              transform: `translateY(${offset * 14}px) scale(${1 - offset * 0.05})`,
              opacity: visible ? 1 - offset * 0.25 : 0,
              zIndex: notifications.length - offset,
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-sm text-muted">{n.time}</span>
              <span className="rounded-full bg-yellow px-3 py-1 text-xs font-bold">{n.tag}</span>
            </div>
            <p className="mt-2 text-lg font-bold tracking-tight">{n.title}</p>
            <p className="text-sm text-muted">{n.text}</p>
          </article>
        );
      })}
    </div>
  );
}
