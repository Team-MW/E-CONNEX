export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  tag: string;
};

const R = "/images/realisations";

export const PHOTOS: Photo[] = [
  { src: `${R}/salon-niches-eclairees.webp`, width: 1600, height: 1200, title: "Mur TV et niches éclairées", tag: "Éclairage", alt: "Mur de salon avec niches éclairées par spots et deux suspensions LED" },
  { src: `${R}/tableau-electrique-repere.webp`, width: 1200, height: 1600, title: "Tableau repéré pièce par pièce", tag: "Tableau", alt: "Tableau électrique avec chaque disjoncteur étiqueté par pièce" },
  { src: `${R}/facade-eclairage-nuit.webp`, width: 1600, height: 1198, title: "Façade de maison neuve", tag: "Extérieur", alt: "Façade de maison neuve éclairée de nuit par des spots en sous-face de toit" },
  { src: `${R}/profile-led-encastre.webp`, width: 1200, height: 1600, title: "Profilés LED encastrés", tag: "Éclairage", alt: "Deux lignes de lumière LED encastrées qui courent du mur au plafond" },
  { src: `${R}/boutique-eclairage.webp`, width: 900, height: 1600, title: "Éclairage de boutique", tag: "Commerce", alt: "Boutique éclairée par spots encastrés, rubans LED et étagères lumineuses" },
  { src: `${R}/tableau-electrique-gestion-energie.webp`, width: 1200, height: 1600, title: "Tableau avec gestion d'énergie", tag: "Tableau", alt: "Tableau électrique Legrand avec interrupteurs différentiels 30 mA et module de gestion d'énergie" },
  { src: `${R}/maison-neuve-eclairage-exterieur.webp`, width: 1517, height: 1342, title: "Éclairage extérieur, maison neuve", tag: "Extérieur", alt: "Maison neuve de nuit éclairée par des spots en sous-face de toit" },
  { src: `${R}/couloir-balisage-led.webp`, width: 1200, height: 1600, title: "Balisage de couloir", tag: "Éclairage", alt: "Couloir éclairé par des spots de balisage encastrés en bas de mur" },
  { src: `${R}/tableau-electrique-maison-neuve.webp`, width: 1200, height: 1600, title: "Tableau de maison neuve", tag: "Tableau", alt: "Tableau électrique Legrand de maison neuve, rangées de disjoncteurs étiquetés" },
  { src: `${R}/meuble-tv-niches.webp`, width: 1024, height: 768, title: "Meuble TV et niches", tag: "Éclairage", alt: "Meuble TV avec niches éclairées par LED" },
  { src: `${R}/trappe-de-visite.webp`, width: 1200, height: 1600, title: "Trappe de visite", tag: "Finitions", alt: "Trappe de visite au plafond pour accéder aux alimentations LED" },
];

export type BeforeAfter = {
  id: string;
  title: string;
  /** Résumé court « avant → après » */
  short: string;
  text: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
};

export const BEFORE_AFTER: BeforeAfter[] = [
  {
    id: "boutique",
    short: "Local brut → boutique éclairée",
    title: "Local commercial transformé en boutique",
    text: "Dépose des néons, création des circuits d'éclairage par zone, spots, rubans LED et étagères lumineuses.",
    before: `${R}/ab-boutique-avant.webp`,
    after: `${R}/ab-boutique-apres.webp`,
    beforeAlt: "Avant : local commercial vide avec néons et rayonnages démontés au sol",
    afterAlt: "Après : même local devenu une boutique avec spots, rubans LED, suspension et étagères éclairées",
    width: 848,
    height: 1200,
  },
  {
    id: "tableau",
    short: "Arrivée des circuits → tableau raccordé",
    title: "Pose d'un tableau neuf",
    text: "Arrivée des circuits, puis tableau posé, raccordé et repéré au même emplacement.",
    before: `${R}/ab-tableau-avant.webp`,
    after: `${R}/ab-tableau-apres.webp`,
    beforeAlt: "Avant : câbles des circuits sortant du mur avant la pose du tableau",
    afterAlt: "Après : tableau électrique neuf posé et raccordé au même endroit",
    width: 1102,
    height: 1200,
  },
  {
    id: "led",
    short: "Saignées ouvertes → lignes de lumière",
    title: "Lignes de lumière encastrées",
    text: "Saignées dans le placo, pose des profilés aluminium, puis finitions et mise en lumière.",
    before: `${R}/ab-led-avant.webp`,
    after: `${R}/ab-led-apres.webp`,
    beforeAlt: "Avant : saignées ouvertes dans le mur et le plafond avant la pose des profilés LED",
    afterAlt: "Après : mêmes murs terminés, avec deux lignes de lumière LED encastrées",
    width: 869,
    height: 1200,
  },
  {
    id: "boutique2",
    short: "Pièce vide → niches éclairées",
    title: "Niches et étagères lumineuses",
    text: "Une pièce vide transformée en espace de présentation avec niches éclairées et spots.",
    before: `${R}/ab-boutique2-avant.webp`,
    after: `${R}/ab-boutique2-apres.webp`,
    beforeAlt: "Avant : pièce vide avec un mur blanc et un carrelage en damier",
    afterAlt: "Après : même pièce aménagée avec niches éclairées, étagères à LED et spots encastrés",
    width: 600,
    height: 750,
  },
  {
    id: "fils",
    short: "Fils emmêlés → câblage repéré",
    title: "Le soin dans ce qui ne se voit pas",
    text: "Des conducteurs emmêlés à un câblage regroupé, rangé et repéré.",
    before: `${R}/ab-fils-avant.webp`,
    after: `${R}/ab-fils-apres.webp`,
    beforeAlt: "Avant : fils électriques emmêlés sortant d'une ouverture de cloison",
    afterAlt: "Après : mêmes fils regroupés par couleur, rangés et repérés",
    width: 900,
    height: 1200,
  },
];
