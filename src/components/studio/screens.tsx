/* Interfaces de démonstration (données fictives) : à remplacer par de vraies captures. */
import type { ReactNode } from "react";
import { AgriPoster, Bottle, RouteMap } from "./posters";

function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`absolute aspect-[9/19] ${className}`}>
      <div className="@container size-full rounded-[14%/6.6%] bg-[#0b0b0d] p-[3.2%] shadow-[0_30px_70px_-20px_rgb(0_0_0/0.55),inset_0_0_0_1px_rgb(255_255_255/0.22)]">
        <div className="relative size-full overflow-hidden rounded-[11.5%/5.3%] bg-white text-[4.6cqw] leading-tight text-black">
          <div className="absolute top-[2.6cqw] left-1/2 z-10 h-[7cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-black" />
          <div className="flex justify-between px-[8cqw] pt-[4cqw] text-[4cqw] font-semibold">
            <span>9:41</span>
            <span>5G</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export function KoraScreen() {
  const slots = ["9 h 00", "9 h 30", "10 h 30", "11 h 00", "14 h 00", "15 h 30", "16 h 00", "17 h 30"];
  return (
    <div className="relative size-full bg-[radial-gradient(110%_90%_at_20%_0%,#d9fbee,#58c7a0)]" aria-hidden="true">
      <Phone className="top-[9%] left-[9%] w-[41%] -rotate-3">
        <div className="px-[6cqw] pt-[10cqw]">
          <p className="opacity-55">Bonjour Awa,</p>
          <p className="mt-[1cqw] text-[8cqw] leading-[1.05] font-semibold tracking-[-0.04em]">Comment allez-vous&nbsp;?</p>
          <div className="mt-[6cqw] rounded-[5cqw] bg-[#0b4a3a] p-[5cqw] text-white">
            <p className="text-[4cqw] opacity-70">Prochain rendez-vous</p>
            <p className="mt-[2cqw] text-[6.4cqw] font-semibold tracking-tight">Jeudi, 10 h 30</p>
            <p className="mt-[1cqw] opacity-80">Cardiologie · Clinique Est</p>
            <div className="mt-[4cqw] flex gap-[2cqw] text-[4cqw] font-semibold">
              <span className="rounded-full bg-[#d4f86a] px-[4cqw] py-[2cqw] text-black">Itinéraire</span>
              <span className="rounded-full bg-white/15 px-[4cqw] py-[2cqw]">Déplacer</span>
            </div>
          </div>
          <p className="mt-[6cqw] font-semibold">Prendre rendez-vous</p>
          <div className="mt-[3cqw] grid grid-cols-2 gap-[2.5cqw]">
            {[["Généraliste", "#d9fbee"], ["Pédiatrie", "#ffe4cf"], ["Dentiste", "#dfe6ff"], ["Laboratoire", "#ffdff3"]].map(([label, color]) => (
              <span key={label} className="flex h-[19cqw] items-end rounded-[4cqw] p-[3cqw] text-[4.2cqw] font-medium" style={{ background: color }}>
                {label}
              </span>
            ))}
          </div>
          <p className="mt-[6cqw] font-semibold">Vos documents</p>
          {["Ordonnance du 2 mars", "Résultats d'analyse", "Certificat médical"].map((doc) => (
            <p key={doc} className="flex items-center gap-[3cqw] border-b border-black/8 py-[3.4cqw]">
              <span className="size-[7cqw] rounded-[2cqw] bg-[#d9fbee]" />
              {doc}
            </p>
          ))}
        </div>
      </Phone>
      <Phone className="top-[20%] right-[8%] w-[41%] rotate-3">
        <div className="px-[6cqw] pt-[10cqw]">
          <div className="flex items-center gap-[3cqw]">
            <span className="grid size-[14cqw] place-items-center rounded-full bg-[#0b4a3a] font-semibold text-white">MD</span>
            <span>
              <span className="block font-semibold">Dr M. Diallo</span>
              <span className="opacity-55">Cardiologue</span>
            </span>
          </div>
          <p className="mt-[6cqw] text-[6.4cqw] font-semibold tracking-[-0.03em]">Choisir un créneau</p>
          <div className="mt-[4cqw] flex justify-between text-center text-[4cqw]">
            {["L 12", "M 13", "M 14", "J 15", "V 16"].map((day) => {
              const [d, n] = day.split(" ");
              return (
                <span key={day} className={`w-[15cqw] rounded-[4cqw] py-[3cqw] ${n === "15" ? "bg-[#0b4a3a] text-white" : "bg-black/5"}`}>
                  <span className="block opacity-60">{d}</span>
                  <span className="text-[5cqw] font-semibold">{n}</span>
                </span>
              );
            })}
          </div>
          <div className="mt-[4cqw] grid grid-cols-2 gap-[2.5cqw] text-center font-medium">
            {slots.map((slot) => (
              <span key={slot} className={`rounded-[3.5cqw] py-[3.6cqw] ${slot === "10 h 30" ? "bg-[#d4f86a]" : "border border-black/12"}`}>
                {slot}
              </span>
            ))}
          </div>
          <p className="mt-[5cqw] rounded-full bg-black py-[4cqw] text-center font-semibold text-white">Confirmer jeudi 10 h 30</p>
        </div>
      </Phone>
    </div>
  );
}

