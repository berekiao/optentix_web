"use client";

import { useState } from "react";
import type { Plan } from "@/lib/content";
import { formatPrice } from "@/lib/site";
import { Arrow, ButtonLink } from "./ui";

const accents = ["bg-sky", "bg-ink", "bg-pink"];

export function Pricing({ plans }: { plans: Plan[] }) {
  const [monthly, setMonthly] = useState(false);

  return (
    <div>
      <div className="flex justify-center">
        <div role="group" aria-label="Mode de paiement" className="inline-flex rounded-full bg-white p-1.5 text-[15px]">
          <ToggleButton active={!monthly} onClick={() => setMonthly(false)}>
            Paiement unique
          </ToggleButton>
          <ToggleButton active={monthly} onClick={() => setMonthly(true)}>
            Mensualisé
            <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-xs font-bold text-ink">12 mois</span>
          </ToggleButton>
        </div>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {plans.map((plan, i) => {
          const dark = plan.featured;
          return (
            <article
              key={plan.name}
              className={`relative flex flex-col overflow-hidden rounded-[1.5rem] p-8 ${dark ? "bg-ink text-white" : "bg-white"}`}
            >
              <div className="flex items-center justify-between">
                <span className={`size-3 rounded-full ${dark ? "bg-lime" : accents[i]}`} />
                {plan.featured && (
                  <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">Le plus choisi</span>
                )}
              </div>
              <h3 className="display mt-8 text-5xl">{plan.name}</h3>
              <p className={`mt-3 ${dark ? "text-white/65" : "text-muted"}`}>{plan.tagline}</p>

              <p className="mt-10 flex items-baseline gap-2">
                <span className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>dès</span>
                <span className="display text-6xl whitespace-nowrap tabular-nums sm:text-7xl">{formatPrice(monthly ? plan.monthly : plan.oneOff)}</span>
                {monthly && <span className={`text-sm ${dark ? "text-white/60" : "text-muted"}`}>/mois</span>}
              </p>
              <p className={`mt-3 font-mono text-xs tracking-wider uppercase ${dark ? "text-lime" : "text-ink/60"}`}>
                {plan.timeline}
              </p>

              <ul className={`mt-8 flex-1 space-y-3 border-t pt-8 ${dark ? "border-white/10" : "border-line"}`}>
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check className={dark ? "text-lime" : "text-ink"} />
                    {f}
                  </li>
                ))}
              </ul>

              <ButtonLink href="/contact" variant={dark ? "light" : "dark"} className="mt-10 w-full">
                Demander un devis <Arrow />
              </ButtonLink>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function ToggleButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center rounded-full px-4 py-2.5 font-semibold whitespace-nowrap transition-colors sm:px-5 ${
        active ? "bg-ink text-white" : "text-muted hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`mt-1 size-4 shrink-0 ${className}`}>
      <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
