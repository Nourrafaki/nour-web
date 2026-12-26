import type { Lang } from "./i18n";
import { filled, siteConfig, type SiteContent } from "./site-config";
import { siteConfigAr } from "./site-config-ar";

/** Contenu du site (formules, activités, FAQ…) dans la langue demandée. */
export function getContent(lang: Lang): SiteContent {
  return lang === "ar" ? siteConfigAr : siteConfig;
}

/** Phrase sur le délai de réponse, ou null s'il n'est pas encore défini. */
export function responseTimeText(lang: Lang): string | null {
  const delay = filled(getContent(lang).contact.responseDelay);
  if (!delay) return null;
  return lang === "ar" ? `كنجاوبوك فأقل من ${delay}.` : `Nous vous répondons sous ${delay}.`;
}