export function LumiScreen() {
  return (
    <div className="@container relative size-full overflow-hidden bg-[#fbe6d8] text-[#5a2414]" aria-hidden="true">
      <div className="flex items-center justify-between px-[4cqw] pt-[2.6cqw] text-[1.7cqw]">
        <span className="font-serif text-[3.2cqw]">Maison Lumi</span>
        <span className="flex gap-[3cqw]">
          <span>Visage</span>
          <span>Corps</span>
          <span>Rituels</span>
        </span>
        <span className="rounded-full bg-[#5a2414] px-[2cqw] py-[0.9cqw] text-white">Panier (2)</span>
      </div>
      <div className="relative z-10 mt-[5cqw] ml-[4cqw] w-[46cqw]">
        <p className="font-serif text-[7.6cqw] leading-[0.95] tracking-[-0.03em]">La peau, tout simplement.</p>
        <p className="mt-[2cqw] w-[34cqw] text-[1.9cqw] leading-snug opacity-75">Des huiles pressées à froid, préparées en petites séries et livrées chez vous.</p>
        <span className="mt-[2.6cqw] inline-block rounded-full bg-[#c25a37] px-[3cqw] py-[1.4cqw] text-[1.9cqw] font-medium text-white">Commander, 28 €</span>
      </div>
      <svg viewBox="0 0 560 420" className="absolute right-0 bottom-0 h-full" preserveAspectRatio="xMaxYMax meet">
        <circle cx="370" cy="236" r="178" fill="#ec9a78" />
        <rect x="150" y="352" width="410" height="68" fill="#d9734c" />
        <rect x="196" y="318" width="126" height="40" rx="3" fill="#f6c3a8" />
        <rect x="420" y="330" width="116" height="30" rx="3" fill="#f6c3a8" />
        <Bottle id="ls1" x={370} y={168} s={0.98} />
        <Bottle id="ls2" x={258} y={208} s={0.58} tone="rose" />
        <Bottle id="ls3" x={478} y={220} s={0.58} tone="cream" />
      </svg>
    </div>
  );
}

