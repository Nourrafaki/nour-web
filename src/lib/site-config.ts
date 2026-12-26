/**
 * Toutes les informations modifiables du site Nour Web.
 *
 * RÈGLE DES ESPACES À COMPLÉTER
 * Une valeur entre crochets, comme "[E-MAIL]", est une information pas encore
 * fournie. Sur votre PC (npm run dev), elle s'affiche avec un badge « À compléter ».
 * Sur le site en ligne (build de production), le texte correspondant est masqué.
 * Remplacez simplement la valeur ici : le site se met à jour partout.
 */

export type OfferId = "essentiel" | "vitrine" | "ecommerce";

export type Offer = {
  id: OfferId;
  name: string;
  /** Nom court pour les petits écrans. */
  shortName: string;
  /** Besoin exprimé par le visiteur dans le guide « De quoi avez-vous besoin ? ». */
  need: string;
  /** Étape sur la frise de progression. */
  level: string;
  price: string;
  /** Type d'activité à laquelle la formule convient. */
  forWho: string;
  /** Ce que le site permet concrètement au client. */
  result: string;
  /** Éléments inclus CONFIRMÉS. Laisser vide tant que ce n'est pas décidé. */
  included: string[];
  /** Éléments facturés à part, s'ils sont définis. */
  extras: string[];
  /** Délai indicatif confirmé (compté après réception des contenus), ou null. */
  delay: string | null;
  /** Points à décider avant d'afficher le détail (visibles seulement sur votre PC). */
  toDecide: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
  /** Détail facultatif affiché en liste avant la réponse. */
  list?: { title: string; text: string }[];
  /** false = réponse à valider : visible sur votre PC avec un badge, masquée en ligne. */
  confirmed: boolean;
};

export type ComparisonRow = { label: string } & Record<OfferId, boolean | string | null>;

export type AudienceId =
  | "restaurant"
  | "commerce"
  | "boutique"
  | "services"
  | "beaute"
  | "tourisme"
  | "immobilier"
  | "artisans"
  | "formation"
  | "auto";

export type Audience = {
  id: AudienceId;
  label: string;
  /** Résumé affiché sous le nom dans la grille des activités. */
  short: string;
  title: string;
  intro: string;
  /** Ce que le site peut aider à présenter ou à faciliter (exemples concrets). */
  examples: string[];
  /** Contenu de la démonstration fictive, pour les activités sans maquette dédiée. */
  demo?: { name: string; tagline: string; items: string[]; cta: string };
};

/** Contenu du site dans une langue (le français ici, l'arabe dans site-config-ar.ts). */
export type SiteContent = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  contact: { email: string; whatsapp: string; city: string; zone: string; responseDelay: string };
  offers: Offer[];
  comparison: ComparisonRow[];
  audiences: Audience[];
  steps: { title: string; text: string }[];
  payment: string;
  quotePreparation: { weAsk: string[]; quoteStates: string[] };
  about: { bio: string };
  faq: FaqItem[];
  legal: { owner: string; status: string; ice: string; address: string; host: string };
};

const commonDecisions = ["Nombre de séries de modifications", "Langues (FR, AR, EN)"];

/** Éléments qui peuvent être facturés séparément (confirmé). */
const commonExtras = ["Nom de domaine", "Hébergement", "Rédaction des textes", "Création de photos"];

