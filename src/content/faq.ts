import type { Faq } from "./services";

export type FaqGroup = { id: string; title: string; items: Faq[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "devis",
    title: "Devis et tarifs",
    items: [
      { q: "Le devis est-il vraiment gratuit ?", a: "Oui. La visite et le devis sont gratuits et sans engagement. Chaque poste est détaillé (matériel, main-d’œuvre, options) : vous savez ce que vous payez." },
      { q: "Pourquoi ne pas afficher de prix sur le site ?", a: "Le prix d’un chantier électrique dépend de l’état de l’existant, du support (placo, brique, pierre), de l’accessibilité et du matériel choisi. Un prix affiché sans visite serait soit faux, soit gonflé pour couvrir les imprévus. Je fais un devis précis après avoir vu les lieux." },
      { q: "La TVA est-elle appliquée ?", a: "E-CONNEX est une entreprise individuelle : la TVA n’est pas applicable (article 293 B du CGI). Le montant indiqué sur le devis est donc le montant que vous payez." },
      { q: "Le prix d’un dépannage est-il annoncé avant ?", a: "Oui. Le coût du déplacement et du diagnostic est annoncé au téléphone, avant l’intervention. Si une réparation plus importante est nécessaire, vous recevez un devis avant tout travaux." },
    ],
  },
  {
    id: "normes",
    title: "Normes et sécurité",
    items: [
      { q: "Qu’est-ce que la norme NF C 15-100 ?", a: "C’est la norme qui encadre les installations électriques basse tension dans les logements : nombre de prises et de circuits, protections, volumes de sécurité dans les pièces d’eau, mise à la terre. Mes installations y sont conformes." },
      { q: "Qu’est-ce que l’attestation Consuel ?", a: "C’est l’attestation de conformité visée par le Consuel. Elle est nécessaire pour mettre en service une installation neuve ou entièrement rénovée. Je prépare et je dépose le dossier pour vous." },
      { q: "Mon installation est ancienne, faut-il tout refaire ?", a: "Pas forcément. Après diagnostic, je sépare ce qui est dangereux, à faire en premier, de ce qui relève du confort. Souvent, un tableau neuf, une terre correcte et la reprise de quelques circuits suffisent." },
      { q: "Êtes-vous assuré ?", a: "Oui. Mes travaux sont couverts par une assurance décennale. Je joins l’attestation au devis sur demande." },
    ],
  },
  {
    id: "clients",
    title: "Clients et chantiers",
    items: [
      { q: "Intervenez-vous pour les professionnels et les copropriétés ?", a: "Oui : maisons, appartements, bureaux, boutiques, locaux d’activité et parties communes de copropriétés. En copropriété, je travaille avec le syndic ou le conseil syndical." },
      { q: "Comment se passe un chantier chez moi ?", a: "On fixe les dates ensemble. Je protège les sols et le mobilier, je range chaque soir et je nettoie en fin de chantier. À la fin, je vous explique l’installation et le repérage du tableau." },
      { q: "Travaillez-vous avec d’autres artisans ?", a: "Oui, régulièrement : plaquistes, plombiers, cuisinistes, constructeurs. Je cale avec eux les passages de câbles et les réservations, pour éviter les reprises." },
    ],
  },
  {
    id: "zone",
    title: "Zone et horaires",
    items: [
      { q: "Dans quelle zone intervenez-vous ?", a: "Je suis installé à Gratentour, au nord de Toulouse. Je travaille dans toute l’agglomération toulousaine et en Occitanie (Montauban, Albi, Castres, Carcassonne, Auch, Foix, Tarbes…) jusqu’à Pau. Je dépanne à Toulouse et dans le nord de l’agglomération ; ailleurs, je fais des chantiers planifiés." },
      { q: "Quels sont vos horaires ?", a: "Du lundi au jeudi de 8h30 à 18h30, le vendredi de 8h30 à 16h00. Fermé le samedi et le dimanche." },
      { q: "Proposez-vous un service d’urgence 24h/24 ?", a: "Non. Je ne fais pas d’astreinte la nuit ni le week-end. En cas de danger, coupez le disjoncteur général et appelez le 18 ou le 112." },
    ],
  },
  {
    id: "borne",
    title: "Bornes de recharge",
    items: [
      { q: "Installez-vous des bornes de recharge ?", a: "Oui, en maison individuelle, en copropriété et en entreprise, avec une ligne dédiée, les protections adaptées et la mise en service avec votre véhicule." },
      { q: "Ma copropriété peut-elle refuser l’installation d’une borne ?", a: "Le droit à la prise permet à un copropriétaire ou à un locataire d’équiper sa place. Le syndic doit être informé au préalable et ne peut s’y opposer que pour un motif sérieux et légitime. Je vous aide à préparer le dossier technique." },
      { q: "Quelle puissance faut-il prévoir ?", a: "Pour la plupart des maisons, 7,4 kW en monophasé suffisent pour recharger la nuit. Je vérifie l’abonnement et le tableau avant de vous conseiller." },
    ],
  },
];

export const HOME_FAQ = [
  FAQ_GROUPS[0].items[0],
  FAQ_GROUPS[2].items[0],
  FAQ_GROUPS[1].items[1],
  FAQ_GROUPS[1].items[2],
  FAQ_GROUPS[3].items[0],
  FAQ_GROUPS[4].items[0],
];
