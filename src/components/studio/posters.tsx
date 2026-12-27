/* Visuels de démonstration dessinés en SVG : à remplacer par de vraies captures. */

export function Bottle({ id, x, y, s = 1, tone = "amber" }: { id: string; x: number; y: number; s?: number; tone?: "amber" | "cream" | "rose" }) {
  const [dark, mid, light] = {
    amber: ["#5c260f", "#a94f1f", "#e79a5a"],
    cream: ["#c9a98e", "#f2dfcc", "#fffaf3"],
    rose: ["#a3503f", "#dd8f7b", "#fbd0c2"],
  }[tone];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" stopColor={dark} />
          <stop offset=".22" stopColor={light} />
          <stop offset=".42" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`${id}-c`} x1="0" x2="1">
          <stop offset="0" stopColor="#1c1210" />
          <stop offset=".3" stopColor="#6e5a52" />
          <stop offset=".5" stopColor="#2a1c18" />
          <stop offset="1" stopColor="#120b09" />
        </linearGradient>
      </defs>
      <path d="M52 176 L190 206 L150 222 L-38 190 Z" fill="#7a2f16" opacity=".28" />
      <rect x="-13" y="-62" width="26" height="40" rx="12" fill={`url(#${id}-c)`} />
      <rect x="-20" y="-30" width="40" height="34" rx="4" fill={`url(#${id}-c)`} />
      <path d="M-22 4 H22 C22 22 56 22 56 52 V172 Q56 190 38 190 H-38 Q-56 190 -56 172 V52 C-56 22 -22 22 -22 4 Z" fill={`url(#${id}-g)`} />
      <path d="M-46 54 V170" stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" />
      <rect x="-56" y="76" width="112" height="84" fill="#fff6ec" />
      <text x="0" y="116" textAnchor="middle" fontFamily="Georgia, serif" fontSize="30" fill="#5a2414">Lumi</text>
      <text x="0" y="138" textAnchor="middle" fontSize="8.5" fill="#5a2414" opacity=".75">huile visage · 30 ml</text>
    </g>
  );
}

export function LumiPoster() {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="lp-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd9c2" />
          <stop offset="1" stopColor="#ec9a78" />
        </linearGradient>
        <linearGradient id="lp-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e07d57" />
          <stop offset="1" stopColor="#c25a37" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#lp-wall)" />
      <path d="M92 330 V176 a108 108 0 0 1 216 0 V330 Z" fill="url(#lp-arch)" />
      <circle cx="288" cy="104" r="34" fill="#fff1df" />
      <rect y="318" width="400" height="82" fill="#f8c7ab" />
      <rect y="318" width="400" height="3" fill="#ffe7d6" />
      <path d="M330 330 C300 260 330 200 372 160 C392 220 384 290 330 330Z" fill="#7d3a22" />
      <path d="M330 330 C352 270 360 220 372 160" stroke="#c2714f" strokeWidth="2.5" fill="none" />
      <path d="M326 332 C290 300 284 262 292 232 C322 252 338 294 326 332Z" fill="#96492c" />
      <Bottle id="lp" x={200} y={148} />
    </svg>
  );
}