export const siteConfig: SiteContent = {
  name: "Nour Web",
  tagline: "Agence marocaine de création de sites internet",
  description:
    "Nour Web crée des sites web clairs et professionnels pour les restaurants, commerces, prestataires de services et boutiques en ligne au Maroc. Trois formules à prix affichés.",
  /** Adresse finale du site, utilisée pour le référencement. */
  url: "https://[NOM DE DOMAINE]",

  contact: {
    email: "nourweb7@gmail.com",
    /** Format international sans + ni espaces, ex. 212600000000 */
    whatsapp: "212783682252",
    city: "[VILLE]",
    /** Zone d'intervention (confirmée). */
    zone: "Partout au Maroc, à distance",
    /** Délai de réponse que vous pouvez tenir, ex. « 24 heures ouvrées ». */
    responseDelay: "[DÉLAI DE RÉPONSE]",
  },

  offers: [
    {
      id: "essentiel",
      name: "Site Essentiel",
      shortName: "Essentiel",
      need: "Être présent en ligne simplement",
      level: "Présence simple",
      price: "2 000 DH",
      forWho: "Pour une activité qui veut une première présence en ligne simple.",
      result: "Vos clients trouvent l'essentiel au même endroit : qui vous êtes, ce que vous proposez et comment vous joindre.",
      included: [
        "Jusqu'à 3 pages : Accueil, Services, Contact",
        "Design personnalisé selon votre identité",
        "Adapté au téléphone et à l'ordinateur",
        "Formulaire de contact",
        "Bouton WhatsApp",
        "Liens vers vos réseaux sociaux",
      ],
      extras: commonExtras,
      delay: "environ 1 semaine",
      toDecide: commonDecisions,
    },
    {
      id: "vitrine",
      name: "Vitrine professionnelle",
      shortName: "Vitrine",
      need: "Présenter mes services en détail",
      level: "Présentation détaillée",
      price: "3 500 DH",
      forWho:
        "Pour une entreprise qui veut présenter ses services et ses informations sur plusieurs sections ou pages.",
      result: "Chaque service est expliqué clairement, ce qui aide vos clients à comprendre votre offre avant de vous contacter.",
      included: [
        "Jusqu'à 5 pages : Accueil, À propos, Services, Réalisations ou Galerie, Contact",
        "Design personnalisé",
        "Adapté au téléphone et à l'ordinateur",
        "Formulaire de contact",
        "Bouton WhatsApp",
        "Liens vers vos réseaux sociaux",
        "Carte Google Maps intégrée",
        "Optimisation SEO de base",
      ],
      extras: commonExtras,
      delay: "environ 2 semaines",
      toDecide: commonDecisions,
    },
    {
      id: "ecommerce",
      name: "Site e-commerce",
      shortName: "E-commerce",
      need: "Recevoir des commandes en ligne",
      level: "Vente en ligne",
      price: "7 000 DH",
      forWho: "Pour un commerce qui veut présenter ses produits et recevoir des commandes en ligne.",
      result: "Vos produits sont présentés dans un catalogue et vos clients peuvent passer commande en ligne.",
      included: [
        "Les pages principales de votre boutique",
        "Catalogue jusqu'à 30 produits au lancement",
        "Catégories de produits",
        "Panier et commande en ligne",
        "Moyens de contact ou de commande convenus ensemble",
        "Adapté au téléphone et à l'ordinateur",
        "Formation de base pour gérer produits et commandes",
      ],
      extras: [...commonExtras, "Frais liés aux services de paiement"],
      delay: "3 à 4 semaines",
      toDecide: [...commonDecisions, "Moyens de paiement proposés aux clients"],
    },
  ] satisfies Offer[],

  /** Tableau comparatif (true = inclus, false = non inclus, texte = précision, null = à préciser dans le devis). */
  comparison: [
    { label: "Nombre de pages", essentiel: "Jusqu'à 3", vitrine: "Jusqu'à 5", ecommerce: "Pages principales" },
    { label: "Délai indicatif", essentiel: "≈ 1 semaine", vitrine: "≈ 2 semaines", ecommerce: "3 à 4 semaines" },
    { label: "Design personnalisé", essentiel: true, vitrine: true, ecommerce: null },
    { label: "Adapté téléphone et ordinateur", essentiel: true, vitrine: true, ecommerce: true },
    { label: "Formulaire de contact", essentiel: true, vitrine: true, ecommerce: null },
    { label: "Bouton WhatsApp", essentiel: true, vitrine: true, ecommerce: null },
    { label: "Liens vers les réseaux sociaux", essentiel: true, vitrine: true, ecommerce: null },
    { label: "Carte Google Maps", essentiel: false, vitrine: true, ecommerce: null },
    { label: "Optimisation SEO de base", essentiel: false, vitrine: true, ecommerce: null },
    { label: "Catalogue de produits", essentiel: false, vitrine: false, ecommerce: "Jusqu'à 30" },
    { label: "Panier et commande en ligne", essentiel: false, vitrine: false, ecommerce: true },
    { label: "Formation pour gérer la boutique", essentiel: false, vitrine: false, ecommerce: true },
  ] satisfies ComparisonRow[],

  audiences: [
    {
      id: "restaurant",
      label: "Restaurants & cafés",
      short: "Menu, horaires, réservation",
      title: "Votre menu et vos horaires, faciles à trouver sur téléphone.",
      intro: "Vos clients vous cherchent souvent au dernier moment. Le site leur donne les réponses tout de suite.",
      examples: [
        "Le menu avec les prix, lisible sur téléphone",
        "Les horaires et les jours de fermeture",
        "L'adresse avec un lien vers l'itinéraire",
        "Un bouton pour appeler ou réserver par téléphone",
      ],
    },
    {
      id: "commerce",
      label: "Commerces",
      short: "Produits, horaires, adresse",
      title: "Votre boutique de quartier, visible en ligne.",
      intro: "Une adresse web à partager pour montrer ce que vous vendez et donner envie de passer.",
      examples: [
        "Vos produits ou rayons phares en photos",
        "Les horaires d'ouverture et l'adresse",
        "Les marques ou services proposés en magasin",
        "Un moyen simple de vous appeler ou vous écrire",
      ],
    },
    {
      id: "boutique",
      label: "Boutiques en ligne",
      short: "Catalogue, panier, commandes",
      title: "Un catalogue en ligne pour vendre au-delà d'Instagram.",
      intro: "Vous vendez déjà sur les réseaux ? Le site organise vos produits et simplifie les commandes.",
      examples: [
        "Des fiches produits avec photos, prix et description",
        "Un catalogue organisé par catégories",
        "Un panier et un parcours de commande",
        "Les informations de livraison et de contact",
      ],
    },
    {
      id: "services",
      label: "Prestataires de services",
      short: "Services, méthode, rendez-vous",
      title: "Des services expliqués clairement, des demandes plus précises.",
      intro: "Consultant, agence, traiteur, événementiel ou cabinet : le site présente votre savoir-faire et filtre les demandes.",
      examples: [
        "La liste de vos services, expliqués simplement",
        "Votre zone d'intervention",
        "Les étapes de votre façon de travailler",
        "Un formulaire de demande de devis ou de rendez-vous",
      ],
    },
    {
      id: "beaute",
      label: "Beauté & bien-être",
      short: "Prestations, tarifs, rendez-vous",
      title: "Vos prestations et vos tarifs, pour réserver sans hésiter.",
      intro: "Salon de coiffure, institut, spa ou hammam : vos clients voient vos soins et vos prix, puis prennent rendez-vous en un message.",
      examples: [
        "La carte des prestations avec les tarifs",
        "Des photos de votre salon et de vos réalisations",
        "Les horaires et l'adresse avec l'itinéraire",
        "Un bouton WhatsApp pour prendre rendez-vous",
      ],
      demo: {
        name: "Salon Démo",
        tagline: "Coiffure, soins et beauté",
        items: ["Brushing · 80 DH", "Soin du visage · 250 DH", "Hammam et gommage · 150 DH"],
        cta: "Prendre rendez-vous",
      },
    },
    {
      id: "tourisme",
      label: "Riads & tourisme",
      short: "Chambres, activités, réservation",
      title: "Votre riad ou vos excursions, présentés aux voyageurs.",
      intro: "Maison d'hôtes, riad, hôtel ou agence d'excursions : les voyageurs découvrent vos chambres et vos activités et vous contactent directement.",
      examples: [
        "Des photos de vos chambres ou de vos activités",
        "Les prestations et les tarifs indicatifs",
        "La localisation et l'accès",
        "Un formulaire ou WhatsApp pour les demandes de réservation",
      ],
      demo: {
        name: "Riad Démo",
        tagline: "Maison d'hôtes au cœur de la médina",
        items: ["Chambre double avec patio", "Suite avec terrasse", "Excursion à la journée"],
        cta: "Demander une réservation",
      },
    },
    {
      id: "immobilier",
      label: "Immobilier",
      short: "Biens, visites, contact",
      title: "Vos biens présentés clairement, des demandes de visite plus sérieuses.",
      intro: "Agence ou promoteur : chaque bien a sa fiche avec photos et informations, et vos clients demandent une visite en un clic.",
      examples: [
        "Des fiches de biens avec photos, surface et prix",
        "Un classement par type : vente ou location",
        "La présentation de votre agence",
        "Un bouton pour demander une visite",
      ],
      demo: {
        name: "Immo Démo",
        tagline: "Vente et location d'appartements",
        items: ["Appartement 3 pièces · 95 m²", "Villa avec jardin · 220 m²", "Studio meublé · 40 m²"],
        cta: "Demander une visite",
      },
    },
    {
      id: "artisans",
      label: "Artisans & BTP",
      short: "Savoir-faire, chantiers, devis",
      title: "Votre savoir-faire visible, des demandes de devis près de chez vous.",
      intro: "Plombier, électricien, menuisier, peintre ou entreprise de travaux : montrez vos réalisations et votre zone d'intervention.",
      examples: [
        "Vos types de travaux, expliqués simplement",
        "Des photos avant / après de vos chantiers",
        "Votre zone d'intervention",
        "Un bouton pour appeler ou demander un devis",
      ],
      demo: {
        name: "Atelier Démo",
        tagline: "Menuiserie et aménagement sur mesure",
        items: ["Cuisines sur mesure", "Dressings et placards", "Portes et fenêtres"],
        cta: "Demander un devis",
      },
    },
    {
      id: "formation",
      label: "Écoles & formation",
      short: "Cours, horaires, inscription",
      title: "Vos cours et vos programmes, faciles à comprendre pour les familles.",
      intro: "Centre de langues, soutien scolaire, école privée ou formation professionnelle : parents et élèves trouvent les programmes, les horaires et s'inscrivent.",
      examples: [
        "La liste des cours et des niveaux",
        "Les horaires et les modalités d'inscription",
        "La présentation de l'équipe pédagogique",
        "Un formulaire de demande d'inscription",
      ],
      demo: {
        name: "Centre Démo",
        tagline: "Cours de langues et soutien scolaire",
        items: ["Anglais · tous niveaux", "Français · préparation aux examens", "Soutien en mathématiques"],
        cta: "Demander une inscription",
      },
    },
    {
      id: "auto",
      label: "Auto & location",
      short: "Véhicules, services, réservation",
      title: "Vos véhicules et vos services, réservés en quelques messages.",
      intro: "Location de voitures, garage ou lavage auto : vos clients voient vos offres et vous contactent directement.",
      examples: [
        "Vos véhicules avec photos et tarifs",
        "Les services proposés : entretien, réparation, lavage",
        "Les conditions et les horaires",
        "Un bouton WhatsApp pour réserver",
      ],
      demo: {
        name: "Auto Démo",
        tagline: "Location de voitures",
        items: ["Citadine · dès 250 DH / jour", "Berline · dès 400 DH / jour", "SUV · dès 600 DH / jour"],
        cta: "Réserver un véhicule",
      },
    },
  ] satisfies Audience[],

  steps: [
    {
      title: "Vous envoyez votre demande",
      text: "En quelques lignes, par le formulaire : elle nous arrive directement sur WhatsApp.",
    },
    {
      title: "Nous échangeons",
      text: "Par WhatsApp, téléphone ou visio, où que vous soyez au Maroc, pour comprendre votre activité et votre besoin.",
    },
    {
      title: "Vous recevez un devis écrit",
      text: "Il précise la formule, le contenu prévu, le prix et le délai. Vous versez 50 % d'acompte pour lancer le projet.",
    },
    {
      title: "Nous créons votre site",
      text: "Nous vous montrons l'avancement et intégrons vos retours avant la mise en ligne.",
    },
    {
      title: "Mise en ligne",
      text: "Vous réglez le solde de 50 % et votre site devient accessible à son adresse, sur ordinateur et sur téléphone.",
    },
  ],

  /** Modalités de paiement (confirmées). */
  payment: "50 % d'acompte au lancement du projet, 50 % à la livraison du site.",

  /** Comment le devis est préparé (bloc « confiance »). */
  quotePreparation: {
    weAsk: [
      "Votre activité et vos clients",
      "Ce que le site doit présenter ou permettre",
      "Les contenus dont vous disposez déjà (textes, photos, logo)",
    ],
    quoteStates: [
      "La formule choisie et son prix",
      "Le contenu prévu, page par page",
      "Le délai de réalisation",
      "Les modalités de paiement",
    ],
  },

  about: {
    /** Présentation de l'agence, sans information personnelle (choix de confidentialité). */
    bio: "Nous accompagnons les restaurants, commerces, prestataires et boutiques qui veulent un site sérieux, sans jargon technique. Nous prenons le temps de comprendre votre activité, nous vous expliquons chaque étape simplement et nous construisons un site pensé pour vos clients : clair sur téléphone, facile à lire et qui donne envie de vous contacter.",
  },

  faq: [
    {
      question: "Que comprend chaque formule ?",
      list: [
        {
          title: "Formule Essentielle — 2 000 DH",
          text: "Un site vitrine simple, adapté aux petites entreprises : jusqu’à 3 pages (Accueil, Services, Contact), design personnalisé selon l’identité de l’entreprise, adaptation mobile et ordinateur, formulaire de contact, bouton WhatsApp et liens vers les réseaux sociaux.",
        },
        {
          title: "Formule Vitrine professionnelle — 3 500 DH",
          text: "Un site plus complet, conçu pour présenter l’entreprise et ses services : jusqu’à 5 pages (Accueil, À propos, Services, Réalisations ou Galerie, Contact), design personnalisé, adaptation mobile et ordinateur, formulaire de contact, bouton WhatsApp, liens vers les réseaux sociaux, intégration de Google Maps et optimisation SEO de base.",
        },
        {
          title: "Formule E-commerce — 7 000 DH",
          text: "Une boutique en ligne comprenant les pages principales, un catalogue pouvant accueillir jusqu’à 30 produits au lancement, les catégories, le panier, la commande en ligne, les moyens de contact ou de commande convenus, l’adaptation mobile et ordinateur et une formation de base pour gérer les produits et les commandes.",
        },
      ],
      answer:
        "Le nom de domaine, l’hébergement, la rédaction de textes, la création de photos et les frais liés aux services de paiement peuvent être facturés séparément. Les fonctionnalités et limites exactes seront précisées dans le devis.",
      confirmed: true,
    },
    {
      question: "Je ne sais pas quelle formule choisir. Que faire ?",
      answer:
        "C'est normal, et c'est justement notre rôle de vous guider. Dans le formulaire, choisissez « Je ne sais pas encore » et décrivez votre activité en quelques mots. Nous vous recommandons la formule adaptée à votre besoin réel, pas la plus chère.",
      confirmed: true,
    },
    {
      question: "Mon compte Instagram ou Facebook ne suffit-il pas ?",
      answer:
        "Les réseaux sont parfaits pour l'actualité, mais vos informations importantes s'y perdent vite entre les publications. Un site les regroupe au même endroit : ce que vous proposez, vos prix, vos horaires et comment vous joindre. Vous partagez une seule adresse, sur votre bio Instagram, votre fiche Google ou vos cartes de visite. Les deux se complètent.",
      confirmed: true,
    },
    {
      question: "Travaillez-vous avec des clients partout au Maroc ?",
      answer:
        "Oui. Nous travaillons à distance avec des clients dans tout le Maroc : les échanges se font par WhatsApp, téléphone ou visio, et vous suivez l'avancement de votre site en ligne. Que vous soyez à Casablanca, Agadir ou Oujda, le déroulement est le même.",
      confirmed: true,
    },
    {
      question: "Mon site sera-t-il bien affiché sur téléphone ?",
      answer:
        "Oui. Toutes nos formules incluent l'adaptation mobile et ordinateur. C'est essentiel : la plupart de vos clients vous chercheront depuis leur téléphone, souvent au dernier moment.",
      confirmed: true,
    },
    {
      question: "Le nom de domaine et l'hébergement sont-ils inclus ?",
      answer:
        "Ils peuvent être facturés séparément, car leur coût dépend du nom choisi et de l'hébergement adapté à votre site. Nous vous conseillons sur le bon choix et le montant exact est écrit dans votre devis, avant que vous ne vous engagiez. Aucune surprise après coup.",
      confirmed: true,
    },
    {
      question: "Qui fournit les textes et les photos ?",
      answer:
        "Vous connaissez votre activité mieux que personne : vous nous transmettez vos informations, vos textes et vos photos, même simples (celles de votre Instagram suffisent souvent). Nous les organisons et les mettons en valeur sur le site. Si vous préférez que les textes soient rédigés ou que des photos soient créées pour vous, c'est possible en option, chiffré dans le devis.",
      confirmed: true,
    },
    {
      question: "Combien de temps prend le projet ?",
      answer:
        "Comptez environ 1 semaine pour le Site Essentiel, environ 2 semaines pour la Vitrine professionnelle et 3 à 4 semaines pour le Site e-commerce. Ces délais sont indicatifs et démarrent à la réception de vos contenus (textes, photos, logo) : plus ils sont prêts tôt, plus votre site est en ligne rapidement. Le délai de votre projet est confirmé noir sur blanc dans le devis.",
      confirmed: true,
    },
    {
      question: "Comment se déroule le paiement ?",
      answer:
        "En deux fois : 50 % d'acompte au lancement du projet, puis 50 % à la livraison du site. Vous ne payez donc le solde qu'une fois votre site terminé. Le prix de la formule est celui affiché sur cette page, et tout élément en supplément est indiqué clairement à part dans le devis.",
      confirmed: true,
    },
    {
      question: "Comment demander une modification après la mise en ligne ?",
      answer:
        "Il suffit de nous écrire en précisant ce que vous souhaitez changer. Les conditions des modifications après la mise en ligne sont indiquées dans votre devis : vous savez à l'avance comment cela se passe.",
      confirmed: true,
    },
    {
      question: "Comment se passe une demande de devis ?",
      answer:
        "Vous répondez à 4 étapes rapides (formule, projet, coordonnées, vérification) : votre demande s'ouvre ensuite dans WhatsApp, il suffit d'appuyer sur Envoyer. Nous revenons vers vous pour comprendre votre besoin, puis vous recevez un devis écrit qui précise la formule, le contenu prévu, le prix et le délai. La demande est gratuite et sans engagement : vous décidez ensuite.",
      confirmed: true,
    },
    {
      question: "Les exemples présentés sont-ils de vrais clients ?",
      answer:
        "Non. Les sites de la section « Pour qui » sont des démonstrations fictives, créées pour montrer à quoi peut ressembler un site pour chaque type d'activité. Ils sont signalés comme tels : nous préférons être transparents avec vous dès le départ.",
      confirmed: true,
    },
  ] satisfies FaqItem[],

  legal: {
    owner: "[NOM OU RAISON SOCIALE]",
    status: "[STATUT JURIDIQUE]",
    ice: "[ICE]",
    address: "[ADRESSE]",
    host: "[HÉBERGEUR — ex. Vercel Inc., à confirmer au déploiement]",
  },
};

