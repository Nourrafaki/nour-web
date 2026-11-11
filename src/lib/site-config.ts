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
  /** Délai indicatif confirmé, ou null. */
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

export type AudienceId = "restaurant" | "commerce" | "services" | "boutique";

export type Audience = {
  id: AudienceId;
  label: string;
  title: string;
  intro: string;
  /** Ce que le site peut aider à présenter ou à faciliter (exemples concrets). */
  examples: string[];
};

const commonDecisions = [
  "Nombre de pages ou de sections",
  "Nom de domaine inclus ? durée ? renouvellement ?",
  "Hébergement inclus ? durée ? qui paie ensuite ?",
  "Nombre de séries de modifications",
  "Langues (FR, AR, EN)",
  "Formulaire, bouton WhatsApp, carte Google Maps ?",
  "Délai indicatif",
];

export const siteConfig = {
  name: "Nour Web",
  tagline: "Agence marocaine de création de sites internet",
  description:
    "Nour Web crée des sites web clairs et professionnels pour les restaurants, commerces, prestataires de services et boutiques en ligne au Maroc. Trois formules à prix affichés.",
  /** Adresse finale du site, utilisée pour le référencement. */
  url: "https://[NOM DE DOMAINE]",

  contact: {
    email: "[E-MAIL]",
    /** Format international sans + ni espaces, ex. 212600000000 */
    whatsapp: "[NUMÉRO WHATSAPP]",
    city: "[VILLE]",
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
      included: [],
      extras: [],
      delay: null,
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
      included: [],
      extras: [],
      delay: null,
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
      included: [],
      extras: [],
      delay: null,
      toDecide: [
        ...commonDecisions,
        "Nombre de produits maximum",
        "Paiement : à la livraison, virement, en ligne ?",
        "Gestion des commandes par le client ?",
      ],
    },
  ] satisfies Offer[],

  audiences: [
    {
      id: "restaurant",
      label: "Restaurants & cafés",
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
      id: "services",
      label: "Prestataires de services",
      title: "Des services expliqués clairement, des demandes plus précises.",
      intro: "Artisan, cabinet, salon, consultant : le site présente votre savoir-faire et filtre les demandes.",
      examples: [
        "La liste de vos services, expliqués simplement",
        "Votre zone d'intervention",
        "Les étapes de votre façon de travailler",
        "Un formulaire de demande de devis ou de rendez-vous",
      ],
    },
    {
      id: "boutique",
      label: "Boutiques en ligne",
      title: "Un catalogue en ligne pour vendre au-delà d'Instagram.",
      intro: "Vous vendez déjà sur les réseaux ? Le site organise vos produits et simplifie les commandes.",
      examples: [
        "Des fiches produits avec photos, prix et description",
        "Un catalogue organisé par catégories",
        "Un panier et un parcours de commande",
        "Les informations de livraison et de contact",
      ],
    },
  ] satisfies Audience[],

  steps: [
    {
      title: "Vous envoyez votre demande",
      text: "Par le formulaire ou par WhatsApp, en quelques lignes.",
    },
    {
      title: "Nous échangeons",
      text: "Nous revenons vers vous pour comprendre votre activité et votre besoin.",
    },
    {
      title: "Vous recevez un devis écrit",
      text: "Il précise la formule, le contenu prévu, le prix et le délai.",
    },
    {
      title: "Nous créons votre site",
      text: "Nous vous montrons l'avancement et intégrons vos retours avant la mise en ligne.",
    },
    {
      title: "Mise en ligne",
      text: "Votre site devient accessible à son adresse, sur ordinateur et sur téléphone.",
    },
  ],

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
        "Cela dépend de la formule et de la rapidité avec laquelle les contenus sont réunis. Le délai de réalisation est indiqué noir sur blanc dans votre devis, pour que vous puissiez vous organiser. Plus vos textes et photos sont prêts tôt, plus votre site est en ligne rapidement.",
      confirmed: true,
    },
    {
      question: "Comment se déroule le paiement ?",
      answer:
        "Les modalités de paiement sont précisées dans le devis, avant le début du travail : combien, à quel moment et par quel moyen. Le prix de la formule est celui affiché sur cette page, et tout élément en supplément est indiqué clairement à part.",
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
        "Vous remplissez le formulaire en moins d'une minute (4 champs). Nous revenons vers vous pour comprendre votre besoin, puis vous recevez un devis écrit qui précise la formule, le contenu prévu, le prix et le délai. La demande est gratuite et sans engagement : vous décidez ensuite.",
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

/** Lien WhatsApp, ou null tant que le numéro n'est pas renseigné. */
export function whatsappLink(message?: string): string | null {
  const number = filled(siteConfig.contact.whatsapp)?.replace(/\D/g, "");
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

/** Phrase sur le délai de réponse, ou null s'il n'est pas encore défini. */
export function responseTimeText(): string | null {
  const delay = filled(siteConfig.contact.responseDelay);
  return delay ? `Nous vous répondons sous ${delay}.` : null;
}
