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
    lead: "Installé à Gratentour, aux portes nord de Toulouse, E-CONNEX intervient dans tous les quartiers de la ville pour les particuliers, les commerces et les copropriétés.",
    local:
      "Le bâti toulousain est très varié : maisons toulousaines en brique avec leur jardin à l'arrière, immeubles anciens du centre, résidences des années 60-70 et programmes récents comme Borderouge ou Montaudran. Dans l'ancien, on retrouve souvent des tableaux à fusibles, des prises sans terre et des circuits sous-dimensionnés ; dans les résidences, les demandes portent surtout sur le remplacement du tableau et la borne de recharge en parking.",
    areas: ["Capitole", "Saint-Cyprien", "Les Minimes", "Croix-Daurade", "Borderouge", "Jolimont", "Côte Pavée", "Rangueil", "Saint-Agne", "Lardenne", "Compans-Caffarelli", "Les Chalets"],
    nearby: ["Blagnac", "Balma", "L'Union", "Colomiers", "Aucamville", "Tournefeuille"],
    focus: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "depannage-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "borne-recharge-toulouse", "eclairage-led-toulouse"],
    faq: { q: "Intervenez-vous dans le centre-ville de Toulouse ?", a: "Oui. Pour le centre, nous organisons le stationnement et l'accès au chantier à l'avance, notamment dans les rues piétonnes ou à accès réglementé." },
  },
  {
    slug: "electricien-gratentour",
    name: "Gratentour",
    prep: "à Gratentour",
    postalCode: "31150",
    dept: "31",
    tier: "proche",
    lead: "Gratentour, c'est chez nous : le siège d'E-CONNEX est rue de la Plaine. Pour les habitants de la commune, nous sommes l'électricien le plus proche.",
    local:
      "La commune est essentiellement pavillonnaire, avec des maisons des années 70 à 2000 et des constructions plus récentes. Les besoins les plus fréquents : remplacement de tableaux d'origine arrivés en bout de course, ajout de circuits pour une cuisine ou une pompe à chaleur, éclairage extérieur et bornes de recharge au garage.",
    nearby: ["Bruguières", "Castelginest", "Saint-Sauveur", "Lespinasse", "Fenouillet", "Saint-Alban"],
    focus: ["depannage-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse", "renovation-electrique-toulouse", "eclairage-led-toulouse", "domotique-toulouse"],
    faq: { q: "Pouvez-vous passer rapidement à Gratentour ?", a: "Étant basés sur la commune, c'est là que nos délais d'intervention sont les plus courts, aux horaires d'ouverture du lundi au vendredi." },
  },
  {
    slug: "electricien-castelginest",
    name: "Castelginest",
    prep: "à Castelginest",
    postalCode: "31780",
    dept: "31",
    tier: "proche",
    lead: "À quelques minutes de notre siège, Castelginest fait partie de notre secteur d'intervention quotidien, en dépannage comme en travaux.",
    local:
      "Les nombreux lotissements de Castelginest datent pour beaucoup des années 80 et 90 : les installations d'origine fonctionnent, mais les tableaux sont souvent saturés et sans réserve pour les nouveaux équipements. C'est aussi une commune où la demande de bornes de recharge à domicile progresse vite.",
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
    lead: "Particuliers et commerces de Saint-Alban font appel à E-CONNEX pour leurs dépannages, leurs mises aux normes et leurs projets de rénovation.",
    local:
      "Entre maisons de bourg, pavillons et petits collectifs, Saint-Alban mêle installations anciennes et récentes. Nous y réalisons beaucoup de mises en sécurité avant vente ou location, ainsi que des remplacements de tableau dans les maisons des années 70-80.",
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
    lead: "Voisine directe de Gratentour, Bruguières est l'une des communes où nous intervenons le plus souvent.",
    local:
      "Avec ses quartiers pavillonnaires et ses constructions neuves, Bruguières concentre deux types de demandes : la mise à niveau d'installations des années 80-90 et l'équipement de maisons récentes (éclairage extérieur, domotique, borne de recharge). Nous intervenons aussi pour les artisans et commerces de la commune.",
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
    lead: "Habitations et locaux professionnels de Fenouillet : E-CONNEX intervient à quelques minutes de son siège.",
    local:
      "Fenouillet associe un tissu résidentiel et une importante zone d'activités commerciales. Côté particuliers, nous remplaçons des tableaux et mettons en sécurité des maisons anciennes ; côté professionnels, nous réalisons l'éclairage de boutiques, les circuits dédiés et les petites mises en conformité de locaux.",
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
    lead: "Aux portes de Toulouse, Aucamville fait partie de notre secteur de dépannage et de travaux du nord de l'agglomération.",
    local:
      "Les maisons de faubourg le long de la route de Fronton et les pavillons plus récents se côtoient à Aucamville. Les premières demandent souvent une rénovation complète (terre absente, circuits anciens), les seconds une remise à niveau du tableau et l'ajout de circuits.",
    nearby: ["Fonbeauzard", "Saint-Alban", "Launaguet", "Castelginest", "Toulouse"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "depannage-electrique-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "electricien-l-union",
    name: "L'Union",
    prep: "à L'Union",
    postalCode: "31240",
    dept: "31",
    tier: "proche",
    lead: "Électricien pour les particuliers et copropriétés de L'Union : dépannage, rénovation, tableau et bornes de recharge.",
    local:
      "Commune résidentielle du nord-est toulousain, L'Union compte beaucoup de maisons individuelles des années 70 à 90 et des résidences avec parkings. Ce sont des terrains typiques pour la borne de recharge en copropriété et pour le remplacement de tableaux d'origine.",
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
    lead: "Au cœur du vignoble du Frontonnais, E-CONNEX intervient pour les maisons de village, les fermes rénovées et les constructions neuves.",
    local:
      "Le secteur de Fronton compte beaucoup de bâtisses anciennes en brique et galets, de corps de ferme transformés en habitation et de maisons neuves. Les rénovations y sont souvent complètes, avec des distances importantes entre bâtiments qui demandent un dimensionnement soigné des câbles.",
    nearby: ["Villeneuve-lès-Bouloc", "Bouloc", "Castelnau-d'Estrétefonds", "Vacquiers", "Saint-Rustice"],
    focus: ["renovation-electrique-toulouse", "attestation-consuel-toulouse", "eclairage-led-toulouse", "borne-recharge-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "electricien-saint-jory",
    name: "Saint-Jory",
    prep: "à Saint-Jory",
    postalCode: "31790",
    dept: "31",
    tier: "proche",
    lead: "Au nord de Toulouse, entre Garonne et canal, Saint-Jory fait partie de notre secteur proche.",
    local:
      "Entre le vieux bourg, les quartiers pavillonnaires et les zones d'activités, nous intervenons à Saint-Jory aussi bien pour des particuliers que pour des professionnels : remplacement de tableau, circuits dédiés, éclairage de locaux et mises en sécurité.",
    nearby: ["Lespinasse", "Castelnau-d'Estrétefonds", "Bruguières", "Saint-Rustice", "Gratentour"],
    focus: ["tableau-electrique-toulouse", "depannage-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "eclairage-led-toulouse"],
  },
  {
    slug: "electricien-blagnac",
    name: "Blagnac",
    prep: "à Blagnac",
    postalCode: "31700",
    dept: "31",
    tier: "proche",
    lead: "Électricien à Blagnac pour les logements, les copropriétés et les locaux professionnels.",
    local:
      "Entre le vieux Blagnac, les quartiers pavillonnaires et les opérations plus récentes comme Andromède, la commune présente des installations de toutes les époques. Les copropriétés y sont nombreuses : borne de recharge en parking souterrain et rénovation des parties communes reviennent souvent.",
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
    lead: "À l'ouest de Toulouse, E-CONNEX intervient à Colomiers pour la rénovation, la mise aux normes et les bornes de recharge.",
    local:
      "Une grande partie de Colomiers a été construite à partir des années 60 et 70, avec de nombreux logements collectifs et des lotissements de la même époque. Ces installations, souvent d'origine, gagnent à être mises en sécurité : tableau neuf avec différentiels 30 mA, reprise de la terre, circuits supplémentaires.",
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
    lead: "Électricien à Tournefeuille pour les maisons individuelles : tableau, rénovation, éclairage et recharge de véhicule électrique.",
    local:
      "Tournefeuille est l'une des communes les plus pavillonnaires de la métropole. Beaucoup de maisons des années 80-90 arrivent à l'âge où le tableau et certains circuits doivent être repris, souvent à l'occasion d'une rénovation de cuisine, d'une pompe à chaleur ou de l'arrivée d'une voiture électrique.",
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
    lead: "À l'est de Toulouse, E-CONNEX accompagne les particuliers et les copropriétés de Balma.",
    local:
      "De Balma-Gramont aux nouveaux quartiers comme Vidailhan, la commune mêle maisons anciennes, villas et résidences récentes. Nous y installons des bornes en copropriété, des éclairages intérieurs soignés et nous rénovons des installations de maisons plus anciennes.",
    nearby: ["L'Union", "Quint-Fonsegrives", "Saint-Orens-de-Gameville", "Toulouse"],
    focus: ["borne-recharge-toulouse", "eclairage-led-toulouse", "renovation-electrique-toulouse", "domotique-toulouse"],
  },
  {
    slug: "electricien-muret",
    name: "Muret",
    prep: "à Muret",
    postalCode: "31600",
    dept: "31",
    tier: "proche",
    lead: "Électricien à Muret et dans le sud de l'agglomération toulousaine : rénovation, tableau, mise aux normes, bornes.",
    local:
      "Sous-préfecture de la Haute-Garonne, Muret compte un centre ancien, des faubourgs et de nombreux lotissements récents. Nous y intervenons principalement en chantiers planifiés : rénovation complète, remplacement de tableau, installation de bornes et mise en sécurité avant vente.",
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
    lead: "À environ 35 minutes de notre siège par l'A62, Montauban et le Tarn-et-Garonne font partie de notre zone de chantiers.",
    local:
      "Comme Toulouse, Montauban est une ville de brique, avec un centre ancien autour de la place Nationale, les faubourgs de Villebourbon et Sapiac, et une large couronne pavillonnaire. Les maisons anciennes demandent souvent une rénovation électrique complète, les pavillons un tableau neuf et des circuits supplémentaires.",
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
    lead: "Pour vos chantiers de rénovation, de mise aux normes ou de borne de recharge à Albi, E-CONNEX se déplace dans le Tarn.",
    local:
      "Entre le centre historique autour de la cité épiscopale, le quartier de la Madeleine et les zones pavillonnaires, Albi présente beaucoup de bâti ancien en brique. Dans ces logements, la rénovation électrique doit souvent composer avec des murs épais et des contraintes de passage de câbles : la visite préalable est indispensable.",
    nearby: ["Lescure-d'Albigeois", "Saint-Juéry", "Le Séquestre", "Puygouzon", "Marssac-sur-Tarn"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-castres",
    name: "Castres",
    prep: "à Castres",
    postalCode: "81100",
    dept: "81",
    tier: "region",
    lead: "Chantiers d'électricité générale à Castres et dans le sud du Tarn, planifiés à l'avance avec un devis détaillé.",
    local:
      "Des maisons anciennes des bords de l'Agout aux quartiers résidentiels plus récents, Castres compte un parc de logements varié. Nous y intervenons pour des rénovations complètes, des remplacements de tableau et des installations de bornes pour les particuliers et les entreprises.",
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
    lead: "Électricien pour les maisons, les domaines et les commerces de Gaillac et de son vignoble.",
    local:
      "Le secteur de Gaillac mêle maisons de ville anciennes, bâtiments agricoles reconvertis et constructions neuves. Ces projets demandent souvent une installation complète, parfois avec plusieurs bâtiments à alimenter et un éclairage extérieur à concevoir.",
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
    lead: "E-CONNEX réalise vos chantiers d'électricité à Carcassonne et dans l'Aude, sur rendez-vous et devis détaillé.",
    local:
      "Entre la Bastide Saint-Louis, les faubourgs et les quartiers pavillonnaires, Carcassonne compte beaucoup de logements anciens destinés à la location, y compris saisonnière. Les mises en sécurité avant location et les rénovations complètes y sont fréquentes.",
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
    lead: "À mi-chemin entre Toulouse et Carcassonne, Castelnaudary est facilement accessible pour vos chantiers planifiés.",
    local:
      "Au bord du canal du Midi, Castelnaudary compte un centre ancien, des maisons de ville et une couronne de lotissements. Nous y réalisons des rénovations électriques, des remplacements de tableau et des installations de bornes de recharge.",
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
    lead: "Pour les projets de rénovation et d'équipement à Narbonne et sur le littoral audois, E-CONNEX organise des chantiers planifiés.",
    local:
      "Logements anciens du centre, villas et résidences secondaires vers Narbonne-Plage et Gruissan : l'air salin du littoral fatigue plus vite le matériel extérieur. Nous choisissons des équipements adaptés (indice de protection, matériaux) pour l'éclairage extérieur et les bornes.",
    nearby: ["Coursan", "Gruissan", "Cuxac-d'Aude", "Montredon-des-Corbières", "Narbonne-Plage"],
    focus: ["renovation-electrique-toulouse", "eclairage-led-toulouse", "borne-recharge-toulouse", "mise-aux-normes-electrique-toulouse"],
  },
  {
    slug: "electricien-foix",
    name: "Foix",
    prep: "à Foix",
    postalCode: "09000",
    dept: "09",
    tier: "region",
    lead: "En Ariège, E-CONNEX intervient à Foix et dans ses environs pour vos chantiers d'électricité planifiés.",
    local:
      "Maisons de pierre, granges rénovées et logements anciens du centre : à Foix, les rénovations électriques sont souvent complètes, avec des passages de câbles à étudier finement et des tableaux à reprendre entièrement.",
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
    lead: "Première ville d'Ariège, Pamiers fait partie de notre zone de chantiers au sud de Toulouse.",
    local:
      "Centre ancien, faubourgs et nombreux lotissements en périphérie : à Pamiers, nous intervenons pour des rénovations complètes, des remplacements de tableau et l'installation de bornes de recharge chez les particuliers comme dans les entreprises.",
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
    lead: "Dans le Comminges, E-CONNEX réalise vos chantiers à Saint-Gaudens et dans les communes voisines.",
    local:
      "Maisons de ville, fermes et maisons de piémont : le Comminges compte de nombreuses habitations anciennes dont l'installation n'a jamais été reprise entièrement. Nous y menons des rénovations complètes et des mises en sécurité.",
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
    lead: "Pour vos chantiers d'électricité à Auch et dans le Gers, E-CONNEX intervient sur rendez-vous.",
    local:
      "Haute ville historique, quartiers résidentiels de la basse ville et maisons de campagne gersoises : les projets à Auch vont de la rénovation complète d'une maison ancienne à l'équipement d'un corps de ferme reconverti.",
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
    lead: "Dans les Hautes-Pyrénées, E-CONNEX organise des chantiers planifiés à Tarbes et dans son agglomération.",
    local:
      "Tarbes compte de nombreux immeubles et maisons de ville du début du XXe siècle et de l'après-guerre, souvent équipés d'installations anciennes. Rénovations complètes, mises en sécurité et remplacements de tableau constituent l'essentiel des demandes.",
    nearby: ["Aureilhan", "Séméac", "Bordères-sur-l'Échez", "Ibos", "Juillan"],
    focus: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "tableau-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "electricien-lourdes",
    name: "Lourdes",
    prep: "à Lourdes",
    postalCode: "65100",
    dept: "65",
    tier: "region",
    lead: "Électricien pour les commerces, hôtels et logements de Lourdes, sur chantiers planifiés.",
    local:
      "Avec son importante activité d'accueil, Lourdes compte de nombreux hôtels, commerces et logements anciens. Rénovation de l'éclairage, mise en sécurité et remplacement de tableaux y sont fréquents, avec des travaux que l'on peut organiser en dehors des périodes d'affluence.",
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
    lead: "Jusqu'au Béarn : E-CONNEX intervient à Pau et dans son agglomération pour des chantiers planifiés.",
    local:
      "Immeubles et villas du XIXe siècle, maisons béarnaises et quartiers résidentiels récents : à Pau, le bâti ancien demande souvent une rénovation électrique complète, tandis que les maisons plus récentes s'équipent de bornes de recharge et d'éclairages extérieurs.",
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
