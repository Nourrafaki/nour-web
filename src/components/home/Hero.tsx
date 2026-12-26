import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { buttonOnDark, buttonPrimary, container } from "@/components/ui/styles";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import { Tilt } from "./Tilt";

/** Icônes des trois bénéfices (trouvé, compris, contacté). */
const promiseIcons = [
  <path key="trouve" d="M11 4a7 7 0 1 0 4.4 12.4L20 21M11 8v6M8 11h6" />,
  <path key="compris" d="M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4" />,
  <path key="contacte" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
];

/** Délai d'animation passé en variable CSS (--d). */
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

/** Un mot du titre, qui monte depuis une ligne masquée. */
function Word({ children, at }: { children: ReactNode; at: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <span className="word-in" style={delay(at)}>
        {children}
      </span>
    </span>
  );
}

function Keyword({ children, at }: { children: ReactNode; at: number }) {
  return (
    // Le soulignement est sur l'enveloppe, le dégradé du texte sur le mot lui-même.
    <span className="trace-underline pb-1" style={{ "--delay": `${at + 0.45}s` } as CSSProperties}>
      <span className="bg-linear-to-r from-electrique-clair to-white bg-clip-text text-transparent">{children}</span>
    </span>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  // Chaque mot arrive 0,07 s après le précédent ; chaque mot clé est souligné 0,25 s après le précédent.
  let keywordIndex = 0;
  const title = t.hero.title.map((word, index) => ({
    ...word,
    at: 0.15 + index * 0.07,
    underlineAt: word.keyword ? 0.5 + keywordIndex++ * 0.25 : 0,
  }));

  return (
    <section aria-labelledby="titre-accueil" data-glow className="halo relative overflow-hidden bg-marine text-white">
      <div aria-hidden="true" className="cursor-glow" />
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      {/* Halos de lumière qui dérivent en arrière-plan */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div data-parallax="0.08" className="orb absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-electrique/30 blur-3xl" />
        <div data-parallax="0.14" className="orb-slow absolute -left-32 top-1/2 h-[22rem] w-[22rem] rounded-full bg-electrique-clair/10 blur-3xl" />
      </div>

      <div className={`${container} hero-exit relative grid items-center gap-14 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:pb-16 lg:pt-20`}>
        {/* Texte */}
        <div>
          <h1
            id="titre-accueil"
            className="font-display text-[2.5rem] font-bold leading-[1.06] tracking-tight sm:text-[3.2rem] lg:text-[3.3rem] xl:text-[3.5rem]"
          >
            {title.map((word, index) => (
              <span key={`${word.text}-${index}`}>
                <Word at={word.at}>
                  {word.keyword ? <Keyword at={word.underlineAt}>{word.text}</Keyword> : word.text}
                  {word.after}
                </Word>
                {index < title.length - 1 && " "}
              </span>
            ))}
          </h1>

          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-white/75" style={delay(0.7)}>
            {t.hero.lead}
          </p>

          <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={delay(0.85)}>
            <a href="#devis" data-cta="hero-devis" data-magnetic className={`${buttonPrimary} shine group relative overflow-hidden px-7 py-3.5`}>
              {t.hero.cta}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                {t.arrow}
              </span>
            </a>
            <a href="#offres" data-cta="hero-offres" className={`${buttonOnDark} px-7 py-3.5`}>
              {t.hero.seeOffers}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-white/75">
            {t.hero.reassurance.map((item, index) => (
              <li key={item} className="hero-in flex items-center gap-2" style={delay(1 + index * 0.1)}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className="shrink-0 text-electrique-clair">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Illustration */}
        <figure className="visual-in relative mx-auto w-full max-w-xl sm:mb-8 lg:max-w-none" style={delay(0.35)}>
          <div aria-hidden="true" className="absolute -inset-8 rounded-[2.5rem] bg-electrique/25 blur-3xl" />

          <Tilt>
          <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/50">
            <Image
              src="/images/hero-ordinateur-mobile.png"
              alt={t.hero.imageAlt}
              width={1672}
              height={941}
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw"
              className="h-auto w-full"
              preload
            />
          </div>

          {/* Petites cartes d'illustration (site fictif) */}
          <div aria-hidden="true" className="hero-in absolute -bottom-6 end-4 hidden sm:block lg:-end-6" style={delay(1.2)}>
          <div className="float-slow flex items-center gap-2 rounded-2xl border border-gris bg-white p-2 pe-4 text-marine shadow-xl shadow-black/30">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electrique text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
            </span>
            <span className="text-sm font-semibold">{t.hero.callCard}</span>
          </div>
          </div>
          </Tilt>
        </figure>
      </div>

      {/* Les trois bénéfices du titre */}
      <div className={`${container} relative pb-16 lg:pb-20`}>
        <ul className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] md:grid-cols-3">
          {t.hero.promises.map((item, index) => (
            <li
              key={item.title}
              style={delay(1.15 + index * 0.12)}
              className="hero-in group flex gap-4 border-white/10 p-6 transition-colors hover:bg-white/[0.04] [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-s md:[&:not(:first-child)]:border-t-0 lg:p-7"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electrique/20 text-electrique-clair transition duration-300 group-hover:bg-electrique group-hover:text-white group-hover:shadow-lg group-hover:shadow-electrique/40 motion-safe:group-hover:-translate-y-0.5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {promiseIcons[index]}
                </svg>
              </span>
              <div>
                <p className="font-display text-lg font-semibold">
                  <span className="me-2 text-sm text-electrique-clair">0{index + 1}</span>
                  {item.title}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden="true" className="light-line light-flow absolute inset-x-0 bottom-0" />
    </section>
  );
}
