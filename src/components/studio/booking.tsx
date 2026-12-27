"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Calendar = dynamic(() => import("./booking-calendar"), { ssr: false });

/** Le calendrier Cal.com n'est chargé que lorsque le visiteur approche de la section. */
export function Booking({ calLink }: { calLink: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "900px" },
    );
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative min-h-[34rem]" aria-busy={!ready}>
      {!ready && (
        <div role="status" className="absolute inset-0 grid place-items-center rounded-2xl border border-fg/10 text-fg/60">
          Chargement du calendrier…
        </div>
      )}
      {near && <Calendar calLink={calLink} onReady={() => setReady(true)} />}
    </div>
  );
}
