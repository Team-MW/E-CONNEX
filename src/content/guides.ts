export type GuideSection = { heading: string; paragraphs?: string[]; list?: string[] };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  category: string;
  image: string;
  imageAlt: string;
  sections: GuideSection[];
  relatedService: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "disjoncteur-qui-saute",
    title: "Disjoncteur qui saute : comprendre la cause et savoir quoi faire",
    metaTitle: "Disjoncteur qui saute : causes et que faire | E-CONNEX",
    metaDescription:
      "Disjoncteur général, différentiel ou divisionnaire qui saute : comment identifier la cause, les bons réflexes à avoir et quand appeler un électricien.",
    excerpt:
      "Différentiel, disjoncteur divisionnaire ou disjoncteur d'abonné : chacun saute pour une raison différente. Voici comment s'y retrouver.",
    date: "2026-11-11",
    readingMinutes: 5,
    category: "Dépannage",
    image: "/images/realisations/tableau-electrique-maison-neuve.webp",
    imageAlt: "Tableau électrique avec rangées de disjoncteurs étiquetés",
    relatedService: "depannage-electrique-toulouse",
    sections: [
      {
        heading: "D'abord : quel appareil a sauté ?",
        paragraphs: [
          "Dans un tableau, trois types d'appareils peuvent couper le courant. Les identifier, c'est déjà avoir fait la moitié du diagnostic.",
        ],
        list: [
          "Le disjoncteur d'abonné (ou de branchement), souvent près du compteur : il coupe tout le logement quand la puissance de l'abonnement est dépassée ou en cas de défaut important.",
          "Un interrupteur différentiel 30 mA, reconnaissable à son bouton « test » : il protège les personnes et coupe un groupe de circuits lorsqu'il détecte une fuite de courant.",
          "Un disjoncteur divisionnaire, un par circuit : il coupe un seul circuit en cas de surcharge ou de court-circuit.",
        ],
      },
      {
        heading: "Le disjoncteur d'abonné saute : surcharge de puissance",
        paragraphs: [
          "Si tout le logement s'éteint quand le four, le lave-linge et le chauffage tournent en même temps, c'est généralement que la puissance appelée dépasse celle de votre abonnement. Les solutions : décaler certains usages, installer un délesteur, ou augmenter la puissance souscrite si c'est justifié.",
        ],
      },
      {
        heading: "Un différentiel saute : fuite de courant",
        paragraphs: [
          "C'est le cas le plus fréquent. Un différentiel saute quand une partie du courant s'échappe vers la terre : appareil défectueux, humidité dans une boîte de dérivation ou une prise extérieure, câble abîmé.",
          "Le bon réflexe : débranchez tous les appareils des circuits concernés, réarmez, puis rebranchez-les un par un. Si le différentiel saute au branchement d'un appareil précis, c'est lui le coupable. S'il saute à vide, le défaut est dans l'installation : il faut un électricien.",
        ],
      },
      {
        heading: "Un disjoncteur divisionnaire saute : surcharge ou court-circuit",
        paragraphs: [
          "S'il saute quand vous branchez un radiateur d'appoint sur un circuit déjà chargé, c'est une surcharge : trop d'appareils sur le même circuit. S'il saute instantanément, même à vide, il s'agit probablement d'un court-circuit. Dans ce cas, ne réarmez pas en boucle.",
        ],
      },
      {
        heading: "Quand appeler un électricien sans attendre",
        list: [
          "odeur de brûlé, traces noires ou chaleur anormale sur une prise ou le tableau ;",
          "un appareil qui ressaute immédiatement à vide ;",
          "des déclenchements répétés sans cause identifiable ;",
          "un tableau ancien sans différentiel 30 mA.",
        ],
        paragraphs: [
          "En cas de danger, coupez le disjoncteur général si vous pouvez le faire sans risque. En cas d'incendie, appelez le 18 ou le 112.",
        ],
      },
    ],
  },
  {
    slug: "renovation-electrique-signes",
    title: "Maison ancienne : 7 signes qu'il faut revoir l'installation électrique",
    metaTitle: "Rénovation électrique : 7 signes qu'il est temps | E-CONNEX",
    metaDescription:
      "Fusibles en porcelaine, prises sans terre, multiprises en cascade… Les signes qui montrent qu'une installation électrique ancienne doit être mise en sécurité ou rénovée.",
    excerpt:
      "Une installation qui fonctionne n'est pas forcément sûre. Voici les signaux à repérer dans une maison ou un appartement ancien.",
    date: "2026-10-14",
    readingMinutes: 4,
    category: "Rénovation",
    image: "/images/realisations/ab-fils-avant.webp",
    imageAlt: "Fils électriques emmêlés sortant d'une ouverture de cloison",
    relatedService: "mise-aux-normes-electrique-toulouse",
    sections: [
      {
        heading: "Une installation qui fonctionne n'est pas forcément sûre",
        paragraphs: [
          "Dans beaucoup de logements construits avant les années 1990, l'électricité « marche » depuis des décennies. Mais les usages ont changé : plus d'appareils, plus de puissance, plus d'écrans et de chargeurs. Et les protections de l'époque ne protègent pas les personnes comme aujourd'hui.",
        ],
      },
      {
        heading: "Les 7 signes à repérer",
        list: [
          "Des fusibles à broche ou en porcelaine dans le tableau.",
          "Aucun interrupteur différentiel 30 mA (le module avec un bouton « test »).",
          "Des prises à deux trous, sans broche de terre, dans les pièces de vie.",
          "Des multiprises branchées les unes sur les autres faute de prises.",
          "Des prises ou interrupteurs trop proches de la douche ou de la baignoire.",
          "Des fils en tissu, des boîtiers fendus ou des conducteurs apparents.",
          "Des disjoncteurs qui sautent régulièrement, des lumières qui baissent quand un appareil démarre.",
        ],
      },
      {
        heading: "Mise en sécurité ou rénovation complète ?",
        paragraphs: [
          "Tous ces signes n'appellent pas une rénovation totale. Souvent, un tableau neuf avec différentiels 30 mA, une prise de terre correcte et la reprise des circuits les plus faibles suffisent à rendre l'installation sûre. La rénovation complète se justifie quand les conducteurs eux-mêmes sont en mauvais état, ou à l'occasion de gros travaux.",
          "Le bon point de départ est un diagnostic sur place, qui permet de distinguer ce qui est prioritaire de ce qui peut attendre.",
        ],
      },
      {
        heading: "Vente ou location : le diagnostic obligatoire",
        paragraphs: [
          "Pour vendre ou louer un logement dont l'installation a plus de 15 ans, un diagnostic électrique réalisé par un diagnostiqueur certifié est obligatoire. Il ne vous oblige pas à faire des travaux en cas de vente, mais un rapport chargé d'anomalies pèse souvent dans la négociation. En location, le logement doit être décent, ce qui suppose une installation sans danger.",
        ],
      },
    ],
  },
  {
    slug: "borne-recharge-copropriete",
    title: "Borne de recharge en copropriété : les étapes, du syndic à la mise en service",
    metaTitle: "Borne de recharge en copropriété : mode d'emploi | E-CONNEX",
    metaDescription:
      "Installer une borne de recharge sur sa place de parking en copropriété : droit à la prise, information du syndic, solution individuelle ou collective, étapes techniques.",
    excerpt:
      "Le droit à la prise permet d'équiper sa place. Voici comment se passe concrètement une installation en copropriété.",
    date: "2026-09-16",
    readingMinutes: 5,
    category: "Bornes",
    image: "/images/realisations/tableau-electrique-gestion-energie.webp",
    imageAlt: "Tableau électrique avec module de gestion d'énergie",
    relatedService: "borne-recharge-toulouse",
    sections: [
      {
        heading: "Le droit à la prise",
        paragraphs: [
          "En copropriété, un copropriétaire, ou un locataire avec l'accord de son bailleur, peut faire installer à ses frais une borne de recharge sur sa place de stationnement. Le syndic doit être informé au préalable. Il ne peut s'opposer à l'installation que pour un motif sérieux et légitime, par exemple si une installation collective est déjà prévue.",
        ],
      },
      {
        heading: "Solution individuelle ou collective ?",
        paragraphs: [
          "Deux approches coexistent. La borne individuelle est raccordée sur votre propre compteur (ou un compteur dédié) : c'est la solution la plus rapide quand vous êtes le premier à vous équiper. L'infrastructure collective prévoit un réseau pour l'ensemble du parking, sur lequel chaque résident vient ensuite raccorder sa borne : c'est plus cohérent quand plusieurs copropriétaires sont intéressés, mais cela passe par un vote en assemblée générale.",
        ],
      },
      {
        heading: "Les étapes d'une installation individuelle",
        list: [
          "Visite technique : distance entre votre compteur et votre place, cheminement possible des câbles dans les parties communes, puissance disponible.",
          "Devis et dossier technique : descriptif des travaux, plan de cheminement, matériel.",
          "Information du syndic, avec le dossier technique.",
          "Travaux : pose de la ligne, des protections et de la borne.",
          "Mise en service et essais avec votre véhicule, programmation éventuelle en heures creuses.",
        ],
      },
      {
        heading: "Les points techniques à ne pas négliger",
        paragraphs: [
          "En parking souterrain, le cheminement des câbles et le respect des règles de sécurité incendie demandent une attention particulière. La puissance de votre abonnement doit aussi être vérifiée : un délesteur ou une charge programmée la nuit évite souvent de devoir l'augmenter.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}
