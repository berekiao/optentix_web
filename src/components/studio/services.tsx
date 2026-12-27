"use client";

import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/content";
import { formatPrice } from "@/lib/site";
import { Reveal } from "../motion";
import { ArrowUpRight, SectionHead, Wrap } from "./ui";

const icons: Record<string, string> = {
  "sites-web": "M3 5.5h18v13H3zM3 9.5h18M6 7.5h.01M8.5 7.5h.01",
  "applications-mobiles": "M7.5 2.5h9a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1zM10.5 18.5h3",
  "ux-ui-design": "M4 20l4.5-1.2L20 7.3 16.7 4 5.2 15.5zM14.2 6.5l3.3 3.3",
  "applications-web": "M12 3l9 4.8-9 4.8-9-4.8zM3 12.3l9 4.8 9-4.8M3 16.5l9 4.8 9-4.8",
  digitalisation: "M4 7h9M17 7h3M4 17h3M11 17h9M15 4.8v4.4M9 14.8v4.4",
  maintenance: "M12 3l7.5 3v5.5c0 4.6-3.1 7.8-7.5 9.5-4.4-1.7-7.5-4.9-7.5-9.5V6zM8.8 12l2.2 2.2 4.2-4.4",
};

const names: Record<string, string> = {
  "sites-web": "Sites & boutiques",
  "applications-mobiles": "Apps mobiles",
  "ux-ui-design": "Design & prototypes",
  "applications-web": "Apps web & SaaS",
  digitalisation: "Automatisation",
  maintenance: "Maintenance",
};

function wire(i: number) {
  const x = i * 200 + 100;
  const bend = x < 600 ? 40 : -40;
  return `M${x} 0 V86 L${x + bend} 126 H600 V190`;
}

export function StudioServices() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="services" className="-scroll-mt-10 pt-32 sm:pt-44">
      <Wrap>
        <SectionHead title="Six savoir-faire branchés sur votre activité" />

        <Reveal className="mt-14">
          <div className="glass relative overflow-hidden rounded-[1.8rem] p-4 sm:p-8 lg:p-12">
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-6">
              {services.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className={`relative flex h-36 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-500 [clip-path:polygon(0_0,calc(100%-1.8rem)_0,100%_1.8rem,100%_100%,0_100%)] ${
                    i === active ? "border-fg/45 bg-fg text-canvas" : "border-fg/14 bg-linear-to-br from-fg/12 to-fg/3 light:from-fg/6 light:to-fg/2 text-fg hover:border-fg/30"
                  }`}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-6">
                    <path d={icons[s.slug]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[15px] leading-tight font-medium">{names[s.slug]}</span>
                </button>
              ))}
            </div>

            <svg viewBox="0 0 1200 190" preserveAspectRatio="none" aria-hidden="true" className="hidden h-44 w-full lg:block" fill="none">
              {services.map((s, i) => (
                <path key={s.slug} d={wire(i)} stroke="currentColor" strokeOpacity=".2" vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
              ))}
              {services.map((s, i) => (
                <path
                  key={s.slug}
                  d={wire(i)}
                  pathLength="100"
                  className="wire-pulse"
                  style={{ animationDelay: `${i * -1.3}s` }}
                  stroke="currentColor"
                  strokeOpacity={i === active ? 0 : 0.75}
                  strokeWidth="1.5"
                />
              ))}
              <path d={wire(active)} stroke="currentColor" vectorEffect="non-scaling-stroke" strokeWidth="2.5" />
            </svg>

            <div className="mx-auto mt-4 max-w-2xl rounded-[1.6rem] border border-fg/14 bg-linear-to-b from-fg/10 to-fg/3 light:from-fg/5 light:to-fg/1 p-6 sm:p-8 lg:mt-0" aria-live="polite">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-md">
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{current.title}</h3>
                  <p className="mt-2 min-h-[4.5rem] text-fg/65">{current.short}</p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <p className="text-sm text-fg/55">À partir de</p>
                  <p className="text-3xl font-semibold tracking-[-0.04em] whitespace-nowrap">
                    {formatPrice(current.priceFrom)}
                    <span className="text-base font-normal tracking-normal text-fg/55">{current.priceSuffix}</span>
                  </p>
                  <p className="text-sm text-fg/55">{current.duration}</p>
                </div>
              </div>
              <Link href={`/services/${current.slug}`} className="mt-5 inline-flex h-11 items-center gap-2 font-medium underline decoration-fg/30 underline-offset-4 hover:decoration-fg">
                Voir ce service <ArrowUpRight />
              </Link>
            </div>
          </div>
        </Reveal>
      </Wrap>
    </section>
  );
}
