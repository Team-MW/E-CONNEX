export type Faq = { q: string; a: string };

export type Block =
  | { type: "text"; heading: string; paragraphs: string[] }
  | { type: "list"; heading: string; intro?: string; items: string[]; outro?: string }
  | { type: "steps"; heading: string; intro?: string; steps: { title: string; text: string }[] }
  | { type: "cards"; heading: string; intro?: string; cards: { title: string; text: string }[] }
  | { type: "callout"; heading: string; text: string; tone?: "info" | "warning" };

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  /** Mot-clé principal ciblé */
  keyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string;
  /** photo : image du chantier · borne : schéma de raccordement · fiche : bloc typographique */
  visual: "photo" | "borne" | "fiche";
  image?: string;
  imageAlt?: string;
  imageSpec?: string;
  /** Fiche technique affichée en tête de page */
  facts: [string, string][];
  blocks: Block[];
  faqs: Faq[];
  related: string[];
  cta: string;
};

export const SERVICES: Service[] = [
  {
    slug: "renovation-electrique-toulouse",
    name: "Installation neuve et rénovation électrique",
    shortName: "Rénovation électrique",
    keyword: "rénovation électrique",
    h1: "Rénovation électrique et installation neuve à Toulouse",
    metaTitle: "Rénovation électrique à Toulouse – Installation neuve | E-CONNEX",
    metaDescription:
      "Électricien à Toulouse pour installation neuve et rénovation électrique complète : tableau, circuits, prises, éclairage, mise en service et Consuel. Devis gratuit et détaillé.",
    summary: "Recâblage complet ou installation neuve, avec un plan des prises et des points lumineux fait pièce par pièce, avec vous.",
    intro:
      "Maison neuve, appartement ancien à recâbler, local professionnel ou parties communes : je fais toute l'installation, du tableau jusqu'à la mise en service, avec l'attestation Consuel quand elle est requise.",
    visual: "photo",
    image: "/images/realisations/tableau-electrique-maison-neuve.webp",
    imageAlt: "Tableau électrique de maison neuve, rangées de disjoncteurs étiquetés",
    imageSpec: "Tableau · maison neuve",
    facts: [
      ["Pour", "Maisons, appartements, locaux, parties communes"],
      ["Norme", "NF C 15-100"],
      ["Consuel", "Dossier préparé et déposé si requis"],
      ["Devis", "Gratuit, après visite"],
    ],
    blocks: [
      {
        type: "text",
        heading: "On commence par faire le tour des pièces",
        paragraphs: [
          "Avant de tirer le moindre câble, je fais le tour du logement avec vous. Où se placent le canapé, le lit, le plan de travail ? Où faut-il un va-et-vient, une prise USB, un point lumineux dehors ? Le devis part de ce plan.",
          "Des prises là où vous en avez besoin, des circuits bien répartis, et un tableau où chaque disjoncteur est repéré.",
        ],
      },
      {
        type: "cards",
        heading: "Les chantiers que je fais",
        cards: [
          { title: "Maison individuelle", text: "Construction neuve ou rénovation lourde, en lien avec votre constructeur ou les autres artisans." },
          { title: "Appartement ancien", text: "Recâblage complet, remplacement du tableau, création de circuits spécialisés." },
          { title: "Local professionnel", text: "Boutiques, bureaux, cabinets : éclairage, prises, circuits dédiés au matériel." },
          { title: "Copropriété", text: "Parties communes, éclairage des circulations, colonnes et locaux techniques." },
        ],
      },
      {
        type: "steps",
        heading: "Comment se passe une rénovation complète",
        steps: [
          { title: "Diagnostic de l'existant", text: "État des câbles, de la terre, du tableau et des protections. Ce qui peut être gardé est gardé." },
          { title: "Plan et devis détaillé", text: "Circuits, prises, points lumineux, emplacement du tableau et de la GTL. Chaque poste est chiffré ligne par ligne, sans frais d'étude." },
          { title: "Travaux", text: "Saignées ou goulottes selon le mur, tirage des câbles, tableau avec interrupteurs différentiels 30 mA, liaison à la terre. Chantier protégé et rangé chaque soir." },
          { title: "Essais et mise en service", text: "Contrôles d'isolement et de continuité, repérage du tableau, explications, puis dépôt de l'attestation Consuel lorsqu'elle est nécessaire." },
        ],
      },
      {
        type: "list",
        heading: "Ce que je trouve souvent dans les logements anciens",
        intro: "Dans les logements construits avant les années 1990 :",
        items: [
          "des fusibles à broche ou en porcelaine à la place de disjoncteurs ;",
          "des prises sans terre, surtout dans les chambres et le séjour ;",
          "trop peu de circuits, donc des multiprises en cascade et des circuits surchargés ;",
          "aucun interrupteur différentiel 30 mA, qui protège pourtant les personnes.",
        ],
        outro: "Ces points augmentent le risque d'électrisation et d'incendie. Une rénovation remet l'installation au niveau de la norme NF C 15-100 actuelle.",
      },
      {
        type: "callout",
        heading: "Prévoir les circuits de demain",
        text: "Une rénovation, c'est le moment de prévoir une ligne pour une future borne de recharge, des prises USB, des volets roulants motorisés ou un éclairage extérieur. Ajouter ces circuits plus tard coûte bien plus cher.",
      },
    ],
    faqs: [
      { q: "Faut-il quitter le logement pendant les travaux ?", a: "Pas forcément. En avançant pièce par pièce, on peut garder une partie du logement alimentée. On en parle dès la visite pour trouver l'organisation la moins contraignante." },
      { q: "Combien de temps dure une rénovation électrique ?", a: "Ça dépend de la surface, de l'état de l'existant et du type de mur (placo, brique, pierre). La durée est écrite sur le devis, après la visite." },
      { q: "Intervenez-vous en copropriété ?", a: "Oui, dans les appartements comme dans les parties communes. Pour les parties communes, je travaille avec le syndic ou le conseil syndical." },
      { q: "L'attestation Consuel est-elle comprise ?", a: "Quand elle est obligatoire (installation neuve, ou rénovation totale avec mise hors tension par le gestionnaire de réseau), je prépare et je dépose le dossier. Son coût figure sur le devis." },
    ],
    related: ["tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "attestation-consuel-toulouse"],
    cta: "Un projet de rénovation électrique ? Parlons-en",
  },
  {
    slug: "mise-aux-normes-electrique-toulouse",
    name: "Mise aux normes NF C 15-100",
    shortName: "Mise aux normes",
    keyword: "mise aux normes électrique",
    h1: "Mise aux normes électrique NF C 15-100 à Toulouse",
    metaTitle: "Mise aux normes électrique NF C 15-100 à Toulouse | E-CONNEX",
    metaDescription:
      "Mise en sécurité et mise aux normes NF C 15-100 à Toulouse : diagnostic, correction des anomalies avant vente ou location, terre, différentiels 30 mA. Devis gratuit.",
    summary: "Je vous dis ce qui est dangereux et ce qui peut attendre, puis je corrige en commençant par la sécurité.",
    intro:
      "Vente, location, achat d'un logement ancien ou simple inquiétude : je contrôle votre installation, je vous dis ce qui est dangereux et ce qui peut attendre, puis je corrige les anomalies.",
    visual: "photo",
    image: "/images/realisations/tableau-electrique-gestion-energie.webp",
    imageAlt: "Tableau électrique avec interrupteurs différentiels 30 mA et module de gestion d'énergie",
    imageSpec: "Tableau · différentiels 30 mA",
    facts: [
      ["Pour", "Vente, location, achat, inquiétude"],
      ["Priorité", "Sécurité des personnes d'abord"],
      ["Devis", "Sécurité et confort séparés"],
      ["Norme", "NF C 15-100"],
    ],
    blocks: [
      {
        type: "list",
        heading: "Les signes qui doivent vous alerter",
        items: [
          "fusibles en porcelaine ou tableau sans interrupteur différentiel 30 mA ;",
          "prises sans terre, ou qui chauffent quand un appareil est branché ;",
          "disjoncteur qui saute souvent, multiprises branchées en cascade ;",
          "prises ou interrupteurs trop proches de la douche ou de la baignoire ;",
          "fils apparents, boîtiers abîmés, odeur de brûlé près d'une prise ou du tableau.",
        ],
      },
      {
        type: "cards",
        heading: "Ce que je contrôle",
        cards: [
          { title: "Terre et liaisons", text: "Présence et valeur de la prise de terre, liaison équipotentielle de la salle de bains." },
          { title: "Protection des personnes", text: "Présence et bon fonctionnement des interrupteurs différentiels 30 mA." },
          { title: "Calibres et sections", text: "Chaque disjoncteur doit correspondre à la section du câble qu'il protège." },
          { title: "Pièces d'eau", text: "Respect des volumes de sécurité autour de la douche, de la baignoire et des lavabos." },
          { title: "Nombre de circuits", text: "Nombre de prises par circuit, circuits spécialisés pour les gros appareils." },
          { title: "Matériel", text: "État des prises, interrupteurs, boîtes de dérivation et conducteurs visibles." },
        ],
      },
      {
        type: "text",
        heading: "Mise en sécurité ou mise en conformité complète",
        paragraphs: [
          "Après le diagnostic, le devis sépare deux niveaux. La mise en sécurité regroupe ce qui protège les personnes et évite l'incendie : c'est la priorité. La mise en conformité complète ajoute ce qui améliore le confort et l'usage, et peut être programmée plus tard.",
          "Vous choisissez en sachant ce que vous payez et pourquoi.",
        ],
      },
      {
        type: "callout",
        heading: "Vente ou location",
        text: "Le diagnostic électrique est obligatoire quand l'installation a plus de 15 ans. Si le rapport signale des anomalies, je peux les corriger et vous remettre une facture détaillée des travaux.",
        tone: "info",
      },
    ],
    faqs: [
      { q: "La mise aux normes est-elle obligatoire ?", a: "Il n'existe pas d'obligation générale de remettre un logement existant aux normes actuelles. En revanche, une installation dangereuse doit être mise en sécurité, et un bailleur doit louer un logement décent, ce qui suppose une installation électrique sans danger." },
      { q: "Le diagnostic est-il payant ?", a: "La visite et le devis sont gratuits. Le diagnostic immobilier officiel (vente ou location) doit être fait par un diagnostiqueur certifié ; j'interviens ensuite pour corriger les anomalies." },
      { q: "Faut-il tout refaire ?", a: "Rarement. Souvent, un tableau neuf, une terre correcte et la reprise de quelques circuits suffisent à rendre l'installation sûre." },
    ],
    related: ["tableau-electrique-toulouse", "renovation-electrique-toulouse", "depannage-electrique-toulouse"],
    cta: "Un diagnostic plein d'anomalies ? Parlons-en",
  },
  {
    slug: "tableau-electrique-toulouse",
    name: "Tableau électrique",
    shortName: "Tableau électrique",
    keyword: "remplacement tableau électrique",
    h1: "Remplacement de tableau électrique à Toulouse",
    metaTitle: "Remplacement de tableau électrique à Toulouse | E-CONNEX",
    metaDescription:
      "Remplacement de tableau électrique à Toulouse : tableau neuf avec différentiels 30 mA, disjoncteurs repérés, parafoudre si besoin. Intervention en général sur une journée.",
    summary: "Tableau neuf, différentiels 30 mA, un disjoncteur par circuit et un repérage écrit sur chaque module.",
    intro:
      "Tout part du tableau : c'est là que chaque circuit est protégé. Un tableau vétuste, plein ou qui disjoncte sans arrêt, je le remplace par un tableau dimensionné avec de la place pour vos projets.",
    visual: "photo",
    image: "/images/realisations/tableau-electrique-repere.webp",
    imageAlt: "Tableau électrique Legrand dont chaque disjoncteur est étiqueté par pièce",
    imageSpec: "Tableau · repérage pièce par pièce",
    facts: [
      ["Durée", "En général une journée"],
      ["Coupure", "Limitée au temps des travaux"],
      ["Repérage", "Chaque circuit étiqueté"],
      ["Réserve", "Place pour ajouter des circuits"],
    ],
    blocks: [
      {
        type: "list",
        heading: "Quand faut-il remplacer son tableau",
        items: [
          "il contient encore des fusibles à cartouche ou en porcelaine ;",
          "il n'y a pas d'interrupteur différentiel 30 mA ;",
          "le disjoncteur saute dès que plusieurs appareils fonctionnent ;",
          "le tableau chauffe, grésille ou sent le brûlé ;",
          "vous ajoutez une cuisine, une pompe à chaleur, une climatisation ou une borne de recharge.",
        ],
      },
      {
        type: "steps",
        heading: "Comment se passe le remplacement",
        steps: [
          { title: "Diagnostic", text: "Je repère chaque circuit et je contrôle la terre et les câbles d'arrivée." },
          { title: "Pose du tableau neuf", text: "Coffret dimensionné avec des emplacements libres, interrupteurs différentiels 30 mA, un disjoncteur par circuit, parafoudre selon la situation." },
          { title: "Repérage et explications", text: "Chaque disjoncteur est étiqueté (cuisine, chambres, chauffe-eau…). Je vous montre comment couper un circuit et réarmer après un déclenchement." },
        ],
      },
      {
        type: "callout",
        heading: "Si je trouve un problème ailleurs",
        text: "Si le diagnostic révèle des circuits dangereux après le tableau, je vous le signale. Une mise en sécurité plus large peut alors être proposée, chiffrée à part.",
        tone: "warning",
      },
    ],
    faqs: [
      { q: "Combien de temps dure le remplacement d'un tableau ?", a: "Pour un logement standard, en général dans la journée. La coupure de courant est limitée au temps des travaux sur le tableau." },
      { q: "Mon disjoncteur saute souvent : faut-il changer le tableau ?", a: "Pas toujours. Ça peut venir d'un appareil défectueux ou d'un circuit surchargé. Je cherche la cause avant de proposer un remplacement." },
      { q: "Le nouveau tableau est-il garanti ?", a: "Oui. Le matériel a la garantie du fabricant et mes travaux sont couverts par mon assurance décennale." },
    ],
    related: ["mise-aux-normes-electrique-toulouse", "depannage-electrique-toulouse", "borne-recharge-toulouse"],
    cta: "Envoyez-moi une photo de votre tableau",
  },
  {
    slug: "depannage-electrique-toulouse",
    name: "Dépannage électrique",
    shortName: "Dépannage",
    keyword: "dépannage électrique",
    h1: "Dépannage électrique à Toulouse et au nord de l'agglomération",
    metaTitle: "Dépannage électrique à Toulouse – Panne, disjoncteur | E-CONNEX",
    metaDescription:
      "Électricien pour dépannage à Toulouse : disjoncteur qui saute, panne de courant, prise ou circuit hors service. Recherche de la cause et réparation durable. Prix annoncé avant intervention.",
    summary: "Disjoncteur qui saute, pièce sans courant, prise morte : je cherche la cause avant de réparer.",
    intro:
      "Avant de réparer, je cherche pourquoi ça a sauté : défaut d'isolement, humidité, appareil défectueux, circuit surchargé. La réparation tient, et je vous explique ce qui s'est passé.",
    visual: "fiche",
    facts: [
      ["Secteur", "Toulouse et nord de l'agglomération"],
      ["Horaires", "Lun–jeu 8h30–18h30 · ven 8h30–16h"],
      ["Prix", "Déplacement annoncé avant de venir"],
      ["Installations", "Toutes, même posées par d'autres"],
    ],
    blocks: [
      {
        type: "list",
        heading: "Les pannes les plus fréquentes",
        items: [
          "le disjoncteur général ou un interrupteur différentiel saute sans raison apparente ;",
          "plus de courant dans une pièce ou sur un circuit ;",
          "prises, interrupteurs ou luminaires qui ne répondent plus ;",
          "chauffe-eau, plaque de cuisson ou four non alimenté ;",
          "prise ou tableau qui chauffe, grésille ou sent le brûlé.",
        ],
      },
      {
        type: "steps",
        heading: "Comment je dépanne",
        steps: [
          { title: "Au téléphone", text: "Quelques questions permettent souvent de savoir quel circuit est en cause et si c'est urgent." },
          { title: "Trouver la cause", text: "Mesures d'isolement, contrôle des connexions et des protections : je ne me contente pas de réarmer." },
          { title: "Réparer", text: "Réparation propre et explication de ce qui s'est passé. Si d'autres travaux sont utiles, ils sont proposés à part, sur un devis séparé." },
        ],
      },
      {
        type: "text",
        heading: "Horaires et secteur",
        paragraphs: [
          "Je dépanne du lundi au jeudi de 8h30 à 18h30 et le vendredi de 8h30 à 16h00, à Toulouse et dans le nord de l'agglomération (Gratentour, Castelginest, Saint-Alban, Bruguières, Fenouillet, Aucamville…).",
          "Je ne fais pas d'astreinte la nuit ni le week-end.",
        ],
      },
    ],
    faqs: [
      { q: "Intervenez-vous le week-end ?", a: "Non. Je dépanne du lundi au vendredi aux horaires indiqués. En cas de danger en dehors de ces horaires, coupez le disjoncteur général et appelez les secours si nécessaire." },
      { q: "Le prix est-il annoncé à l'avance ?", a: "Oui. Le prix du déplacement et du diagnostic vous est donné au téléphone, avant de venir. Si une réparation plus importante est nécessaire, vous recevez un devis avant tout travaux." },
      { q: "Dépannez-vous des installations que vous n'avez pas posées ?", a: "Oui, j'interviens sur toutes les installations, quelle que soit l'entreprise qui les a faites." },
    ],
    related: ["tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "renovation-electrique-toulouse"],
    cta: "Un disjoncteur qui saute ? Appelez-moi",
  },
  {
    slug: "borne-recharge-toulouse",
    name: "Borne de recharge (IRVE)",
    shortName: "Borne de recharge",
    keyword: "installation borne de recharge",
    h1: "Installation de borne de recharge pour véhicule électrique à Toulouse",
    metaTitle: "Installation de borne de recharge à Toulouse (IRVE) | E-CONNEX",
    metaDescription:
      "Installation de borne de recharge (wallbox) à Toulouse en maison, copropriété et entreprise : étude, ligne dédiée, protections, mise en service. Devis gratuit.",
    summary: "Étude de l'abonnement et du tableau, ligne dédiée, pose de la borne et réglage en heures creuses.",
    intro:
      "La borne doit recharger la voiture la nuit sans faire sauter le compteur. Je commence donc par l'abonnement et le tableau, puis je dimensionne la ligne et on choisit la borne ensemble.",
    visual: "borne",
    facts: [
      ["Pour", "Maison, copropriété, entreprise"],
      ["Puissance", "Souvent 7,4 kW en monophasé"],
      ["Abonnement", "Délestage pour éviter d'en changer"],
      ["Copropriété", "Dossier technique pour le syndic"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Pourquoi pas une simple prise",
        paragraphs: [
          "Une prise domestique n'est pas faite pour délivrer une forte puissance pendant des heures, toutes les nuits. La recharge est lente et la prise peut chauffer. Une borne sur une ligne dédiée recharge plusieurs fois plus vite et protège votre installation.",
        ],
      },
      {
        type: "cards",
        heading: "Pour qui",
        cards: [
          { title: "Maison individuelle", text: "Borne dans le garage, sous un carport ou dehors, au plus près de la place de stationnement." },
          { title: "Copropriété", text: "Borne individuelle sur votre place, ou étude d'une installation collective pour tout le parking." },
          { title: "Entreprise", text: "Recharge de la flotte, des véhicules des salariés ou des clients, avec gestion de la puissance." },
        ],
      },
      {
        type: "steps",
        heading: "Une installation en trois étapes",
        steps: [
          { title: "Étude", text: "Puissance de l'abonnement, place libre au tableau, distance jusqu'au point de charge, type de véhicule. On choisit monophasé ou triphasé." },
          { title: "Ligne dédiée et protections", text: "Câble dimensionné, protections adaptées, mise à niveau du tableau s'il est ancien ou plein." },
          { title: "Pose et mise en service", text: "Fixation, raccordement, essais avec votre véhicule. Je vous montre comment programmer la charge, par exemple en heures creuses." },
        ],
      },
      {
        type: "text",
        heading: "Copropriété : le droit à la prise",
        paragraphs: [
          "En copropriété, un copropriétaire ou un locataire peut faire installer une borne sur sa place de stationnement. Le syndic doit être informé avant et ne peut s'y opposer que pour un motif sérieux et légitime. Je vous aide à préparer le dossier technique à lui transmettre.",
        ],
      },
      {
        type: "callout",
        heading: "Aides financières",
        text: "Selon la période, le type de logement et votre situation, des aides peuvent exister pour l'installation d'une borne. Elles changent souvent : je vous fournis les documents nécessaires pour faire vos demandes.",
        tone: "info",
      },
    ],
    faqs: [
      { q: "Quelle puissance de borne choisir ?", a: "Pour la plupart des maisons, une borne de 7,4 kW en monophasé suffit pour recharger pendant la nuit. Je vérifie que votre abonnement et votre tableau le permettent." },
      { q: "Faut-il augmenter son abonnement ?", a: "Pas toujours. Un délesteur ou une charge programmée en heures creuses permet souvent de garder l'abonnement actuel." },
      { q: "Installez-vous des bornes pour les entreprises ?", a: "Oui : parkings de salariés, places clients et flottes de véhicules, avec gestion de la puissance disponible." },
    ],
    related: ["tableau-electrique-toulouse", "renovation-electrique-toulouse", "domotique-toulouse"],
    cta: "Une voiture électrique arrive ? Parlons de votre tableau",
  },
  {
    slug: "eclairage-led-toulouse",
    name: "Éclairage, prises et interrupteurs",
    shortName: "Éclairage LED",
    keyword: "électricien éclairage LED",
    h1: "Éclairage intérieur et extérieur, prises et interrupteurs à Toulouse",
    metaTitle: "Éclairage LED, spots et prises à Toulouse – Électricien | E-CONNEX",
    metaDescription:
      "Spots encastrés, rubans et profilés LED, niches éclairées, éclairage extérieur, prises et va-et-vient : électricien à Toulouse pour particuliers et commerces.",
    summary: "Spots, profilés LED encastrés, niches éclairées, façade et jardin, prises et va-et-vient.",
    intro:
      "On décide ensemble où mettre la lumière, à quelle intensité, en blanc chaud ou neutre, et avec quelles commandes. Le tout sur des circuits propres et bien protégés.",
    visual: "photo",
    image: "/images/realisations/salon-niches-eclairees.webp",
    imageAlt: "Mur de salon avec niches éclairées par spots encastrés et deux suspensions LED",
    imageSpec: "Éclairage · niches et suspensions",
    facts: [
      ["Intérieur", "Spots, profilés, niches, variateurs"],
      ["Extérieur", "Sous-face de toit, appliques, balisage"],
      ["Commerces", "Circuits séparés par zone"],
      ["Accès", "Trappes de visite pour les alimentations"],
    ],
    blocks: [
      {
        type: "cards",
        heading: "Ce que j'installe",
        cards: [
          { title: "Spots encastrés", text: "Plafonds, couloirs, cuisines : une implantation régulière, sans zone d'ombre." },
          { title: "Profilés et rubans LED", text: "Lignes de lumière encastrées dans le placo, éclairage indirect, niches et étagères." },
          { title: "Éclairage extérieur", text: "Spots en sous-face de toit, appliques, balisage d'allée, détecteurs de présence." },
          { title: "Prises et commandes", text: "Prises en plus, prises USB, va-et-vient, variateurs, interrupteurs connectés." },
        ],
      },
      {
        type: "text",
        heading: "Pour les commerces",
        paragraphs: [
          "En boutique, on éclaire d'abord les produits : ambiance, accentuation, étagères, avec des circuits séparés pour piloter chaque zone. Les travaux peuvent se faire hors des horaires d'ouverture quand c'est nécessaire.",
        ],
      },
      {
        type: "callout",
        heading: "Les trappes de visite",
        text: "Les alimentations LED chauffent et vieillissent : je prévois des trappes de visite pour pouvoir les remplacer sans casser le plafond.",
      },
    ],
    faqs: [
      { q: "Peut-on ajouter des spots sans refaire tout le plafond ?", a: "Dans un plafond en plaques de plâtre, oui, la plupart du temps. Dans une dalle béton, il faut souvent passer par un faux plafond. Je regarde la solution la plus propre pendant la visite." },
      { q: "Quelle température de couleur choisir ?", a: "Un blanc chaud (2700 à 3000 K) pour les pièces de vie et les chambres, un blanc neutre (3500 à 4000 K) pour la cuisine, la salle de bains ou un atelier. Je vous conseille selon l'usage." },
    ],
    related: ["renovation-electrique-toulouse", "domotique-toulouse", "tableau-electrique-toulouse"],
    cta: "Un projet d'éclairage ? Parlons-en",
  },
  {
    slug: "domotique-toulouse",
    name: "Domotique",
    shortName: "Domotique",
    keyword: "domotique électricien",
    h1: "Domotique à Toulouse : éclairage, chauffage et volets pilotés",
    metaTitle: "Domotique à Toulouse – Maison connectée | E-CONNEX",
    metaDescription:
      "Installation domotique à Toulouse : pilotage de l'éclairage, du chauffage et des volets roulants, scénarios, gestion d'énergie. Solutions simples et fiables.",
    summary: "Volets, éclairage et chauffage pilotés, avec des systèmes qui marchent encore si la box ou l'appli lâche.",
    intro:
      "Je pose des systèmes qui continuent de marcher avec les interrupteurs si la box ou l'appli lâche. Le pilotage à distance est un plus, pas une condition.",
    visual: "fiche",
    facts: [
      ["Volets", "Centralisation, programmation"],
      ["Éclairage", "Scénarios, variation, détecteurs"],
      ["Chauffage", "Programmation par zone"],
      ["Sans internet", "Les interrupteurs marchent toujours"],
    ],
    blocks: [
      {
        type: "cards",
        heading: "Ce que l'on peut automatiser",
        cards: [
          { title: "Volets roulants", text: "Centralisation, ouverture programmée, fermeture générale d'un seul geste." },
          { title: "Éclairage", text: "Scénarios, variation, détecteurs de présence, extinction générale en sortant." },
          { title: "Chauffage", text: "Programmation par zone, pilotage à distance des radiateurs ou du plancher chauffant." },
          { title: "Gestion d'énergie", text: "Délestage, suivi des consommations, charge du véhicule en heures creuses." },
        ],
      },
      {
        type: "text",
        heading: "Neuf ou existant",
        paragraphs: [
          "En construction ou en rénovation complète, on prévoit le câblage dès le départ. Dans un logement existant, des modules sans fil permettent d'ajouter des fonctions sans saignées. Je vous conseille selon votre installation et votre budget.",
        ],
      },
    ],
    faqs: [
      { q: "Que se passe-t-il si internet est coupé ?", a: "Les systèmes que je pose gardent un fonctionnement local : les interrupteurs et les programmations continuent de marcher. Seul le pilotage à distance est indisponible." },
      { q: "Peut-on commencer petit ?", a: "Oui. Beaucoup de gens commencent par les volets ou le chauffage, puis complètent plus tard. Je choisis un système qui permet d'évoluer." },
    ],
    related: ["eclairage-led-toulouse", "borne-recharge-toulouse", "renovation-electrique-toulouse"],
    cta: "Un projet de domotique ? Parlons-en",
  },
  {
    slug: "vmc-toulouse",
    name: "VMC",
    shortName: "VMC",
    keyword: "installation VMC",
    h1: "Installation et raccordement de VMC à Toulouse",
    metaTitle: "Installation de VMC à Toulouse – Simple flux, hygro | E-CONNEX",
    metaDescription:
      "Pose et raccordement électrique de VMC simple flux et hygroréglable à Toulouse : remplacement de caisson, circuit dédié, bouches d'extraction. Devis gratuit.",
    summary: "Pose, remplacement et raccordement de VMC simple flux et hygroréglable, sur circuit dédié.",
    intro:
      "Une VMC qui tourne bien, c'est moins de buée sur les fenêtres et moins de taches noires au plafond de la salle de bains. Je pose ou je remplace la vôtre et je la raccorde sur un circuit protégé.",
    visual: "fiche",
    facts: [
      ["Types", "Simple flux, hygroréglable"],
      ["Circuit", "Dédié, sans interrupteur"],
      ["Travaux", "Pose ou remplacement de caisson"],
      ["Accès", "Prévu pour l'entretien"],
    ],
    blocks: [
      {
        type: "list",
        heading: "Quand intervenir",
        items: [
          "buée qui reste sur les fenêtres, traces de moisissure dans la salle de bains ;",
          "caisson bruyant ou à l'arrêt ;",
          "rénovation de salle de bains ou de cuisine ;",
          "construction neuve ou création d'une pièce d'eau.",
        ],
      },
      {
        type: "text",
        heading: "Ce que comprend l'installation",
        paragraphs: [
          "Pose du caisson dans les combles ou un faux plafond, gaines vers les pièces humides, bouches d'extraction adaptées, entrées d'air dans les pièces sèches, puis raccordement sur un circuit dédié au tableau, avec un accès pour l'entretien.",
        ],
      },
    ],
    faqs: [
      { q: "Simple flux ou hygroréglable ?", a: "La VMC hygroréglable adapte le débit à l'humidité et fait perdre moins de chaleur. C'est le choix le plus courant en rénovation. Je vous conseille selon le logement." },
      { q: "Peut-on arrêter la VMC ?", a: "Non, une VMC doit tourner en continu. C'est pour ça qu'elle est raccordée sur un circuit dédié, sans interrupteur." },
    ],
    related: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "domotique-toulouse"],
    cta: "Une VMC à poser ou remplacer ? Parlons-en",
  },
  {
    slug: "attestation-consuel-toulouse",
    name: "Attestation Consuel",
    shortName: "Consuel",
    keyword: "attestation Consuel",
    h1: "Attestation Consuel à Toulouse : préparation et dépôt du dossier",
    metaTitle: "Attestation Consuel à Toulouse – Mise en service | E-CONNEX",
    metaDescription:
      "Attestation de conformité Consuel pour installation neuve ou rénovation totale à Toulouse : préparation du dossier, dépôt, suivi de la visite et mise en service.",
    summary: "Pour une installation neuve ou entièrement rénovée, je prépare le dossier Consuel, je le dépose et je le suis.",
    intro:
      "L'attestation de conformité visée par le Consuel est nécessaire pour obtenir la mise en service d'une installation neuve ou entièrement rénovée. Je m'en occupe du dossier jusqu'au visa.",
    visual: "photo",
    image: "/images/realisations/facade-eclairage-nuit.webp",
    imageAlt: "Façade de maison neuve éclairée de nuit, côté garage",
    imageSpec: "Maison neuve · mise en service",
    facts: [
      ["Quand", "Neuf ou rénovation totale"],
      ["Dossier", "Préparé et déposé"],
      ["Visite", "Présent si le Consuel en programme une"],
      ["Réserves", "Corrigées rapidement"],
    ],
    blocks: [
      {
        type: "text",
        heading: "Qu'est-ce que le Consuel",
        paragraphs: [
          "Le Consuel (Comité national pour la sécurité des usagers de l'électricité) vise les attestations de conformité des installations électriques. Sans cette attestation, le gestionnaire de réseau ne met pas en service une installation neuve.",
        ],
      },
      {
        type: "list",
        heading: "Quand est-elle obligatoire",
        items: [
          "construction neuve (maison, local, bâtiment) ;",
          "rénovation totale d'une installation ayant nécessité une mise hors tension par le gestionnaire de réseau ;",
          "certaines installations de production, comme le photovoltaïque raccordé au réseau.",
        ],
      },
      {
        type: "steps",
        heading: "Ce que je prends en charge",
        steps: [
          { title: "Dossier technique", text: "Schémas, liste des circuits et des protections, choix du bon formulaire d'attestation." },
          { title: "Dépôt et visite", text: "Dépôt de l'attestation et présence lors de la visite de contrôle si le Consuel en programme une." },
          { title: "Levée des réserves", text: "Si le contrôleur relève un point, je le corrige rapidement pour obtenir le visa." },
        ],
      },
    ],
    faqs: [
      { q: "Combien de temps faut-il pour obtenir le Consuel ?", a: "Ça dépend de la charge du Consuel et d'une éventuelle visite. Je dépose le dossier dès la fin des travaux pour ne pas retarder la mise en service." },
      { q: "Le Consuel est-il nécessaire pour un simple changement de tableau ?", a: "Non, pas dans la plupart des cas. Il est requis pour les installations neuves et les rénovations totales avec mise hors tension par le gestionnaire de réseau." },
    ],
    related: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse"],
    cta: "Une mise en service à préparer ? Parlons-en",
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
