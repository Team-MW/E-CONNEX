export type Faq = { q: string; a: string };

export type Block =
  | { type: "text"; heading: string; paragraphs: string[] }
  | { type: "list"; heading: string; intro?: string; items: string[]; outro?: string }
  | { type: "steps"; heading: string; intro?: string; steps: { title: string; text: string }[] }
  | { type: "cards"; heading: string; intro?: string; cards: { title: string; text: string }[] }
  | { type: "callout"; heading: string; text: string; tone?: "info" | "warning" };

export type Service = {
  slug: string;
  /** Code court façon repère de tableau (Q1, Q2…) */
  code: string;
  name: string;
  shortName: string;
  /** Mot-clé principal ciblé */
  keyword: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  blocks: Block[];
  faqs: Faq[];
  related: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "renovation-electrique-toulouse",
    code: "Q1",
    name: "Installation neuve et rénovation électrique",
    shortName: "Rénovation électrique",
    keyword: "rénovation électrique",
    h1: "Installation électrique neuve et rénovation complète à Toulouse",
    metaTitle: "Rénovation électrique à Toulouse – Installation neuve | E-CONNEX",
    metaDescription:
      "Électricien à Toulouse pour installation neuve et rénovation électrique complète : tableau, circuits, prises, éclairage, mise en service et Consuel. Devis gratuit et détaillé.",
    summary:
      "Du tableau à la dernière prise : une installation complète, conforme NF C 15-100, pensée pièce par pièce avec vous.",
    intro:
      "Maison neuve, appartement ancien à recâbler, local professionnel ou parties communes : nous réalisons l'installation de A à Z, du tableau de répartition jusqu'à la mise en service, avec l'attestation Consuel quand elle est requise.",
    image: "/images/realisations/salon-niches-eclairees.webp",
    imageAlt: "Mur de salon avec niches éclairées par spots encastrés et deux suspensions LED",
    highlights: ["Plan pièce par pièce", "Tableau 30 mA neuf", "Consuel inclus si requis"],
    blocks: [
      {
        type: "text",
        heading: "Une installation qui part de votre façon de vivre",
        paragraphs: [
          "Avant de tirer le moindre câble, nous faisons le tour du logement avec vous. Où se placent le canapé, le lit, le plan de travail ? Où faut-il un va-et-vient, une prise USB, un point lumineux extérieur ? C'est ce plan qui fixe le devis, pas un forfait standard.",
          "Le résultat : des prises là où vous en avez besoin, des circuits correctement répartis, et un tableau lisible dans lequel chaque disjoncteur est repéré.",
        ],
      },
      {
        type: "cards",
        heading: "Pour quels chantiers ?",
        cards: [
          { title: "Maison individuelle", text: "Construction neuve ou rénovation lourde, en lien avec votre constructeur ou vos autres artisans." },
          { title: "Appartement ancien", text: "Recâblage complet, remplacement du tableau, création de circuits spécialisés." },
          { title: "Local professionnel", text: "Boutiques, bureaux, cabinets : éclairage, prises, circuits dédiés au matériel." },
          { title: "Copropriété", text: "Parties communes, éclairage des circulations, colonnes et locaux techniques." },
        ],
      },
      {
        type: "steps",
        heading: "Le déroulement d'une rénovation complète",
        steps: [
          { title: "Diagnostic de l'existant", text: "État des câbles, de la terre, du tableau et des protections. Ce qui peut être conservé l'est : on ne refait pas pour refaire." },
          { title: "Plan et devis détaillé", text: "Circuits, prises, points lumineux, emplacement du tableau et de la GTL. Chaque poste est chiffré ligne par ligne, sans frais d'étude." },
          { title: "Travaux", text: "Saignées ou goulottes selon le support, tirage des câbles, tableau avec interrupteurs différentiels 30 mA, liaison à la terre. Chantier protégé et rangé chaque soir." },
          { title: "Essais et mise en service", text: "Contrôles d'isolement et de continuité, repérage du tableau, explications, puis dépôt de l'attestation Consuel lorsqu'elle est nécessaire." },
        ],
      },
      {
        type: "list",
        heading: "Pourquoi rénover l'électricité d'un logement ancien",
        intro: "Dans les logements construits avant les années 1990, on retrouve souvent :",
        items: [
          "des fusibles à broche ou en porcelaine à la place de disjoncteurs ;",
          "des prises sans terre, notamment dans les chambres et le séjour ;",
          "trop peu de circuits, donc des multiprises en cascade et des circuits surchargés ;",
          "aucune protection différentielle 30 mA, qui protège pourtant les personnes.",
        ],
        outro:
          "Ces points augmentent le risque d'électrisation et d'incendie. Une rénovation remet l'installation au niveau de la norme NF C 15-100 actuelle.",
      },
      {
        type: "callout",
        heading: "Pensez à demain",
        text: "Une rénovation est le bon moment pour prévoir une ligne dédiée à une future borne de recharge, des prises USB, des volets roulants motorisés ou un éclairage extérieur. Ajouter ces circuits plus tard coûte bien plus cher.",
      },
    ],
    faqs: [
      { q: "Faut-il quitter le logement pendant les travaux ?", a: "Pas forcément. En organisant le chantier pièce par pièce, on peut laisser une partie du logement alimentée. Nous en parlons dès la visite pour trouver l'organisation la moins contraignante." },
      { q: "Combien de temps dure une rénovation électrique ?", a: "Cela dépend de la surface, de l'état de l'existant et du type de support (placo, brique, pierre). La durée est indiquée précisément sur le devis, après la visite." },
      { q: "Intervenez-vous en copropriété ?", a: "Oui, aussi bien dans les appartements que dans les parties communes. Pour les parties communes, nous travaillons avec le syndic ou le conseil syndical." },
      { q: "L'attestation Consuel est-elle comprise ?", a: "Quand elle est obligatoire (installation neuve ou rénovation totale avec mise hors tension par le fournisseur), nous préparons et déposons le dossier. Son coût figure sur le devis." },
    ],
    related: ["tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "attestation-consuel-toulouse"],
  },
  {
    slug: "mise-aux-normes-electrique-toulouse",
    code: "Q2",
    name: "Mise aux normes NF C 15-100",
    shortName: "Mise aux normes",
    keyword: "mise aux normes électrique",
    h1: "Mise aux normes électrique NF C 15-100 à Toulouse",
    metaTitle: "Mise aux normes électrique NF C 15-100 à Toulouse | E-CONNEX",
    metaDescription:
      "Mise en sécurité et mise aux normes NF C 15-100 à Toulouse : diagnostic, correction des anomalies avant vente ou location, terre, différentiels 30 mA. Devis gratuit.",
    summary:
      "Diagnostic, mise en sécurité puis mise en conformité : on traite d'abord ce qui protège, ensuite ce qui améliore le confort.",
    intro:
      "Vente, location, achat d'un logement ancien ou simple inquiétude : nous contrôlons votre installation, nous vous disons ce qui est dangereux et ce qui peut attendre, puis nous corrigeons les anomalies.",
    image: "/images/realisations/tableau-electrique-gestion-energie.webp",
    imageAlt: "Tableau électrique avec interrupteurs différentiels 30 mA et module de gestion d'énergie",
    highlights: ["Priorité à la sécurité", "Correction des diagnostics", "Devis séparé confort / sécurité"],
    blocks: [
      {
        type: "list",
        heading: "Les signes qui doivent vous alerter",
        items: [
          "fusibles en porcelaine ou tableau sans interrupteur différentiel 30 mA ;",
          "prises sans terre, ou qui chauffent quand un appareil est branché ;",
          "disjoncteur qui saute régulièrement, multiprises branchées en cascade ;",
          "prises ou interrupteurs trop proches de la douche ou de la baignoire ;",
          "fils apparents, boîtiers abîmés, odeur de brûlé près d'une prise ou du tableau.",
        ],
      },
      {
        type: "cards",
        heading: "Ce que nous contrôlons",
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
        heading: "Mise en sécurité ou mise en conformité complète ?",
        paragraphs: [
          "Après le diagnostic, le devis distingue clairement deux niveaux. La mise en sécurité regroupe ce qui protège les personnes et prévient l'incendie : c'est prioritaire. La mise en conformité complète ajoute ce qui améliore le confort et l'usage, et peut être programmée plus tard.",
          "Vous décidez en connaissance de cause, sans pression et sans travaux inutiles.",
        ],
      },
      {
        type: "callout",
        heading: "Vente ou location",
        text: "Le diagnostic électrique est obligatoire lorsque l'installation a plus de 15 ans. Si le rapport signale des anomalies, nous pouvons les corriger et vous remettre une facture détaillée des travaux réalisés.",
        tone: "info",
      },
    ],
    faqs: [
      { q: "La mise aux normes est-elle obligatoire ?", a: "Il n'existe pas d'obligation générale de remettre un logement existant aux normes actuelles. En revanche, une installation dangereuse doit être mise en sécurité, et un bailleur doit fournir un logement décent, ce qui inclut une installation électrique sans danger." },
      { q: "Le diagnostic est-il payant ?", a: "La visite et le devis sont gratuits. Si vous avez besoin d'un diagnostic immobilier officiel (vente ou location), il doit être réalisé par un diagnostiqueur certifié ; nous intervenons ensuite pour corriger les anomalies." },
      { q: "Faut-il tout refaire ?", a: "Rarement. Souvent, le remplacement du tableau, la création d'une terre correcte et la reprise de quelques circuits suffisent à rendre l'installation sûre." },
    ],
    related: ["tableau-electrique-toulouse", "renovation-electrique-toulouse", "depannage-electrique-toulouse"],
  },
  {
    slug: "tableau-electrique-toulouse",
    code: "Q3",
    name: "Tableau électrique",
    shortName: "Tableau électrique",
    keyword: "remplacement tableau électrique",
    h1: "Remplacement et mise à niveau de tableau électrique à Toulouse",
    metaTitle: "Remplacement de tableau électrique à Toulouse | E-CONNEX",
    metaDescription:
      "Remplacement de tableau électrique à Toulouse : tableau neuf avec différentiels 30 mA, disjoncteurs repérés, parafoudre si besoin. Intervention en général sur une journée.",
    summary:
      "Le tableau est le cœur de l'installation. Nous le remplaçons, le modernisons ou l'agrandissons, avec un repérage clair de chaque circuit.",
    intro:
      "Un tableau vétuste, saturé ou qui disjoncte sans arrêt rend l'installation inconfortable et parfois dangereuse. Nous posons un tableau neuf, dimensionné avec de la réserve pour vos projets.",
    image: "/images/realisations/tableau-electrique-repere.webp",
    imageAlt: "Tableau électrique Legrand dont chaque disjoncteur est étiqueté par pièce",
    highlights: ["En général en une journée", "Chaque circuit repéré", "Réserve pour l'avenir"],
    blocks: [
      {
        type: "list",
        heading: "Quand faut-il remplacer son tableau ?",
        items: [
          "il contient encore des fusibles à cartouche ou en porcelaine ;",
          "il n'y a pas d'interrupteur différentiel 30 mA ;",
          "le disjoncteur saute dès que plusieurs appareils fonctionnent ;",
          "le tableau chauffe, grésille ou sent le brûlé ;",
          "vous ajoutez une cuisine, une pompe à chaleur, une climatisation ou une borne de recharge.",
        ],
      },
      {
        type: "steps",
        heading: "Comment se passe le remplacement",
        steps: [
          { title: "Diagnostic", text: "Identification de chaque circuit, contrôle de la terre et des câbles d'arrivée." },
          { title: "Pose du tableau neuf", text: "Coffret dimensionné avec des emplacements libres, interrupteurs différentiels 30 mA, un disjoncteur par circuit, parafoudre selon la situation." },
          { title: "Repérage et explications", text: "Chaque disjoncteur est étiqueté (cuisine, chambres, chauffe-eau…). On vous montre comment couper un circuit et réarmer après un déclenchement." },
        ],
      },
      {
        type: "callout",
        heading: "Transparence sur l'existant",
        text: "Si le diagnostic révèle des circuits dangereux en aval du tableau, nous vous le signalons. Une mise en sécurité plus large peut alors être proposée, chiffrée à part.",
        tone: "warning",
      },
    ],
    faqs: [
      { q: "Combien de temps dure le remplacement d'un tableau ?", a: "Pour un logement standard, en général dans la journée. La coupure de courant est limitée au temps des travaux sur le tableau." },
      { q: "Mon disjoncteur saute souvent : faut-il changer le tableau ?", a: "Pas toujours. Cela peut venir d'un appareil défectueux ou d'un circuit surchargé. Nous cherchons la cause avant de proposer un remplacement." },
      { q: "Le nouveau tableau est-il garanti ?", a: "Oui. Le matériel bénéficie de la garantie fabricant et nos travaux sont couverts par notre assurance décennale." },
    ],
    related: ["mise-aux-normes-electrique-toulouse", "depannage-electrique-toulouse", "borne-recharge-toulouse"],
  },
  {
    slug: "depannage-electrique-toulouse",
    code: "Q4",
    name: "Dépannage électrique",
    shortName: "Dépannage",
    keyword: "dépannage électrique",
    h1: "Dépannage électrique à Toulouse et au nord de l'agglomération",
    metaTitle: "Dépannage électrique à Toulouse – Panne, disjoncteur | E-CONNEX",
    metaDescription:
      "Électricien pour dépannage à Toulouse : disjoncteur qui saute, panne de courant, prise ou circuit hors service. Recherche de la cause et réparation durable. Prix annoncé avant intervention.",
    summary:
      "Disjoncteur qui saute, pièce sans courant, prise morte : on trouve la cause et on répare proprement.",
    intro:
      "Une panne électrique n'est jamais anodine. Nous cherchons l'origine réelle du problème (défaut d'isolement, humidité, appareil défectueux, circuit surchargé) et nous réparons durablement, sans vous vendre de travaux inutiles.",
    image: "/images/realisations/tableau-electrique-maison-neuve.webp",
    imageAlt: "Tableau électrique de maison neuve avec rangées de disjoncteurs étiquetés",
    highlights: ["Prix annoncé avant intervention", "Recherche de la cause", "Toutes installations"],
    blocks: [
      {
        type: "list",
        heading: "Les pannes les plus fréquentes",
        items: [
          "le disjoncteur général ou un interrupteur différentiel saute sans raison apparente ;",
          "plus de courant dans une pièce ou sur un circuit ;",
          "prises, interrupteurs ou luminaires qui ne répondent plus ;",
          "chauffe-eau, plaque de cuisson ou four non alimenté ;",
          "prise ou tableau qui chauffe, grésille ou dégage une odeur de brûlé.",
        ],
      },
      {
        type: "callout",
        heading: "En attendant notre arrivée",
        text: "En cas d'odeur de brûlé, de fumée ou d'étincelles, coupez le disjoncteur général si vous pouvez le faire sans danger et ne touchez pas à l'appareil concerné. En cas d'incendie, appelez le 18 ou le 112. Si un différentiel saute : débranchez les appareils du circuit et réarmez. Rebranchez-les ensuite un par un : celui qui fait sauter le différentiel est souvent le coupable.",
        tone: "warning",
      },
      {
        type: "steps",
        heading: "Notre façon de dépanner",
        steps: [
          { title: "Écouter et localiser", text: "Au téléphone, quelques questions permettent souvent de cerner le circuit en cause et de vous dire si c'est urgent." },
          { title: "Trouver la cause", text: "Mesures d'isolement, contrôle des connexions et des protections : on ne se contente pas de réarmer." },
          { title: "Réparer durablement", text: "Réparation propre, explication de ce qui s'est passé. Si des travaux complémentaires sont utiles, ils sont proposés à part, jamais imposés." },
        ],
      },
      {
        type: "text",
        heading: "Horaires et secteur de dépannage",
        paragraphs: [
          "Nous intervenons en dépannage du lundi au jeudi de 8h30 à 18h30 et le vendredi de 8h30 à 16h00, à Toulouse et dans le nord de l'agglomération (Gratentour, Castelginest, Saint-Alban, Bruguières, Fenouillet, Aucamville…). Nous ne proposons pas de service d'urgence de nuit ni le week-end.",
        ],
      },
    ],
    faqs: [
      { q: "Intervenez-vous le week-end ?", a: "Non. Nous intervenons du lundi au vendredi aux horaires indiqués. En cas de danger immédiat hors de ces horaires, coupez le courant au disjoncteur général et contactez les secours si nécessaire." },
      { q: "Le prix est-il annoncé à l'avance ?", a: "Oui. Le coût du déplacement et du diagnostic vous est communiqué avant l'intervention. Si une réparation plus importante est nécessaire, vous recevez un devis avant tout travaux." },
      { q: "Dépannez-vous des installations que vous n'avez pas posées ?", a: "Oui, nous intervenons sur toutes les installations, quelle que soit l'entreprise qui les a réalisées." },
    ],
    related: ["tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "renovation-electrique-toulouse"],
  },
  {
    slug: "borne-recharge-toulouse",
    code: "Q5",
    name: "Borne de recharge (IRVE)",
    shortName: "Borne de recharge",
    keyword: "installation borne de recharge",
    h1: "Installation de borne de recharge pour véhicule électrique à Toulouse",
    metaTitle: "Installation de borne de recharge à Toulouse (IRVE) | E-CONNEX",
    metaDescription:
      "Installation de borne de recharge (wallbox) à Toulouse en maison, copropriété et entreprise : étude, ligne dédiée, protections, mise en service. Devis gratuit.",
    summary:
      "Recharger chez soi chaque nuit, en sécurité : étude de l'installation, ligne dédiée, wallbox adaptée et mise en service.",
    intro:
      "Une borne de recharge bien installée, c'est une voiture prête chaque matin sans surcharger votre installation. Nous étudions votre abonnement et votre tableau, puis nous dimensionnons la ligne et choisissons la borne avec vous.",
    image: "/images/realisations/facade-eclairage-nuit.webp",
    imageAlt: "Façade de maison neuve éclairée de nuit, côté garage",
    highlights: ["Maison, copro, entreprise", "Ligne dédiée protégée", "Pilotage heures creuses"],
    blocks: [
      {
        type: "text",
        heading: "Pourquoi pas une simple prise ?",
        paragraphs: [
          "Une prise domestique n'est pas conçue pour délivrer une forte puissance pendant des heures, toutes les nuits. La recharge est lente et la prise peut chauffer. Une wallbox sur une ligne dédiée recharge plusieurs fois plus vite et protège votre installation.",
        ],
      },
      {
        type: "cards",
        heading: "Pour qui ?",
        cards: [
          { title: "Maison individuelle", text: "Borne dans le garage, sous un carport ou en extérieur, au plus près de la place de stationnement." },
          { title: "Copropriété", text: "Borne individuelle sur votre place, ou étude d'une infrastructure collective pour l'ensemble du parking." },
          { title: "Entreprise", text: "Recharge de la flotte, des véhicules des salariés ou des clients, avec gestion de la puissance." },
        ],
      },
      {
        type: "steps",
        heading: "Une installation en trois étapes",
        steps: [
          { title: "Étude", text: "Puissance de l'abonnement, place disponible au tableau, distance jusqu'au point de charge, type de véhicule. On choisit monophasé ou triphasé." },
          { title: "Ligne dédiée et protections", text: "Câble dimensionné, protections adaptées, mise à niveau du tableau s'il est ancien ou plein." },
          { title: "Pose et mise en service", text: "Fixation, raccordement, essais avec votre véhicule. On vous montre comment programmer la charge, par exemple en heures creuses." },
        ],
      },
      {
        type: "text",
        heading: "Copropriété : le droit à la prise",
        paragraphs: [
          "En copropriété, un copropriétaire ou un locataire peut faire installer une borne sur sa place de stationnement. Le syndic doit être informé au préalable et ne peut s'y opposer que pour un motif sérieux et légitime. Nous vous aidons à préparer le dossier technique à transmettre.",
        ],
      },
      {
        type: "callout",
        heading: "Aides financières",
        text: "Selon la période, le type de logement et votre situation, des aides peuvent exister pour l'installation d'une borne. Elles évoluent régulièrement : nous vous fournissons les documents nécessaires pour constituer vos demandes.",
        tone: "info",
      },
    ],
    faqs: [
      { q: "Quelle puissance de borne choisir ?", a: "Pour la plupart des maisons, une wallbox de 7,4 kW en monophasé suffit pour recharger pendant la nuit. Nous vérifions que votre abonnement et votre tableau le permettent." },
      { q: "Faut-il augmenter son abonnement ?", a: "Pas toujours. Un délesteur ou une charge programmée en heures creuses permet souvent de conserver l'abonnement actuel." },
      { q: "Installez-vous des bornes pour les entreprises ?", a: "Oui : parkings de salariés, places clients et flottes de véhicules, avec gestion de la puissance disponible." },
    ],
    related: ["tableau-electrique-toulouse", "renovation-electrique-toulouse", "domotique-toulouse"],
  },
  {
    slug: "eclairage-led-toulouse",
    code: "Q6",
    name: "Éclairage, prises et interrupteurs",
    shortName: "Éclairage LED",
    keyword: "électricien éclairage LED",
    h1: "Éclairage intérieur et extérieur, prises et interrupteurs à Toulouse",
    metaTitle: "Éclairage LED, spots et prises à Toulouse – Électricien | E-CONNEX",
    metaDescription:
      "Spots encastrés, rubans et profilés LED, niches éclairées, éclairage extérieur, prises et va-et-vient : électricien à Toulouse pour particuliers et commerces.",
    summary:
      "Spots, profilés LED encastrés, niches éclairées, façade et jardin : la lumière pensée comme un élément de l'aménagement.",
    intro:
      "Un bon éclairage change complètement une pièce. Nous concevons et posons l'éclairage avec vous : où mettre la lumière, quelle intensité, quelle température de couleur, quelles commandes. Le tout sur des circuits propres et correctement protégés.",
    image: "/images/realisations/profile-led-encastre.webp",
    imageAlt: "Deux lignes de lumière LED encastrées courant du mur au plafond",
    highlights: ["Profilés LED encastrés", "Éclairage extérieur", "Commerces et vitrines"],
    blocks: [
      {
        type: "cards",
        heading: "Ce que nous installons",
        cards: [
          { title: "Spots encastrés", text: "Plafonds, couloirs, cuisines : implantation régulière et sans zone d'ombre." },
          { title: "Profilés et rubans LED", text: "Lignes de lumière encastrées dans le placo, éclairage indirect, niches et étagères." },
          { title: "Éclairage extérieur", text: "Spots en sous-face de toit, appliques, balisage d'allée, détecteurs de présence." },
          { title: "Prises et commandes", text: "Prises supplémentaires, prises USB, va-et-vient, variateurs, interrupteurs connectés." },
        ],
      },
      {
        type: "text",
        heading: "Pour les commerces",
        paragraphs: [
          "En boutique, la lumière fait vendre. Nous travaillons l'éclairage d'ambiance, l'accentuation des produits et l'éclairage des étagères, avec des circuits séparés pour piloter chaque zone. Les travaux peuvent être planifiés hors des horaires d'ouverture quand c'est nécessaire.",
        ],
      },
      {
        type: "callout",
        heading: "Le détail qui compte",
        text: "Les alimentations LED chauffent et vieillissent : nous prévoyons des trappes de visite pour pouvoir les remplacer sans casser le plafond.",
      },
    ],
    faqs: [
      { q: "Peut-on ajouter des spots sans refaire tout le plafond ?", a: "Dans un plafond en plaques de plâtre, oui, la plupart du temps. Dans une dalle béton, il faut souvent passer par un faux plafond. Nous regardons la solution la plus propre lors de la visite." },
      { q: "Quelle température de couleur choisir ?", a: "Un blanc chaud (2700 à 3000 K) pour les pièces de vie et les chambres, un blanc neutre (3500 à 4000 K) pour la cuisine, la salle de bains ou un atelier. Nous vous conseillons selon l'usage." },
    ],
    related: ["renovation-electrique-toulouse", "domotique-toulouse", "tableau-electrique-toulouse"],
  },
  {
    slug: "domotique-toulouse",
    code: "Q7",
    name: "Domotique",
    shortName: "Domotique",
    keyword: "domotique électricien",
    h1: "Domotique à Toulouse : éclairage, chauffage et volets pilotés",
    metaTitle: "Domotique à Toulouse – Maison connectée | E-CONNEX",
    metaDescription:
      "Installation domotique à Toulouse : pilotage de l'éclairage, du chauffage et des volets roulants, scénarios, gestion d'énergie. Solutions simples et fiables.",
    summary:
      "Piloter l'éclairage, le chauffage et les volets, depuis un interrupteur ou un téléphone, avec des solutions simples qui durent.",
    intro:
      "La domotique doit simplifier la vie, pas la compliquer. Nous installons des solutions éprouvées, compatibles avec votre installation, qui continuent de fonctionner normalement avec les interrupteurs si le réseau ou l'application ne répond plus.",
    image: "/images/realisations/couloir-balisage-led.webp",
    imageAlt: "Couloir éclairé par des spots de balisage encastrés en bas de mur",
    highlights: ["Volets et éclairage", "Gestion du chauffage", "Fonctionne sans appli"],
    blocks: [
      {
        type: "cards",
        heading: "Ce que l'on peut automatiser",
        cards: [
          { title: "Volets roulants", text: "Centralisation, ouverture programmée, fermeture générale en un geste." },
          { title: "Éclairage", text: "Scénarios, variation, détecteurs de présence, extinction générale en sortant." },
          { title: "Chauffage", text: "Programmation par zone, pilotage à distance des radiateurs ou du plancher chauffant." },
          { title: "Gestion d'énergie", text: "Délestage, suivi des consommations, charge du véhicule en heures creuses." },
        ],
      },
      {
        type: "text",
        heading: "Neuf ou existant",
        paragraphs: [
          "En construction ou en rénovation complète, on prévoit le câblage dès le départ. Dans un logement existant, des modules sans fil permettent d'ajouter des fonctions sans saignées. Nous vous conseillons selon votre installation et votre budget.",
        ],
      },
    ],
    faqs: [
      { q: "Que se passe-t-il si internet est coupé ?", a: "Les solutions que nous posons gardent un fonctionnement local : les interrupteurs et les programmations continuent de marcher. Seul le pilotage à distance est indisponible." },
      { q: "Peut-on commencer petit ?", a: "Oui. Beaucoup de clients commencent par les volets ou le chauffage, puis complètent plus tard. Nous choisissons un système qui permet d'évoluer." },
    ],
    related: ["eclairage-led-toulouse", "borne-recharge-toulouse", "renovation-electrique-toulouse"],
  },
  {
    slug: "vmc-toulouse",
    code: "Q8",
    name: "VMC",
    shortName: "VMC",
    keyword: "installation VMC",
    h1: "Installation et raccordement de VMC à Toulouse",
    metaTitle: "Installation de VMC à Toulouse – Simple flux, hygro | E-CONNEX",
    metaDescription:
      "Pose et raccordement électrique de VMC simple flux et hygroréglable à Toulouse : remplacement de caisson, circuit dédié, bouches d'extraction. Devis gratuit.",
    summary:
      "Pose, remplacement et raccordement de VMC simple flux et hygroréglable, sur circuit dédié.",
    intro:
      "Une ventilation qui fonctionne bien, c'est moins d'humidité, moins de moisissures et un air plus sain. Nous posons ou remplaçons votre VMC et la raccordons sur un circuit protégé, conformément à la norme.",
    image: "/images/realisations/trappe-de-visite.webp",
    imageAlt: "Trappe de visite posée au plafond pour l'accès aux équipements",
    highlights: ["Simple flux et hygro", "Circuit dédié", "Remplacement de caisson"],
    blocks: [
      {
        type: "list",
        heading: "Quand intervenir ?",
        items: [
          "buée persistante sur les fenêtres, traces de moisissure dans la salle de bains ;",
          "caisson bruyant ou à l'arrêt ;",
          "rénovation de salle de bains ou de cuisine ;",
          "construction neuve ou création d'une pièce d'eau.",
        ],
      },
      {
        type: "text",
        heading: "Ce que comprend l'installation",
        paragraphs: [
          "Pose du caisson dans les combles ou un faux plafond, réseau de gaines vers les pièces humides, bouches d'extraction adaptées, entrées d'air dans les pièces sèches, puis raccordement sur un circuit dédié au tableau avec un accès pour l'entretien.",
        ],
      },
    ],
    faqs: [
      { q: "Simple flux ou hygroréglable ?", a: "La VMC hygroréglable adapte le débit à l'humidité et consomme moins de chauffage. C'est le choix le plus courant en rénovation. Nous vous conseillons selon le logement." },
      { q: "Peut-on arrêter la VMC ?", a: "Non, une VMC doit fonctionner en continu. C'est pour cela qu'elle est raccordée sur un circuit dédié, sans interrupteur de commande." },
    ],
    related: ["renovation-electrique-toulouse", "mise-aux-normes-electrique-toulouse", "domotique-toulouse"],
  },
  {
    slug: "attestation-consuel-toulouse",
    code: "Q9",
    name: "Attestation Consuel",
    shortName: "Consuel",
    keyword: "attestation Consuel",
    h1: "Attestation Consuel à Toulouse : préparation et dépôt du dossier",
    metaTitle: "Attestation Consuel à Toulouse – Mise en service | E-CONNEX",
    metaDescription:
      "Attestation de conformité Consuel pour installation neuve ou rénovation totale à Toulouse : préparation du dossier, dépôt, suivi de la visite et mise en service.",
    summary:
      "Pour une installation neuve ou entièrement rénovée, nous préparons, déposons et suivons votre attestation Consuel.",
    intro:
      "L'attestation de conformité visée par le Consuel est nécessaire pour obtenir la mise en service d'une installation neuve ou entièrement rénovée. Nous nous en chargeons de bout en bout.",
    image: "/images/realisations/maison-neuve-eclairage-exterieur.webp",
    imageAlt: "Maison neuve de nuit éclairée par des spots en sous-face de toit",
    highlights: ["Dossier préparé", "Visite suivie", "Mise en service"],
    blocks: [
      {
        type: "text",
        heading: "Qu'est-ce que le Consuel ?",
        paragraphs: [
          "Le Consuel (Comité national pour la sécurité des usagers de l'électricité) vise les attestations de conformité des installations électriques. Sans cette attestation, le gestionnaire de réseau ne met pas en service une installation neuve.",
        ],
      },
      {
        type: "list",
        heading: "Quand est-elle obligatoire ?",
        items: [
          "construction neuve (maison, local, bâtiment) ;",
          "rénovation totale d'une installation ayant nécessité une mise hors tension par le gestionnaire de réseau ;",
          "certaines installations de production, comme le photovoltaïque raccordé au réseau.",
        ],
      },
      {
        type: "steps",
        heading: "Ce que nous prenons en charge",
        steps: [
          { title: "Dossier technique", text: "Schémas, liste des circuits et des protections, choix du bon formulaire d'attestation." },
          { title: "Dépôt et visite", text: "Dépôt de l'attestation et présence lors de la visite de contrôle si le Consuel en programme une." },
          { title: "Levée des réserves", text: "Si le contrôleur relève un point, nous le corrigeons rapidement pour obtenir le visa." },
        ],
      },
    ],
    faqs: [
      { q: "Combien de temps faut-il pour obtenir le Consuel ?", a: "Cela dépend de la charge du Consuel et de la programmation éventuelle d'une visite. Nous déposons le dossier dès la fin des travaux pour ne pas retarder la mise en service." },
      { q: "Le Consuel est-il nécessaire pour un simple changement de tableau ?", a: "Non, pas dans la plupart des cas. Il est requis pour les installations neuves et les rénovations totales avec mise hors tension par le gestionnaire de réseau." },
    ],
    related: ["renovation-electrique-toulouse", "tableau-electrique-toulouse", "mise-aux-normes-electrique-toulouse"],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
