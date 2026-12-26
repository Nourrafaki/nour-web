import type { Metadata } from "next";
import { getContent } from "./content";
import { homePath, type Lang } from "./i18n";
import { isPlaceholder, siteConfig } from "./site-config";

/**
 * Adresse de base pour les liens absolus (aperçus sur les réseaux sociaux).
 * Tant que le nom de domaine n'est pas renseigné, on utilise l'adresse
 * fournie par Vercel, puis l'adresse locale.
 */
function getBaseUrl(): string {
  if (!isPlaceholder(siteConfig.url.replace("https://", ""))) {
    return siteConfig.url;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const baseUrl = getBaseUrl();

/** Les deux versions de l'accueil, pour que Google propose la bonne langue. */
export const languageAlternates = { fr: "/", ar: "/ar", "x-default": "/" };

const titles: Record<Lang, { title: string; ogTitle: string; locale: string }> = {
  fr: {
    title: `${siteConfig.name} — Sites web pour commerces, restaurants et prestataires au Maroc`,
    ogTitle: `${siteConfig.name} — Un site professionnel pour être trouvé, compris et contacté`,
    locale: "fr_MA",
  },
  ar: {
    title: `${siteConfig.name} — مواقع للمحلات، المطاعم ومقدمي الخدمات فالمغرب`,
    ogTitle: `${siteConfig.name} — موقع احترافي باش الزبناء يلقاوك، يفهموك، يتصلو معك`,
    locale: "ar_MA",
  },
};

export function defaultMetadata(lang: Lang): Metadata {
  const { description } = getContent(lang);
  const text = titles[lang];
  return {
    metadataBase: new URL(baseUrl),
    title: { default: text.title, template: `%s — ${siteConfig.name}` },
    description,
    openGraph: {
      type: "website",
      locale: text.locale,
      alternateLocale: lang === "ar" ? "fr_MA" : "ar_MA",
      siteName: siteConfig.name,
      title: text.ogTitle,
      description,
    },
    alternates: { canonical: homePath(lang), languages: languageAlternates },
  };
}
