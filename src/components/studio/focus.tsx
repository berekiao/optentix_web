"use client";

import { nbsp } from "@/lib/text";
import { useEffect, useRef, type CSSProperties, type ElementType } from "react";

export function Focus({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Au-dessus de la ligne de flottaison : animation CSS pure, sans attendre le JavaScript. */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current!;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("focus-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return (
    <Tag ref={ref} className={className} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {nbsp(text).split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className={`inline-block ${immediate ? "focus-now" : "focus-word"}`} style={{ "--i": i } as CSSProperties}>
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
