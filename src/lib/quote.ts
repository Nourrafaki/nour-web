/**
 * Règles de la demande de devis. Le formulaire vérifie les champs puis
 * prépare un message WhatsApp : rien n'est stocké sur un serveur.
 */

import { getContent } from "./content";
import { getDictionary } from "./dictionary";
import type { Lang } from "./i18n";

/** Formules proposées, plus « Je ne sais pas encore » (valeur "indecis"). */
export function offerChoices(lang: Lang): { value: string; label: string }[] {
  return [
    ...getContent(lang).offers.map((offer) => ({ value: offer.id, label: `${offer.name} — ${offer.price}` })),
    { value: "indecis", label: getDictionary(lang).form.dontKnow },
  ];
}

/** Type d'activité proposé à l'étape « Votre projet » : les activités de la section « Pour qui ». */
export function activityChoices(lang: Lang): string[] {
  return [...getContent(lang).audiences.map((audience) => audience.label), getDictionary(lang).audiences.otherActivity];
}

/** Objectifs cochables : ils aident le visiteur à formuler son besoin. */
const goals: Record<Lang, string[]> = {
  fr: [
    "Présenter mon activité",
    "Afficher mes services et mes prix",
    "Recevoir des appels et des messages",
    "Être trouvé sur Google",
    "Montrer mes photos et réalisations",
    "Vendre mes produits en ligne",
  ],
  ar: [
    "نقدم النشاط ديالي",
    "نعرض الخدمات والأثمنة ديالي",
    "نتوصل بالمكالمات والميساجات",
    "يلقاوني فـGoogle",
    "نبين التصاور والأعمال ديالي",
    "نبيع السلع ديالي أونلاين",
  ],
};

export function goalChoices(lang: Lang): string[] {
  return goals[lang];
}

export type QuoteRequest = {
  formule: string;
  activite: string;
  objectifs: string[];
  projet: string;
  nom: string;
  /** E-mail ou numéro WhatsApp, au choix du visiteur. */
  contact: string;
};

export type QuoteField = keyof QuoteRequest;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export const emptyQuote: QuoteRequest = { formule: "", activite: "", objectifs: [], projet: "", nom: "", contact: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Indique si le contact ressemble à un e-mail ou à un numéro de téléphone. */
export function contactKind(value: string): "email" | "phone" | null {
  const trimmed = value.trim();
  if (EMAIL_PATTERN.test(trimmed)) return "email";
  const digits = trimmed.replace(/[\s+().-]/g, "");
  if (/^\d{9,15}$/.test(digits)) return "phone";
  return null;
}

const errorTexts: Record<Lang, Record<"formule" | "activite" | "projet" | "tooLong" | "nom" | "contact", string>> = {
  fr: {
    formule: "Choisissez une formule, ou « Je ne sais pas encore ».",
    activite: "Choisissez le type de votre activité.",
    projet: "Cochez au moins un objectif ou décrivez votre besoin en quelques mots.",
    tooLong: "Votre message est trop long : 3 000 caractères maximum.",
    nom: "Indiquez votre nom pour que nous sachions à qui répondre.",
    contact: "Indiquez une adresse e-mail valide ou un numéro de téléphone (ex. 06 12 34 56 78).",
  },
  ar: {
    formule: "ختار باقة، ولا «مازال ما عرفتش».",
    activite: "ختار نوع النشاط ديالك.",
    projet: "ختار على الأقل هدف واحد ولا وصف الحاجة ديالك فشي كلمات.",
    tooLong: "الميساج ديالك طويل بزاف: 3000 حرف هو الحد الأقصى.",
    nom: "كتب السمية ديالك باش نعرفو لمن نجاوبو.",
    contact: "كتب إيميل صحيح ولا نمرة تيليفون (مثلا 0612345678).",
  },
};

export function validateQuote(data: QuoteRequest, lang: Lang): QuoteErrors {
  const text = errorTexts[lang];
  const errors: QuoteErrors = {};

  if (!offerChoices(lang).some((choice) => choice.value === data.formule)) errors.formule = text.formule;
  if (!activityChoices(lang).includes(data.activite)) errors.activite = text.activite;
  if (data.objectifs.length === 0 && data.projet.trim().length < 10) errors.projet = text.projet;
  if (data.projet.length > 3000) errors.projet = text.tooLong;
  if (data.nom.trim().length < 2) errors.nom = text.nom;
  if (!contactKind(data.contact)) errors.contact = text.contact;

  return errors;
}

const messageTexts: Record<Lang, Record<"hello" | "name" | "contact" | "formula" | "activity" | "goals", string>> = {
  fr: {
    hello: "Bonjour Nour Web, je souhaite recevoir un devis.",
    name: "Nom",
    contact: "Contact",
    formula: "Formule",
    activity: "Activité",
    goals: "Objectifs",
  },
  ar: {
    hello: "السلام Nour Web، بغيت نتوصل بعرض ثمن.",
    name: "السمية",
    contact: "التواصل",
    formula: "الباقة",
    activity: "النشاط",
    goals: "الأهداف",
  },
};

/** Message WhatsApp prérempli à partir d'une demande valide, dans la langue du visiteur. */
export function quoteMessage(data: QuoteRequest, lang: Lang): string {
  const text = messageTexts[lang];
  const sep = lang === "ar" ? ": " : " : ";
  const formule = offerChoices(lang).find((choice) => choice.value === data.formule)?.label ?? data.formule;
  const lines = [
    text.hello,
    "",
    `${text.name}${sep}${data.nom.trim()}`,
    `${text.contact}${sep}${data.contact.trim()}`,
    `${text.formula}${sep}${formule}`,
    `${text.activity}${sep}${data.activite}`,
  ];
  if (data.objectifs.length > 0) lines.push(`${text.goals}${sep}${data.objectifs.join(lang === "ar" ? "، " : ", ")}`);
  if (data.projet.trim()) lines.push("", data.projet.trim());
  return lines.join("\n");
}
