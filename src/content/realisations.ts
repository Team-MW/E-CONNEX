import { BLUR } from "./blur";

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  tag: string;
  group: "eclairage" | "tableaux" | "exterieur";
  /** Aperçu flou pendant le chargement (ajouté automatiquement) */
  blur?: string;
};

const R = "/images/realisations";

export const PHOTOS: Photo[] = [
  { src: `${R}/salon-niches-eclairees.webp`, width: 1600, height: 1200, title: "Mur TV et niches éclairées", tag: "Éclairage", group: "eclairage", alt: "Mur de salon avec niches éclairées par spots et deux suspensions LED" },
  { src: `${R}/meuble-tv-niches.webp`, width: 1024, height: 768, title: "Meuble TV et niches", tag: "Éclairage", group: "eclairage", alt: "Meuble TV avec niches éclairées par LED" },
  { src: `${R}/profile-led-encastre.webp`, width: 1200, height: 1600, title: "Profilés LED encastrés", tag: "Éclairage", group: "eclairage", alt: "Deux lignes de lumière LED encastrées qui courent du mur au plafond" },
  { src: `${R}/couloir-balisage-led.webp`, width: 1200, height: 1600, title: "Balisage de couloir", tag: "Éclairage", group: "eclairage", alt: "Couloir éclairé par des spots de balisage encastrés en bas de mur" },
  { src: `${R}/tableau-electrique-repere.webp`, width: 1200, height: 1600, title: "Tableau repéré pièce par pièce", tag: "Tableau", group: "tableaux", alt: "Tableau électrique avec chaque disjoncteur étiqueté par pièce" },
  { src: `${R}/tableau-electrique-gestion-energie.webp`, width: 1200, height: 1600, title: "Tableau avec gestion d’énergie", tag: "Tableau", group: "tableaux", alt: "Tableau électrique avec interrupteurs différentiels 30 mA et module de gestion d’énergie" },
  { src: `${R}/tableau-electrique-maison-neuve.webp`, width: 1200, height: 1600, title: "Tableau de maison neuve", tag: "Tableau", group: "tableaux", alt: "Tableau électrique de maison neuve, rangées de disjoncteurs étiquetés" },
  { src: `${R}/trappe-de-visite.webp`, width: 1200, height: 1600, title: "Trappe de visite", tag: "Finitions", group: "tableaux", alt: "Trappe de visite au plafond pour accéder aux alimentations LED" },
  { src: `${R}/facade-eclairage-nuit.webp`, width: 1600, height: 1198, title: "Façade de maison neuve, côté garage", tag: "Extérieur", group: "exterieur", alt: "Façade de maison neuve éclairée de nuit par des spots en sous-face de toit" },
  { src: `${R}/maison-neuve-eclairage-exterieur.webp`, width: 1517, height: 1342, title: "Spots en sous-face de toit", tag: "Extérieur", group: "exterieur", alt: "Maison neuve de nuit éclairée par des spots en sous-face de toit" },
  { src: `${R}/boutique-eclairage.webp`, width: 900, height: 1600, title: "Boutique : spots, rubans LED, étagères", tag: "Commerce", group: "exterieur", alt: "Boutique éclairée par spots encastrés, rubans LED et étagères lumineuses" },
];

export function photo(file: string) {
  return PHOTOS.find((p) => p.src.endsWith(`/${file}.webp`))!;
}

export type BeforeAfter = {
  id: string;
  /** Libellé court (mono) */
  kind: string;
  title: string;
  /** État de départ */
  from: string;
  /** Résultat */
  to: string;
  /** Ce qui a été fait (page Réalisations) */
  text: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
  /** Position initiale du curseur, 0–100 */
  start?: number;
  /** object-position */
  focus?: string;
  /** Slug du service lié */
  service?: string;
  // À compléter par le dirigeant — affiché seulement si renseigné :
  commune?: string;
  annee?: string;
  /** Aperçus flous (ajoutés automatiquement) */
  beforeBlur?: string;
  afterBlur?: string;
};

