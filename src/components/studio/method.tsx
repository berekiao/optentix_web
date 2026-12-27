"use client";

import { useRef, useState } from "react";
import { steps } from "@/lib/content";
import { prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Focus } from "./focus";
import { IrisScene } from "./scenes-lazy";
import { Wrap } from "./ui";

export function StudioMethod() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion() || window.matchMedia("(max-height: 560px)").matches) {
        progress.current = 1;
        return;
      }
      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: ({ progress: p }) => {
          progress.current = Math.min(1, p * 1.12);
          setActive(Math.min(steps.length - 1, Math.floor(p * steps.length)));
        },
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} id="methode" className="relative mt-32 h-[340vh] calm:h-auto sm:mt-44">
      <div className="sticky top-0 flex min-h-svh items-center overflow-hidden calm:static">
        <Wrap className="grid items-center gap-x-10 pt-20 lg:grid-cols-[1fr_1.15fr] lg:pt-0">
          <div className="lg:pt-24 lg:pb-8">
            <Focus
              text="Votre idée devient nette en quatre étapes"
              className="max-w-[14ch] text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance max-lg:max-w-none"
            />
            <ol className="mt-5 lg:mt-10">
              {steps.map((step, i) => (
                <li key={step.number} aria-current={i === active ? "step" : undefined} className="border-t border-fg/12 py-2.5 lg:py-4">
                  <div className={`flex items-baseline justify-between gap-4 transition-opacity duration-500 ${i === active ? "" : "opacity-55 calm:opacity-100"}`}>
                    <h3 className="text-lg font-semibold tracking-[-0.03em] lg:text-xl">{step.title}</h3>
                    <span className="text-[15px] text-fg/75">{step.when}</span>
                  </div>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] calm:grid-rows-[1fr] calm:opacity-100 ${
                      i === active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <p className="overflow-hidden text-[15px] text-fg/65 lg:text-base">
                      <span className="block pt-2">{step.text}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <IrisScene progress={progress} className="h-[clamp(9rem,calc(100svh-34rem),42svh)] max-lg:-order-1 xl:-mr-16 lg:h-[min(46rem,92svh)]" />
        </Wrap>
      </div>
    </section>
  );
}
