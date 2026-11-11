import type { Metadata } from "next";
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

export const defaultMetadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteConfig.name} — Sites web pour commerces, restaurants et prestataires au Maroc`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Votre activité mérite un site qui donne envie de vous contacter`,
    description: siteConfig.description,
  },
  alternates: { canonical: "/" },
};
