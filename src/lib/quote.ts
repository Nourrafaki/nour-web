/**
 * Règles de la demande de devis, partagées entre le formulaire (navigateur)
 * et la route /api/devis (serveur).
 */

export const OFFER_CHOICES = [
  { value: "essentiel", label: "Site Essentiel — 2 000 DH" },
  { value: "vitrine", label: "Vitrine professionnelle — 3 500 DH" },
  { value: "ecommerce", label: "Site e-commerce — 7 000 DH" },
  { value: "indecis", label: "Je ne sais pas encore" },
] as const;

export type QuoteRequest = {
  nom: string;
  /** E-mail ou numéro WhatsApp, au choix du visiteur. */
  contact: string;
  formule: string;
  projet: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteRequest, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Indique si le contact ressemble à un e-mail ou à un numéro de téléphone. */
export function contactKind(value: string): "email" | "phone" | null {
  const trimmed = value.trim();
  if (EMAIL_PATTERN.test(trimmed)) return "email";
  const digits = trimmed.replace(/[\s+().-]/g, "");
  if (/^\d{9,15}$/.test(digits)) return "phone";
  return null;
}

export function validateQuote(data: QuoteRequest): QuoteErrors {
  const errors: QuoteErrors = {};

  if (data.nom.trim().length < 2) {
    errors.nom = "Indiquez votre nom pour que nous sachions à qui répondre.";
  }
  if (!contactKind(data.contact)) {
    errors.contact = "Indiquez une adresse e-mail valide ou un numéro de téléphone (ex. 06 12 34 56 78).";
  }
  if (!OFFER_CHOICES.some((choice) => choice.value === data.formule)) {
    errors.formule = "Choisissez une formule, ou « Je ne sais pas encore ».";
  }
  if (data.projet.trim().length < 10) {
    errors.projet = "Décrivez votre activité et votre besoin en quelques mots (au moins 10 caractères).";
  }
  if (data.projet.length > 3000) {
    errors.projet = "Votre message est trop long : 3 000 caractères maximum.";
  }

  return errors;
}