export function AgriPoster({ word = true }: { word?: boolean }) {
  const rows = Array.from({ length: 15 }, (_, i) => i - 7);
  return (
    <svg viewBox="0 0 480 340" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      <defs>
        <linearGradient id="ap-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4aa3d8" />
          <stop offset="1" stopColor="#fbe7a8" />
        </linearGradient>
        <linearGradient id="ap-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a5c63b" />
          <stop offset="1" stopColor="#2f5a12" />
        </linearGradient>
        <clipPath id="ap-clip">
          <path d="M0 214 Q240 176 480 214 V340 H0Z" />
        </clipPath>
      </defs>
      <rect width="480" height="340" fill="url(#ap-sky)" />
      <circle cx="368" cy="92" r="32" fill="#fffbe2" />
      <path d="M0 186 Q90 126 190 166 T400 146 T480 164 V260 H0Z" fill="#7fae8a" />
      {word && (
        <text x="240" y="194" textAnchor="middle" className="display" fontSize="96" fill="#fffbe9" textLength="236" lengthAdjust="spacingAndGlyphs">AGRI</text>
      )}
      <path d="M0 196 Q130 160 260 190 T480 178 V280 H0Z" fill="#5b9340" />
      <path d="M0 214 Q240 176 480 214 V340 H0Z" fill="url(#ap-field)" />
      <g clipPath="url(#ap-clip)" stroke="#d7ea7a" strokeOpacity=".55">
        {rows.map((r) => (
          <path key={r} d={`M${240 + r * 14} 190 L${240 + r * 82} 344`} strokeWidth={2 + Math.abs(r) * 0.25} />
        ))}
      </g>
      <g transform="translate(118 178)">
        <rect x="0" y="0" width="50" height="26" rx="2" fill="#fff" />
        <rect x="0" y="0" width="50" height="8" fill="#ff7a3d" />
        <path d="M50 8 h15 l9 11 v7 h-24z" fill="#ff7a3d" />
        <path d="M54 11 h9 l6 8 h-15z" fill="#15384a" />
        <circle cx="14" cy="28" r="6.5" fill="#1d1d1d" />
        <circle cx="60" cy="28" r="6.5" fill="#1d1d1d" />
      </g>
    </svg>
  );
}

export const ROUTE = "M46 470 L46 372 L150 330 L150 214 L236 180 L236 92";

export function RouteMap({ dark = false, id }: { dark?: boolean; id: string }) {
  const land = dark ? "#12152b" : "#e8ebfb";
  const block = dark ? "#1b2040" : "#f7f8ff";
  const road = dark ? "#2c3364" : "#ffffff";
  const water = dark ? "#0d2a52" : "#b7cbff";
  const line = dark ? "#8fa0ff" : "#3a46e0";
  return (
    <svg viewBox="0 0 300 540" preserveAspectRatio="xMidYMid slice" className="size-full" aria-hidden="true">
      <rect width="300" height="540" fill={land} />
      <path d="M300 250 C240 270 250 330 200 360 S180 460 220 540 H300Z" fill={water} />
      {[
        [60, 20, 76, 50], [60, 84, 76, 104], [164, 20, 58, 62], [60, 236, 76, 78], [0, 84, 32, 90], [0, 210, 32, 130],
        [164, 230, 60, 60], [250, 20, 50, 120], [250, 160, 50, 70], [60, 388, 90, 60], [60, 462, 90, 78],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="7" fill={block} />
      ))}
      <g stroke={road} strokeWidth="13" fill="none" strokeLinejoin="round">
        <path d="M46 0 V540 M150 0 V540 M236 0 V260" />
        <path d="M0 76 L300 76 M0 372 L150 330 L300 270 M0 200 L236 200 L300 150" />
      </g>
      <path d={ROUTE} stroke={line} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={ROUTE} pathLength="100" className="route-dash" stroke="#fff" strokeWidth="11" fill="none" strokeLinecap="round" />
      <circle cx="46" cy="470" r="11" fill="#fff" stroke={line} strokeWidth="6" />
      <g transform="translate(236 92)">
        <path d="M0 0 C-26 -28 -20 -56 0 -56 S26 -28 0 0Z" fill={line} id={`${id}-pin`} />
        <circle cy="-36" r="8" fill="#fff" />
      </g>
    </svg>
  );
}

export function TransLogPoster() {
  return (
    <div className="@container relative size-full" aria-hidden="true">
      <RouteMap id="tp" />
      <div className="absolute inset-x-[6%] top-[5%] rounded-[4.5cqw] bg-white p-[5cqw] text-[#1c2470] shadow-[0_2cqw_8cqw_rgb(28_36_112/0.22)]">
        <div className="flex items-center justify-between text-[4.6cqw]">
          <span className="font-semibold">Colis TL-4821</span>
          <span className="rounded-full bg-[#d4f86a] px-[3cqw] py-[1cqw] text-[4cqw] font-semibold text-black">En route</span>
        </div>
        <p className="mt-[3cqw] text-[10cqw] leading-none font-semibold tracking-[-0.05em]">14 h 20</p>
        <p className="mt-[2cqw] text-[4.6cqw] opacity-60">Arrivée estimée, à 3 arrêts d&apos;ici</p>
      </div>
    </div>
  );
}
