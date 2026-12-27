"use client";

import { useState } from "react";
import { plans } from "@/lib/content";
import { formatPrice } from "@/lib/site";
import { Reveal } from "../motion";
import { GlassLink, PrimaryLink, SectionHead, Wrap } from "./ui";

export function StudioPricing() {
  const [monthly, setMonthly] = useState(false);

  return (
    <section id="tarifs" className="-scroll-mt-10 pt-32 sm:pt-44">
      <Wrap>
        <SectionHead title="Un prix fixe, connu avant de commencer">
          <div role="group" aria-label="Mode de paiement" className="glass-pill mt-3 inline-flex rounded-full p-1.5 text-[15px]">
            {[false, true].map((value) => (
              <button
                key={String(value)}
                type="button"
                aria-pressed={monthly === value}
                onClick={() => setMonthly(value)}
                className={`h-11 rounded-full px-5 font-medium transition-colors ${monthly === value ? "bg-fg text-canvas" : "text-fg/70 hover:text-fg"}`}
              >
                {value ? "Sur 12 mois" : "En une fois"}
              </button>
            ))}
          </div>
        </SectionHead>

        <Reveal className="mt-14">
          <div className="glass grid overflow-hidden rounded-[1.8rem] lg:grid-cols-3">
            {plans.map((plan, i) => {
              const Cta = plan.featured ? PrimaryLink : GlassLink;
              return (
                <article
                  key={plan.name}
                  className={`relative flex flex-col p-7 sm:p-9 ${i > 0 ? "border-t border-fg/10 lg:border-t-0 lg:border-l" : ""} ${
                    plan.featured ? "bg-[radial-gradient(90%_55%_at_50%_0%,rgb(198_219_255/0.2),transparent)]" : ""
                  }`}
                >
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">{plan.name}</h3>
                  <p className="mt-1 text-fg/60 lg:min-h-12">{plan.tagline}</p>
                  <p className="mt-8 text-5xl font-semibold tracking-[-0.055em] whitespace-nowrap tabular-nums sm:text-6xl">
                    {formatPrice(monthly ? plan.monthly : plan.oneOff)}
                    {monthly && <span className="text-lg font-normal tracking-normal text-fg/55"> / mois</span>}
                  </p>
                  <p className="mt-3 text-fg/60">{plan.timeline}</p>
                  <ul className="mt-8 mb-9 flex-1 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-fg/85">
                        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-1 size-4 shrink-0">
                          <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Cta href="/contact" className="self-start">
                    Demander un devis
                  </Cta>
                </article>
              );
            })}
          </div>
        </Reveal>
      </Wrap>
    </section>
  );
}
