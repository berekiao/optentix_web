export const site = {
  name: "Optentix",
  url: "https://www.optentix.com",
  tagline: "Studio de conception et de digitalisation web & mobile",
  description:
    "Optentix conçoit des sites web, des applications mobiles et des outils métiers qui font grandir votre activité. Design, développement et digitalisation, du premier atelier au lancement.",
  email: "contact@optentix.com",
  phone: "+00 00 00 00 00",
  phoneHref: "tel:+0000000000",
  location: "Sur site & 100 % à distance",
  availability: "2 créneaux disponibles en janvier",
  currency: "EUR",
  locale: "fr-FR",
  founder: {
    firstName: "Prénom",
    name: "Prénom Nom",
    role: "Fondateur & directeur produit",
    since: 2019,
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
  ],
} as const;

/** Lien Cal.com « utilisateur/evenement », sans https://cal.com/. Vide : le site renvoie vers la page Contact. */
export const calLink = (process.env.NEXT_PUBLIC_CAL_LINK ?? "").trim().replace(/^(https?:\/\/)?(app\.)?cal\.com\//, "").replace(/\/+$/, "");

export const bookingHref = calLink ? "/#rendez-vous" : "/contact";

export const nav = [
  { label: "Réalisations", href: "/realisations" },
  { label: "Services", href: "/#services" },
  { label: "Méthode", href: "/#methode" },
  { label: "Tarifs", href: "/#tarifs" },
  { label: "FAQ", href: "/#faq" },
] as const;

export function formatPrice(amount: number) {
  return new Intl.NumberFormat(site.locale, {
    style: "currency",
    currency: site.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
