"use client";

import { useId, useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const strokes = { pink: "#f07ee9", lime: "#9fd21f", yellow: "#d8cf18", sky: "#6f9cff" } as const;

export function Sparkline({ points, tone }: { points: readonly number[]; tone: keyof typeof strokes }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId();
  const w = 140;
  const h = 64;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const coords = points.map((p, i) => [(i / (points.length - 1)) * w, h - 4 - ((p - min) / (max - min || 1)) * (h - 12)]);
  const line = coords.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w} ${h} L0 ${h} Z`;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const path = ref.current!.querySelector<SVGPathElement>("[data-line]")!;
      const len = path.getTotalLength();
      gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 1.8, ease: "power2.out", scrollTrigger: { trigger: ref.current, start: "top 92%", once: true } },
      );
      gsap.from(ref.current!.querySelector("[data-area]"), {
        opacity: 0,
        duration: 1.2,
        delay: 0.6,
        scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} className="h-16 w-36" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={strokes[tone]} stopOpacity="0.35" />
          <stop offset="1" stopColor={strokes[tone]} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path data-area="" d={area} fill={`url(#${id})`} />
      <path data-line="" d={line} fill="none" stroke={strokes[tone]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}
