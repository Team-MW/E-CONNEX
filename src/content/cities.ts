import type { Faq } from "./services";

export type Department = { code: string; name: string };

export const DEPARTMENTS: Department[] = [
  { code: "31", name: "Haute-Garonne" },
  { code: "82", name: "Tarn-et-Garonne" },
  { code: "81", name: "Tarn" },
  { code: "32", name: "Gers" },
  { code: "09", name: "Ariège" },
  { code: "11", name: "Aude" },
  { code: "65", name: "Hautes-Pyrénées" },
  { code: "64", name: "Pyrénées-Atlantiques" },
];

/**
 * proche : nord de l'agglomération toulousaine et métropole, dépannage possible.
 * region : chantiers planifiés (rénovation, tableau, borne, mise aux normes).
 */
export type Tier = "proche" | "region";

export type City = {
  slug: string;
  name: string;
  /** "à Toulouse", "au Fauga"… */
  prep: string;
  postalCode: string;
  dept: string;
  tier: Tier;
  /** Phrase d'accroche propre à la ville */
  lead: string;
  /** Paragraphe sur le bâti et les besoins locaux */
  local: string;
  areas?: string[];
  nearby: string[];
  /** Services mis en avant, dans l'ordre */
  focus: string[];
  faq?: Faq;
};