export function TransLogScreen() {
  const rows = [
    ["TL-4821", "Port → Dépôt nord", "En route", "#d4f86a"],
    ["TL-4818", "Aéroport → Centre", "Livré", "#c6dbff"],
    ["TL-4815", "Dépôt nord → Gare", "Livré", "#c6dbff"],
    ["TL-4809", "Port → Zone sud", "À charger", "#ffb8fc"],
    ["TL-4802", "Centre → Marché", "Livré", "#c6dbff"],
    ["TL-4797", "Gare → Dépôt sud", "En route", "#d4f86a"],
    ["TL-4790", "Zone sud → Port", "Livré", "#c6dbff"],
    ["TL-4786", "Centre → Aéroport", "Livré", "#c6dbff"],
  ];
  return (
    <div className="@container relative size-full overflow-hidden bg-[linear-gradient(150deg,#3340c9,#0b0f35)]" aria-hidden="true">
      <div className="absolute top-[7cqw] left-[6cqw] flex h-[62cqw] w-[100cqw] overflow-hidden rounded-[1.6cqw] bg-[#0d1024] text-[1.5cqw] text-white shadow-[0_4cqw_9cqw_rgb(0_0_0/0.5),inset_0_0_0_1px_rgb(255_255_255/0.14)]">
        <div className="w-[17cqw] shrink-0 border-r border-white/8 p-[2cqw]">
          <p className="text-[2cqw] font-semibold tracking-tight">TransLog</p>
          <div className="mt-[3cqw] space-y-[0.6cqw]">
            {["Expéditions", "Tournées", "Clients", "Factures", "Rapports"].map((item, i) => (
              <p key={item} className={`rounded-[0.8cqw] px-[1.2cqw] py-[1cqw] ${i === 0 ? "bg-white/12" : "opacity-55"}`}>
                {item}
              </p>
            ))}
          </div>
        </div>
        <div className="w-[43cqw] shrink-0 p-[2.4cqw]">
          <p className="text-[3cqw] font-semibold tracking-[-0.03em]">Expéditions du jour</p>
          <div className="mt-[2cqw] grid grid-cols-3 gap-[1cqw]">
            {[["En route", "38"], ["Livrées", "124"], ["À charger", "17"]].map(([label, n]) => (
              <div key={label} className="rounded-[1cqw] bg-white/7 p-[1.3cqw]">
                <p className="opacity-55">{label}</p>
                <p className="mt-[0.4cqw] text-[3.2cqw] leading-none font-semibold tracking-[-0.04em]">{n}</p>
              </div>
            ))}
          </div>
          <div className="mt-[1.8cqw]">
            {rows.map(([ref, path, status, color]) => (
              <div key={ref} className="flex items-center gap-[1.4cqw] border-b border-white/8 py-[1.25cqw] whitespace-nowrap">
                <span className="w-[7cqw] font-semibold">{ref}</span>
                <span className="flex-1 opacity-65">{path}</span>
                <span className="rounded-full px-[1.2cqw] py-[0.35cqw] text-[1.25cqw] font-semibold text-black" style={{ background: color }}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative w-[38cqw] shrink-0 border-l border-white/8">
          <RouteMap id="ts" dark />
        </div>
      </div>
    </div>
  );
}

export function AgriScreen() {
  const items = [
    ["Tomates", "24 kg", "#ff6a4d"],
    ["Ananas", "60 pièces", "#ffc83d"],
    ["Piments", "8 kg", "#e5322d"],
    ["Gombos", "15 kg", "#6fa82e"],
    ["Mangues", "40 kg", "#ff9a2e"],
    ["Avocats", "32 pièces", "#3f7d2b"],
  ];
  return (
    <div className="relative size-full overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0">
        <AgriPoster word={false} />
      </div>
      <Phone className="top-[12%] left-1/2 w-[46%] max-w-72 -translate-x-1/2">
        <div className="px-[6cqw] pt-[10cqw]">
          <p className="text-[8cqw] leading-none font-semibold tracking-[-0.04em]">Récolte du jour</p>
          <p className="mt-[4cqw] flex items-center gap-[2.5cqw] rounded-[4cqw] bg-[#34460a] px-[4cqw] py-[3cqw] text-[4.1cqw] text-white">
            <span className="size-[2.6cqw] shrink-0 rounded-full bg-[#d4f86a]" />
            Hors connexion : 3 commandes partiront au retour du réseau
          </p>
          <div className="mt-[4cqw]">
            {items.map(([name, qty, color], i) => (
              <div key={name} className="flex items-center gap-[4cqw] border-b border-black/8 py-[3.2cqw]">
                <span className="relative size-[14cqw] shrink-0 rounded-[4cqw]" style={{ background: `${color}2e` }}>
                  <span className="absolute inset-[24%] rounded-full" style={{ background: color }} />
                  <span className="absolute top-[14%] left-[46%] h-[16%] w-[10%] rounded bg-[#34460a]" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{name}</span>
                  <span className="opacity-55">{qty} disponibles</span>
                </span>
                <span className={`grid size-[9cqw] place-items-center rounded-full font-semibold ${i < 2 ? "bg-[#d4f86a]" : "bg-black/6"}`}>{i < 2 ? "✓" : "+"}</span>
              </div>
            ))}
          </div>
          <p className="mt-[5cqw] rounded-full bg-[#34460a] py-[4cqw] text-center font-semibold text-white">Commander</p>
        </div>
      </Phone>
    </div>
  );
}
