"use client";

import { useRef, useState, type PointerEvent } from "react";
import { testimonials } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/gsap";
import { nbsp } from "@/lib/text";
import { SectionHead, Wrap } from "./ui";

const tints = ["#c6dbff", "#ffb8fc", "#d4f86a", "#ffffff"];

export function StudioVoices() {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [progress, setProgress] = useState(0);

  const onScroll = () => {
    const el = track.current!;
    setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };
  const move = (dir: number) => {
    const el = track.current!;
    const card = el.firstElementChild as HTMLElement;
    el.scrollBy({ left: dir * (card.offsetWidth + 12), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  const release = () => {
    if (!drag.current) return;
    drag.current = null;
    track.current!.style.scrollSnapType = "";
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current!.scrollLeft };
    track.current!.setPointerCapture(e.pointerId);
    track.current!.style.scrollSnapType = "none";
  };

  return (
    <section className="overflow-hidden pt-32 sm:pt-44">
      <Wrap>
        <SectionHead title="Ils travaillent avec nous" />
      </Wrap>
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Témoignages clients"
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={(e) => {
          if (drag.current) track.current!.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
        }}
        onPointerUp={release}
        onPointerCancel={release}
        className="no-scrollbar mt-14 -mb-12 pb-12 flex cursor-grab snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 select-none active:cursor-grabbing sm:scroll-px-[max(2rem,calc((100vw-74rem)/2))] sm:px-[max(2rem,calc((100vw-74rem)/2))]"
      >
        {testimonials.map((t, i) => (
          <li key={t.author} className="glass relative flex min-h-[24rem] w-[min(23rem,84vw)] shrink-0 snap-start flex-col rounded-[1.8rem] p-7">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="size-14 shrink-0 rounded-full"
                style={{ background: `radial-gradient(circle at 32% 26%, #fff, ${tints[i % 4]} 38%, #15151a 105%)` }}
              />
              <div>
                <p className="font-semibold tracking-tight">{t.author}</p>
                <p className="text-[15px] text-fg/60">{t.role}</p>
              </div>
            </div>
            <blockquote className="mt-7 flex-1 text-lg leading-snug tracking-[-0.01em] text-pretty">{nbsp(`« ${t.quote} »`)}</blockquote>
            <p className="mt-6 border-t border-fg/12 pt-4 text-fg/60">
              <span className="font-semibold text-fg">{t.metric.value}</span> {t.metric.label}
            </p>
          </li>
        ))}
      </ul>
      <Wrap className="mt-8 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-fg/15">
          <span className="absolute -top-px h-[3px] w-1/4 rounded-full bg-fg" style={{ left: `${progress * 75}%` }} />
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => move(dir)}
              disabled={dir < 0 ? progress < 0.01 : progress > 0.99}
              aria-label={dir < 0 ? "Témoignage précédent" : "Témoignage suivant"}
              className="glass-pill grid size-11 place-items-center rounded-full transition-opacity disabled:opacity-35"
            >
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`size-4 ${dir < 0 ? "rotate-180" : ""}`}>
                <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
