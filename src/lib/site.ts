export const SITE = {
  name: "E-CONNEX",
  legalName: "E-CONNEX (EI)",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://e-connex.fr",
  phone: "07 60 78 14 16",
  phoneHref: "tel:+33760781416",
  phoneIntl: "+33760781416",
  email: "contact@e-connex.fr",
  address: {
    street: "52 rue de la Plaine",
    postalCode: "31150",
    city: "Gratentour",
    region: "Occitanie",
    country: "FR",
  },
  geo: { lat: 43.7225, lng: 1.4325 },
  siret: "904 133 063 00019",
  rcs: "RCS Toulouse 904 133 063",
  owner: "Kiyim Karim",
  founded: "2021-10",
  experienceSince: 2016,
  googleReviewUrl: "https://g.page/r/CTxIqhIyePI1EBM/review",
  hours: [
    { days: "Lundi – jeudi", value: "8h30 – 18h30" },
    { days: "Vendredi", value: "8h30 – 16h00" },
    { days: "Samedi, dimanche", value: "Fermé" },
  ],
  hoursSchema: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:30", closes: "18:30" },
    { days: ["Friday"], opens: "08:30", closes: "16:00" },
  ],
} as const;

export const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/realisations/", label: "Réalisations" },
  { href: "/zones-intervention/", label: "Zones d'intervention" },
  { href: "/a-propos/", label: "L'entreprise" },
  { href: "/conseils/", label: "Conseils" },
  { href: "/faq/", label: "FAQ" },
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, SITE.url).toString();
}
