import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { buttonOnDark, buttonPrimary, container } from "@/components/ui/styles";

const promises = [
  {
    verb: "Trouvé",
    text: "Une adresse web à partager sur vos réseaux, votre fiche Google ou vos cartes de visite.",
    icon: <path d="M11 4a7 7 0 1 0 4.4 12.4L20 21M11 8v6M8 11h6" />,
  },
  {
    verb: "Compris",
    text: "Votre activité, vos services, vos prix ou vos horaires expliqués clairement, sur téléphone comme sur ordinateur.",
    icon: <path d="M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4" />,
  },
  {
    verb: "Contacté",
    text: "Des boutons bien visibles pour vous appeler, vous écrire ou demander un devis.",
    icon: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  },
];

function Keyword({ children, delay }: { children: ReactNode; delay: string }) {
  return (
    // Le soulignement est sur l'enveloppe, le dégradé du texte sur le mot lui-même.
    <span className="trace-underline pb-1" style={{ "--delay": delay } as CSSProperties}>
      <span className="bg-linear-to-r from-electrique-clair to-white bg-clip-text text-transparent">{children}</span>
    </span>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="titre-accueil" className="halo relative overflow-hidden bg-marine text-white">
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

      <div className={`${container} relative grid items-center gap-14 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:pb-16 lg:pt-20`}>
        {/* Texte */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] font-medium text-electrique-clair">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-electrique-clair shadow-[0_0_10px_2px] shadow-electrique" />
            Agence web marocaine · restaurants, commerces, prestataires, boutiques
          </p>

          <h1
            id="titre-accueil"
            className="mt-6 font-display text-[2.5rem] font-bold leading-[1.06] tracking-tight sm:text-[3.2rem] lg:text-[3.3rem] xl:text-[3.5rem]"
          >
            Un site professionnel pour être <Keyword delay="0.2s">trouvé</Keyword>,{" "}
            <Keyword delay="0.55s">compris</Keyword> et <Keyword delay="0.9s">contacté</Keyword>.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Nour Web crée des sites clairs pour les restaurants, commerces,
            prestataires et boutiques au Maroc. Vos clients voient vite ce que
            vous proposez, vos horaires ou vos prix, et comment vous joindre.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#devis" data-cta="hero-devis" className={`${buttonPrimary} group px-7 py-3.5`}>
              Parler de mon projet
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a href="#offres" data-cta="hero-offres" className={`${buttonOnDark} px-7 py-3.5`}>
              Voir les offres
            </a>
          </div>
        </div>

        {/* Illustration */}
        <figure className="relative mx-auto w-full max-w-xl sm:mb-8 lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-8 rounded-[2.5rem] bg-electrique/25 blur-3xl" />

          <div className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl shadow-black/50">
            <Image
              src="/images/hero-ordinateur-mobile.png"
              alt="Un même site affiché sur un ordinateur portable et sur un téléphone"
              width={1672}
              height={941}
              sizes="(min-width: 1024px) 560px, (min-width: 640px) 576px, 100vw"
              className="h-auto w-full"
              preload
            />
          </div>

          {/* Petites cartes d'illustration (site fictif) */}
          <div
            aria-hidden="true"
            className="float-slow absolute -bottom-6 right-4 hidden items-center gap-2 rounded-2xl border border-gris bg-white p-2 pr-4 text-marine shadow-xl shadow-black/30 [animation-delay:1.5s] sm:flex lg:-right-6"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electrique text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
              </svg>
            </span>
            <span className="text-sm font-semibold">Appeler · Écrire</span>
          </div>
          </div>
        </figure>
      </div>

      {/* Les trois bénéfices du titre */}
      <div className={`${container} relative pb-16 lg:pb-20`}>
        <ul className="grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm md:grid-cols-3">
          {promises.map((item, index) => (
            <li
              key={item.verb}
              className="flex gap-4 border-white/10 p-6 [&:not(:first-child)]:border-t md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-t-0 lg:p-7"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electrique/20 text-electrique-clair">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {item.icon}
                </svg>
              </span>
              <div>
                <p className="font-display text-lg font-semibold">
                  <span className="mr-2 text-sm text-electrique-clair">0{index + 1}</span>
                  Être {item.verb.toLowerCase()}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden="true" className="light-line absolute inset-x-0 bottom-0" />
    </section>
  );
}