export const CITIES: City[] = [
  // ——— Toulouse et nord de l'agglomération ———
  {
    slug: "electricien-toulouse",
    name: "Toulouse",
    prep: "à Toulouse",
    postalCode: "31000",
    dept: "31",
    tier: "proche",
    lead: "Je suis installé à Gratentour, au nord de Toulouse. Je dépanne et je fais des travaux dans toute la ville : appartements, maisons toulousaines, commerces, parkings de copropriété.",
    local:
      "Dans les maisons toulousaines en brique et les immeubles anciens du centre, je trouve souvent des tableaux à fusibles, des prises sans terre et des circuits trop chargés. Les résidences des années 60-70 et les programmes récents, comme Borderouge ou Montaudran, demandent plutôt un tableau neuf ou une borne de recharge au parking.",
    areas: ["Capitole", "Saint-Cyprien", "Les Minimes", "Croix-Daurade", "Borderouge", "Jolimont", "Côte Pavée", "Rangueil", "Saint-Agne", "Lardenne", "Compans-Caffarelli", "Les Chalets"],
    nearby: ["Blagnac", "Balma", "L’Union", "Colomiers", "Aucamville", "Tournefeuille"],
    focus: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "depannage-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "borne-recharge-toulouse", "eclairage-led-toulouse"],
    faq: { q: "Intervenez-vous dans le centre-ville de Toulouse ?", a: "Oui. Pour le centre, j’organise le stationnement et l’accès au chantier à l’avance, surtout dans les rues piétonnes ou à accès réglementé." },
  },
  {
    slug: "electricien-gratentour",
    name: "Gratentour",
    prep: "à Gratentour",
    postalCode: "31150",
    dept: "31",
    tier: "proche",
    lead: "Mon atelier est rue de la Plaine, à Gratentour. C’est là que je suis le plus vite chez vous, pour une panne comme pour un devis.",
    local:
      "Des maisons des années 70 à 2000 et des constructions récentes. Les demandes que je traite le plus : tableau d’origine à remplacer, circuits à ajouter pour une cuisine ou une pompe à chaleur, éclairage extérieur, borne de recharge au garage.",
    nearby: ["Bruguières", "Castelginest", "Saint-Sauveur", "Lespinasse", "Fenouillet", "Saint-Alban"],
    focus: ["depannage-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse", "renovation-electrique-toulouse", "eclairage-led-toulouse", "domotique-toulouse"],
    faq: { q: "Pouvez-vous passer rapidement à Gratentour ?", a: "Je suis sur la commune : c’est là que je peux venir le plus vite, aux horaires d’ouverture du lundi au vendredi." },
  },
  {
    slug: "electricien-castelginest",
    name: "Castelginest",
    prep: "à Castelginest",
    postalCode: "31780",
    dept: "31",
    tier: "proche",
    lead: "Castelginest est juste à côté de Gratentour. Pour une panne, je passe aux heures d’ouverture. Pour un tableau des années 80 qui n’a plus de place, je viens voir et je chiffre sur place.",
    local:
      "Des lotissements des années 80 et 90, avec des installations d’origine qui marchent mais des tableaux pleins, sans place pour une cuisine refaite, une climatisation ou une borne de recharge.",
    nearby: ["Gratentour", "Saint-Alban", "Aucamville", "Fonbeauzard", "Bruguières", "Launaguet"],
    focus: ["tableau-electrique-toulouse", "depannage-electrique-toulouse", "borne-recharge-toulouse", "mise-aux-normes-electrique-toulouse", "eclairage-led-toulouse"],
  },
  {
    slug: "electricien-saint-alban",
    name: "Saint-Alban",
    prep: "à Saint-Alban",
    postalCode: "31140",
    dept: "31",
    tier: "proche",
    lead: "Saint-Alban est dans mon secteur de dépannage. J’y interviens pour des pannes, des mises en sécurité et des rénovations.",
    local:
      "Maisons de bourg, pavillons des années 70-80 et petits collectifs. Avant une vente ou une location, je corrige les anomalies relevées par le diagnostic ; dans les pavillons, je remplace des tableaux d’origine.",
    nearby: ["Castelginest", "Aucamville", "Fenouillet", "Fonbeauzard", "Gratentour"],
    focus: ["mise-aux-normes-electrique-toulouse", "depannage-electrique-toulouse", "tableau-electrique-toulouse", "renovation-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-bruguieres",
    name: "Bruguières",
    prep: "à Bruguières",
    postalCode: "31150",
    dept: "31",
    tier: "proche",
    lead: "Bruguières touche Gratentour. Je m’y déplace pour des pannes, des tableaux, des bornes et de l’éclairage.",
    local:
      "Des maisons des années 80-90 à mettre à niveau, et des maisons récentes à équiper : éclairage extérieur, domotique, borne de recharge. J’interviens aussi pour les artisans et commerces de la commune.",
    nearby: ["Gratentour", "Lespinasse", "Saint-Sauveur", "Castelginest", "Saint-Jory"],
    focus: ["depannage-electrique-toulouse", "borne-recharge-toulouse", "eclairage-led-toulouse", "tableau-electrique-toulouse", "domotique-toulouse"],
  },
  {
    slug: "electricien-fenouillet",
    name: "Fenouillet",
    prep: "à Fenouillet",
    postalCode: "31150",
    dept: "31",
    tier: "proche",
    lead: "À Fenouillet, je dépanne les particuliers et j’équipe les locaux professionnels, à quelques minutes de Gratentour.",
    local:
      "Côté maisons : tableaux à remplacer et mises en sécurité d’installations anciennes. Côté zone d’activités : éclairage de boutiques, circuits dédiés au matériel, mises en conformité de locaux.",
    nearby: ["Saint-Alban", "Lespinasse", "Aucamville", "Gagnac-sur-Garonne", "Gratentour"],
    focus: ["eclairage-led-toulouse", "depannage-electrique-toulouse", "tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-aucamville",
    name: "Aucamville",
    prep: "à Aucamville",
    postalCode: "31140",
    dept: "31",
    tier: "proche",
    lead: "Aux portes de Toulouse, Aucamville fait partie de mon secteur de dépannage et de travaux.",
    local:
      "Les maisons de faubourg de la route de Fronton ont souvent besoin d’une rénovation complète : pas de terre, circuits anciens. Les pavillons plus récents demandent surtout un tableau neuf et des circuits en plus.",
    nearby: ["Fonbeauzard", "Saint-Alban", "Launaguet", "Castelginest", "Toulouse"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "depannage-electrique-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "electricien-l-union",
    name: "L’Union",
    prep: "à L’Union",
    postalCode: "31240",
    dept: "31",
    tier: "proche",
    lead: "À L’Union, je dépanne, je rénove et j’installe des bornes, en maison comme en copropriété.",
    local:
      "Beaucoup de maisons des années 70 à 90 avec leur tableau d’origine, et des résidences avec parking où la borne de recharge se pose sur la place, avec un dossier pour le syndic.",
    nearby: ["Launaguet", "Saint-Jean", "Balma", "Rouffiac-Tolosan", "Toulouse"],
    focus: ["borne-recharge-toulouse", "tableau-electrique-toulouse", "renovation-electrique-toulouse", "depannage-electrique-toulouse"],
  },
  {
    slug: "electricien-fronton",
    name: "Fronton",
    prep: "à Fronton",
    postalCode: "31620",
    dept: "31",
    tier: "proche",
    lead: "Dans le Frontonnais, je travaille sur des maisons de village, des fermes rénovées et des maisons neuves.",
    local:
      "Bâtisses en brique et galets, corps de ferme devenus maisons : les rénovations sont souvent complètes. Avec plusieurs bâtiments à alimenter, il faut bien dimensionner les câbles sur la distance.",
    nearby: ["Villeneuve-lès-Bouloc", "Bouloc", "Castelnau-d’Estrétefonds", "Vacquiers", "Saint-Rustice"],
    focus: ["renovation-electrique-toulouse", "attestation-consuel-toulouse", "eclairage-led-toulouse", "borne-recharge-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "electricien-saint-jory",
    name: "Saint-Jory",
    prep: "à Saint-Jory",
    postalCode: "31790",
    dept: "31",
    tier: "proche",
    lead: "Au nord de Toulouse, entre Garonne et canal, Saint-Jory est dans mon secteur proche.",
    local:
      "Vieux bourg, pavillons et zones d’activités : je remplace des tableaux, je crée des circuits dédiés, j’éclaire des locaux et je mets en sécurité des installations anciennes.",
    nearby: ["Lespinasse", "Castelnau-d’Estrétefonds", "Bruguières", "Saint-Rustice", "Gratentour"],
    focus: ["tableau-electrique-toulouse", "depannage-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "eclairage-led-toulouse"],
  },
  {
    slug: "electricien-blagnac",
    name: "Blagnac",
    prep: "à Blagnac",
    postalCode: "31700",
    dept: "31",
    tier: "proche",
    lead: "À Blagnac, j’interviens pour les logements, les copropriétés et les locaux professionnels.",
    local:
      "Des installations de toutes les époques, du vieux Blagnac aux opérations récentes comme Andromède. En copropriété, les demandes portent souvent sur la borne en parking souterrain et la rénovation des parties communes.",
    nearby: ["Beauzelle", "Cornebarrieu", "Aussonne", "Colomiers", "Toulouse"],
    focus: ["borne-recharge-toulouse", "renovation-electrique-toulouse", "tableau-electrique-toulouse", "eclairage-led-toulouse", "domotique-toulouse"],
  },
  {
    slug: "electricien-colomiers",
    name: "Colomiers",
    prep: "à Colomiers",
    postalCode: "31770",
    dept: "31",
    tier: "proche",
    lead: "À l’ouest de Toulouse, je rénove, je mets aux normes et j’installe des bornes à Colomiers.",
    local:
      "Une grande partie de la ville date des années 60 et 70, avec des logements collectifs et des lotissements de cette époque. Ces installations d’origine gagnent à être mises en sécurité : tableau avec différentiels 30 mA, terre reprise, circuits en plus.",
    nearby: ["Pibrac", "Tournefeuille", "Cornebarrieu", "Brax", "Blagnac"],
    focus: ["mise-aux-normes-electrique-toulouse", "tableau-electrique-toulouse", "renovation-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-tournefeuille",
    name: "Tournefeuille",
    prep: "à Tournefeuille",
    postalCode: "31170",
    dept: "31",
    tier: "proche",
    lead: "À Tournefeuille, je travaille surtout dans les maisons individuelles : tableau, rénovation, éclairage, recharge.",
    local:
      "Des maisons des années 80-90 dont le tableau et certains circuits sont à reprendre, souvent au moment d’une cuisine refaite, d’une pompe à chaleur ou d’une voiture électrique.",
    nearby: ["Plaisance-du-Touch", "La Salvetat-Saint-Gilles", "Colomiers", "Cugnaux", "Toulouse"],
    focus: ["tableau-electrique-toulouse", "borne-recharge-toulouse", "renovation-electrique-toulouse", "eclairage-led-toulouse", "domotique-toulouse"],
  },
  {
    slug: "electricien-balma",
    name: "Balma",
    prep: "à Balma",
    postalCode: "31130",
    dept: "31",
    tier: "proche",
    lead: "À l’est de Toulouse, je travaille pour les particuliers et les copropriétés de Balma.",
    local:
      "Maisons anciennes, villas et résidences récentes, de Balma-Gramont à Vidailhan. J’y pose des bornes en copropriété, des éclairages intérieurs et je rénove les installations des maisons plus anciennes.",
    nearby: ["L’Union", "Quint-Fonsegrives", "Saint-Orens-de-Gameville", "Toulouse"],
    focus: ["borne-recharge-toulouse", "eclairage-led-toulouse", "renovation-electrique-toulouse", "domotique-toulouse"],
  },
  {
    slug: "electricien-muret",
    name: "Muret",
    prep: "à Muret",
    postalCode: "31600",
    dept: "31",
    tier: "region",
    lead: "À Muret, je viens pour des chantiers planifiés : rénovation, tableau, mise aux normes, bornes.",
    local:
      "Centre ancien, faubourgs et lotissements récents. J’y fais surtout des rénovations complètes, des remplacements de tableau, des bornes et des mises en sécurité avant vente.",
    nearby: ["Seysses", "Eaunes", "Roques", "Portet-sur-Garonne", "Labarthe-sur-Lèze"],
    focus: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "borne-recharge-toulouse"],
  },

  // ——— Occitanie et Béarn : chantiers planifiés ———
  {
    slug: "electricien-montauban",
    name: "Montauban",
    prep: "à Montauban",
    postalCode: "82000",
    dept: "82",
    tier: "region",
    lead: "Montauban est à environ 35 minutes de Gratentour par l’A62. J’y viens pour des chantiers préparés : visite, devis, puis des journées complètes sur place.",
    local:
      "Maisons en brique du centre, faubourgs de Villebourbon et Sapiac, couronne pavillonnaire. Les maisons anciennes demandent souvent une rénovation complète, les pavillons un tableau neuf et des circuits en plus.",
    nearby: ["Montbeton", "Bressols", "Lacourt-Saint-Pierre", "Albefeuille-Lagarde", "Castelsarrasin"],
    focus: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse", "mise-aux-normes-electrique-toulouse"],
  },
  {
    slug: "electricien-albi",
    name: "Albi",
    prep: "à Albi",
    postalCode: "81000",
    dept: "81",
    tier: "region",
    lead: "À Albi, je viens pour des chantiers préparés : une visite, un devis, puis des journées complètes sur place. Pour une panne urgente, un électricien albigeois sera plus rapide que moi.",
    local:
      "Beaucoup de bâti ancien en brique, autour de la cité épiscopale, à la Madeleine et dans les faubourgs. Pendant la visite, je regarde par où passer : plinthes, combles, gaines existantes. C’est ce qui fixe la durée du chantier sur le devis.",
    nearby: ["Lescure-d’Albigeois", "Saint-Juéry", "Le Séquestre", "Puygouzon", "Marssac-sur-Tarn"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-castres",
    name: "Castres",
    prep: "à Castres",
    postalCode: "81100",
    dept: "81",
    tier: "region",
    lead: "À Castres, je fais des chantiers planifiés, avec une visite et un devis détaillé avant de commencer.",
    local:
      "Maisons anciennes des bords de l’Agout et quartiers plus récents : rénovations complètes, remplacements de tableau et bornes de recharge, pour des particuliers comme pour des entreprises.",
    nearby: ["Labruguière", "Lagarrigue", "Saïx", "Mazamet", "Navès"],
    focus: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse", "mise-aux-normes-electrique-toulouse"],
  },
  {
    slug: "electricien-gaillac",
    name: "Gaillac",
    prep: "à Gaillac",
    postalCode: "81600",
    dept: "81",
    tier: "region",
    lead: "Autour de Gaillac, je travaille sur des maisons, des domaines et des commerces, en chantiers planifiés.",
    local:
      "Maisons de ville anciennes, bâtiments agricoles reconvertis, maisons neuves : souvent une installation complète, parfois plusieurs bâtiments à alimenter et un éclairage extérieur à prévoir.",
    nearby: ["Brens", "Lisle-sur-Tarn", "Rabastens", "Técou", "Cadalen"],
    focus: ["renovation-electrique-toulouse", "eclairage-led-toulouse", "attestation-consuel-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-carcassonne",
    name: "Carcassonne",
    prep: "à Carcassonne",
    postalCode: "11000",
    dept: "11",
    tier: "region",
    lead: "À Carcassonne et dans l’Aude, je viens sur rendez-vous pour des chantiers préparés.",
    local:
      "Beaucoup de logements anciens mis en location, dans la Bastide Saint-Louis comme dans les faubourgs. Les mises en sécurité avant location et les rénovations complètes reviennent souvent.",
    nearby: ["Trèbes", "Pennautier", "Berriac", "Villemoustaussou", "Pezens"],
    focus: ["mise-aux-normes-electrique-toulouse", "renovation-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-castelnaudary",
    name: "Castelnaudary",
    prep: "à Castelnaudary",
    postalCode: "11400",
    dept: "11",
    tier: "region",
    lead: "Entre Toulouse et Carcassonne, Castelnaudary est facile d’accès pour un chantier planifié.",
    local:
      "Maisons de ville du centre et lotissements autour : rénovations électriques, remplacements de tableau et bornes de recharge.",
    nearby: ["Villepinte", "Mas-Saintes-Puelles", "Saint-Martin-Lalande", "Pexiora"],
    focus: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-narbonne",
    name: "Narbonne",
    prep: "à Narbonne",
    postalCode: "11100",
    dept: "11",
    tier: "region",
    lead: "À Narbonne et sur le littoral audois, je fais des chantiers planifiés de rénovation et d’équipement.",
    local:
      "Logements anciens du centre, villas et résidences secondaires vers Narbonne-Plage et Gruissan. L’air salin use plus vite le matériel extérieur : je choisis des équipements adaptés pour l’éclairage dehors et les bornes.",
    nearby: ["Coursan", "Gruissan", "Cuxac-d’Aude", "Montredon-des-Corbières", "Narbonne-Plage"],
    focus: ["renovation-electrique-toulouse", "eclairage-led-toulouse", "borne-recharge-toulouse", "mise-aux-normes-electrique-toulouse"],
  },
  {
    slug: "electricien-foix",
    name: "Foix",
    prep: "à Foix",
    postalCode: "09000",
    dept: "09",
    tier: "region",
    lead: "À Foix et autour, je viens pour des chantiers préparés.",
    local:
      "Maisons de pierre, granges rénovées, logements anciens du centre : les rénovations sont souvent complètes, avec des passages de câbles à étudier de près et un tableau à reprendre entièrement.",
    nearby: ["Montgaillard", "Saint-Paul-de-Jarrat", "Ferrières-sur-Ariège", "Vernajoul", "Varilhes"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "electricien-pamiers",
    name: "Pamiers",
    prep: "à Pamiers",
    postalCode: "09100",
    dept: "09",
    tier: "region",
    lead: "À Pamiers, je fais des chantiers planifiés pour les particuliers et les entreprises.",
    local:
      "Centre ancien, faubourgs et lotissements en périphérie : rénovations complètes, remplacements de tableau et bornes de recharge.",
    nearby: ["Saint-Jean-du-Falga", "La Tour-du-Crieu", "Verniolle", "Varilhes", "Saverdun"],
    focus: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse", "mise-aux-normes-electrique-toulouse"],
  },
  {
    slug: "electricien-saint-gaudens",
    name: "Saint-Gaudens",
    prep: "à Saint-Gaudens",
    postalCode: "31800",
    dept: "31",
    tier: "region",
    lead: "Dans le Comminges, je viens à Saint-Gaudens et dans les communes voisines pour des chantiers préparés.",
    local:
      "Maisons de ville, fermes et maisons de piémont dont l’installation n’a souvent jamais été reprise entièrement : rénovations complètes et mises en sécurité.",
    nearby: ["Valentine", "Villeneuve-de-Rivière", "Miramont-de-Comminges", "Montréjeau", "Labarthe-Inard"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "electricien-auch",
    name: "Auch",
    prep: "à Auch",
    postalCode: "32000",
    dept: "32",
    tier: "region",
    lead: "À Auch et dans le Gers, j’interviens sur rendez-vous pour des chantiers planifiés.",
    local:
      "Maisons anciennes de la haute ville, quartiers de la basse ville, corps de ferme reconvertis : de la rénovation complète à l’installation d’un bâtiment entier.",
    nearby: ["Pavie", "Preignan", "Duran", "Montaut-les-Créneaux", "Roquelaure"],
    focus: ["renovation-electrique-toulouse", "attestation-consuel-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-tarbes",
    name: "Tarbes",
    prep: "à Tarbes",
    postalCode: "65000",
    dept: "65",
    tier: "region",
    lead: "À Tarbes et autour, je fais des chantiers planifiés.",
    local:
      "Beaucoup d’immeubles et de maisons de ville du début du XXe siècle et de l’après-guerre, avec des installations anciennes : rénovations complètes, mises en sécurité et tableaux neufs.",
    nearby: ["Aureilhan", "Séméac", "Bordères-sur-l’Échez", "Ibos", "Juillan"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-lourdes",
    name: "Lourdes",
    prep: "à Lourdes",
    postalCode: "65100",
    dept: "65",
    tier: "region",
    lead: "À Lourdes, je travaille pour les commerces, les hôtels et les logements, sur des chantiers planifiés.",
    local:
      "Hôtels, commerces et logements anciens : rénovation de l’éclairage, mise en sécurité et remplacement de tableaux, avec des travaux que l’on peut caler hors des périodes d’affluence.",
    nearby: ["Adé", "Poueyferré", "Loubajac", "Argelès-Gazost"],
    focus: ["mise-aux-normes-electrique-toulouse", "eclairage-led-toulouse", "renovation-electrique-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "electricien-pau",
    name: "Pau",
    prep: "à Pau",
    postalCode: "64000",
    dept: "64",
    tier: "region",
    lead: "Jusqu’au Béarn : je viens à Pau et dans son agglomération pour des chantiers préparés.",
    local:
      "Immeubles et villas du XIXe siècle, maisons béarnaises, quartiers récents : le bâti ancien demande souvent une rénovation complète, les maisons récentes s’équipent de bornes et d’éclairage extérieur.",
    nearby: ["Lescar", "Lons", "Billère", "Jurançon", "Bizanos"],
    focus: ["renovation-electrique-toulouse", "borne-recharge-toulouse", "tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse"],
  },
];

export function getCity(slug: string) {
  return CITIES.find((c) => c.slug === slug);
}

export function getDepartment(code: string) {
  return DEPARTMENTS.find((d) => d.code === code)!;
}

export function cityByName(name: string) {
  return CITIES.find((c) => c.name === name);
}