export const BEFORE_AFTER: BeforeAfter[] = [
  {
    id: "boutique",
    kind: "Commerce",
    title: "Boutique de parfums",
    from: "Local vide, néons au plafond, rayonnages démontés au sol",
    to: "Spots, rubans LED, étagères éclairées et suspension, sur des circuits séparés par zone",
    text: "Dépose des néons, création des circuits d’éclairage par zone, spots, rubans LED et étagères lumineuses.",
    before: `${R}/ab-boutique-avant.webp`,
    after: `${R}/ab-boutique-apres.webp`,
    beforeAlt: "Avant : local commercial vide avec néons et rayonnages démontés au sol",
    afterAlt: "Après : même local devenu une boutique avec spots, rubans LED, suspension et étagères éclairées",
    width: 848,
    height: 1200,
    service: "eclairage-led-toulouse",
  },
  {
    id: "boutique2",
    kind: "Commerce",
    title: "Boutique, côté vitrines",
    from: "Pièce vide, mur nu, carrelage en damier",
    to: "Niches éclairées, étagères à LED et spots encastrés",
    text: "La même boutique, côté présentation : niches éclairées, étagères à LED et spots encastrés.",
    before: `${R}/ab-boutique2-avant.webp`,
    after: `${R}/ab-boutique2-apres.webp`,
    beforeAlt: "Avant : pièce vide avec un mur blanc et un carrelage en damier",
    afterAlt: "Après : même pièce aménagée avec niches éclairées, étagères à LED et spots encastrés",
    width: 600,
    height: 750,
    service: "eclairage-led-toulouse",
  },
  {
    id: "fils",
    kind: "Câblage",
    title: "Derrière la cloison",
    from: "Fils en vrac dans l’ouverture",
    to: "Fils regroupés par circuit et repérés",
    text: "Des conducteurs emmêlés à un câblage regroupé, rangé et repéré avant de refermer.",
    before: `${R}/ab-fils-avant.webp`,
    after: `${R}/ab-fils-apres.webp`,
    beforeAlt: "Avant : fils électriques emmêlés sortant d’une ouverture de cloison",
    afterAlt: "Après : mêmes fils regroupés par couleur, rangés et repérés",
    width: 900,
    height: 1200,
    service: "renovation-electrique-toulouse",
  },
  {
    id: "led",
    kind: "Éclairage",
    title: "Profilés LED encastrés",
    from: "Saignées ouvertes dans le placo",
    to: "Deux lignes de lumière, du mur au plafond",
    text: "Saignées dans le placo, pose des profilés aluminium, puis finitions et mise en lumière.",
    before: `${R}/ab-led-avant.webp`,
    after: `${R}/ab-led-apres.webp`,
    beforeAlt: "Avant : saignées ouvertes dans le mur et le plafond avant la pose des profilés LED",
    afterAlt: "Après : mêmes murs terminés, avec deux lignes de lumière LED encastrées",
    width: 869,
    height: 1200,
    service: "eclairage-led-toulouse",
  },
  {
    id: "tableau",
    kind: "Tableau",
    title: "Tableau neuf",
    from: "Circuits en attente, sortis du mur",
    to: "Tableau posé et raccordé au même endroit",
    text: "Arrivée des circuits, puis tableau posé et raccordé au même emplacement.",
    before: `${R}/ab-tableau-avant.webp`,
    after: `${R}/ab-tableau-apres.webp`,
    beforeAlt: "Avant : câbles des circuits sortant du mur avant la pose du tableau",
    afterAlt: "Après : tableau électrique neuf posé et raccordé au même endroit",
    width: 1102,
    height: 1200,
    start: 42,
    focus: "40% 45%",
    service: "tableau-electrique-toulouse",
  },
];

// Aperçus flous générés (src/content/blur.ts)
for (const p of PHOTOS) p.blur = BLUR[p.src];
for (const b of BEFORE_AFTER) {
  b.beforeBlur = BLUR[b.before];
  b.afterBlur = BLUR[b.after];
}
