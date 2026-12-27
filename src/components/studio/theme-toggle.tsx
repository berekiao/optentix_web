"use client";

import { switchTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const theme = useTheme();
  const label = theme === "light" ? "Passer en mode sombre" : "Passer en mode clair";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        switchTheme(box.left + box.width / 2, box.top + box.height / 2);
      }}
      className="glass-pill grid size-12 shrink-0 place-items-center rounded-full text-fg transition-colors duration-300 hover:border-fg/35"
    >
      {/* L'icône dépend du CSS et non de l'état React : aucun clignotement au chargement. */}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
        <g className="light:hidden">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1" />
        </g>
        <path className="not-light:hidden" d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />
      </svg>
    </button>
  );
}
