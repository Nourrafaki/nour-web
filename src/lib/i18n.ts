/** Langues du site : le français (langue principale) et l'arabe marocain (darija). */
export const locales = ["fr", "ar"] as const;
export type Lang = (typeof locales)[number];

/** Adresse de l'accueil dans chaque langue. */
export function homePath(lang: Lang): string {
  return lang === "ar" ? "/ar" : "/";
}

/** Lien vers une section de l'accueil, ex. sectionHref("ar", "devis") → "/ar#devis". */
export function sectionHref(lang: Lang, id: string): string {
  return `${homePath(lang)}#${id}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === "ar" ? "fr" : "ar";
}

export function textDirection(lang: Lang): "ltr" | "rtl" {
  return lang === "ar" ? "rtl" : "ltr";
}
