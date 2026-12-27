"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Service } from "@/lib/content";
import { formatPrice } from "@/lib/site";
import { Wordmark } from "./logo";
import { Arrow } from "./ui";

export function ServiceCarousel({ services }: { services: Service[] }) {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current!;
    const card = el.querySelector("article");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 16), behavior: "smooth" });
  };

  return (
    <div className="[--edge:max(var(--gutter),calc((100%-82rem)/2+var(--gutter)))] [--gutter:1.25rem] sm:[--gutter:2.5rem] lg:[--gutter:4rem]">
      <div className="flex gap-2 px-(--edge)">
        <CarouselButton label="Service précédent" onClick={() => scroll(-1)} flip />
        <CarouselButton label="Service suivant" onClick={() => scroll(1)} dark />
      </div>
      <div
        ref={track}
        data-lenis-prevent-wheel=""
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth scroll-px-(--edge) px-(--edge) pb-2"
      >
        {services.map((s) => (
          <article key={s.slug} className="w-[min(85vw,24rem)] shrink-0 snap-start overflow-hidden rounded-[1.25rem] bg-white">
            <Link href={`/services/${s.slug}`} className="group flex h-full flex-col">
              <div className="flex h-60 flex-col justify-between bg-sky-soft p-7">
                <div className="flex items-center justify-between">
                  <Wordmark className="text-lg" />
                  <span className="display text-3xl text-ink/25">{s.number}</span>
                </div>
                <h3 className="text-[1.9rem] leading-[1.05] font-bold tracking-[-0.04em]">{s.title}</h3>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="flex-1 text-muted">{s.short}</p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm">
                    <span className="text-muted">dès </span>
                    <span className="font-bold">
                      {formatPrice(s.priceFrom)}
                      {s.priceSuffix}
                    </span>
                  </p>
                  <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition-transform group-hover:rotate-[-45deg]">
                    <Arrow />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

function CarouselButton({ label, onClick, flip, dark }: { label: string; onClick: () => void; flip?: boolean; dark?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid size-11 place-items-center rounded-full border transition-colors ${
        dark ? "border-ink bg-ink text-white hover:bg-black" : "border-ink/20 bg-white/40 hover:bg-white"
      }`}
    >
      <Arrow className={flip ? "rotate-180 group-hover:translate-x-0" : ""} />
    </button>
  );
}
