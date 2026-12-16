/** Rubrique de navigation correspondant à une URL (les pages services et villes sont à la racine). */
export function currentSection(pathname: string, sections: { services: string[]; cities: string[] }) {
  const slug = pathname.replace(/^\/|\/$/g, "");
  if (sections.services.includes(slug)) return "/services/";
  if (sections.cities.includes(slug)) return "/zones-intervention/";
  const first = pathname.split("/")[1];
  return first ? `/${first}/` : "/";
}

export type NavSections = { services: string[]; cities: string[] };