/** Indique si une valeur est encore un espace à compléter, comme "[E-MAIL]". */
export function isPlaceholder(value: string | null | undefined): boolean {
  return !value || value.trim().startsWith("[");
}

/** Renvoie la valeur si elle est renseignée, sinon null. */
export function filled(value: string | null | undefined): string | null {
  return isPlaceholder(value) ? null : (value as string);
}

/** Numéro au format marocain lisible (ex. « 07 83 68 22 52 »), ou null s'il n'est pas renseigné. */
export function phoneDisplay(): string | null {
  const number = filled(siteConfig.contact.whatsapp)?.replace(/\D/g, "");
  if (!number) return null;
  const local = number.startsWith("212") ? `0${number.slice(3)}` : number;
  return local.replace(/(\d{2})(?=\d)/g, "$1 ");
}

/** Lien d'appel téléphonique, ou null s'il n'est pas renseigné. */
export function phoneLink(): string | null {
  const number = filled(siteConfig.contact.whatsapp)?.replace(/\D/g, "");
  return number ? `tel:+${number}` : null;
}

/** Lien WhatsApp, ou null tant que le numéro n'est pas renseigné. */
export function whatsappLink(message?: string): string | null {
  const number = filled(siteConfig.contact.whatsapp)?.replace(/\D/g, "");
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}
