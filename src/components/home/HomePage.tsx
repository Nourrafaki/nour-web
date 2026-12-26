import { MobileQuoteBar } from "@/components/contact/MobileQuoteBar";
import { QuoteSection } from "@/components/contact/QuoteSection";
import { Pricing } from "@/components/pricing/Pricing";
import { getContent } from "@/lib/content";
import { homePath, type Lang } from "@/lib/i18n";
import { baseUrl } from "@/lib/seo";
import { About } from "./About";
import { Audiences } from "./Audiences";
import { Faq } from "./Faq";
import { Hero } from "./Hero";
import { Method } from "./Method";

/** Données structurées pour Google : l'agence et ses trois formules à prix affichés. */
function jsonLd(lang: Lang) {
  const content = getContent(lang);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: content.name,
    description: content.description,
    url: `${baseUrl}${homePath(lang) === "/" ? "" : homePath(lang)}`,
    inLanguage: lang,
    logo: `${baseUrl}/images/logo-nour-web.png`,
    areaServed: { "@type": "Country", name: "Maroc" },
    makesOffer: content.offers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      description: offer.forWho,
      price: offer.price.replace(/\D/g, ""),
      priceCurrency: "MAD",
    })),
  };
}

/** Page d'accueil, identique dans les deux langues. */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c") }}
      />
      <Hero lang={lang} />
      <Audiences lang={lang} />
      <Pricing lang={lang} />
      <Method lang={lang} />
      <About lang={lang} />
      <Faq lang={lang} />
      <QuoteSection lang={lang} />
      <MobileQuoteBar lang={lang} />
    </>
  );
}
