"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { buttonPrimary, buttonSecondary, container, eyebrow, sectionTitle } from "@/components/ui/styles";
import { getContent } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import type { AudienceId } from "@/lib/site-config";
import { ActivityIcon } from "./ActivityIcon";
import { DemoMockup } from "./DemoMockups";
import { Tilt } from "./Tilt";

/** Événement écouté par le formulaire pour présélectionner l'activité. */
export const ACTIVITY_EVENT = "nour:choisir-activite";

function sendActivity(label: string) {
  window.dispatchEvent(new CustomEvent<string>(ACTIVITY_EVENT, { detail: label }));
}

export function Audiences({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const audiences = getContent(lang).audiences;
  const [activeId, setActiveId] = useState<AudienceId>("restaurant");
  const tabRefs = useRef<Partial<Record<AudienceId, HTMLButtonElement | null>>>({});
  const panelRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLElement>(null);
  const active = audiences.find((audience) => audience.id === activeId) ?? audiences[0];

  /** Au clic, affiche l'activité puis descend jusqu'à sa démonstration. */
  function select(id: AudienceId) {
    setActiveId(id);
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Sur ordinateur, le détail et la démonstration sont côte à côte : on montre tout le bloc.
    // Sur téléphone, la démonstration est sous le texte : on la centre à l'écran.
    const phone = window.matchMedia("(max-width: 1023px)").matches;
    requestAnimationFrame(() =>
      (phone ? demoRef.current : panelRef.current)?.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: phone ? "center" : "start",
      }),
    );
  }

  // Flèches du clavier pour passer d'une activité à l'autre (inversées en arabe, qui se lit de droite à gauche).
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const forward = lang === "ar" ? "ArrowLeft" : "ArrowRight";
    const backward = lang === "ar" ? "ArrowRight" : "ArrowLeft";
    const step = { [forward]: 1, ArrowDown: 1, [backward]: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = audiences.findIndex((audience) => audience.id === activeId);
    const next = audiences[(index + step + audiences.length) % audiences.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  }

  return (
    <section id="demonstrations" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" data-parallax="0.12" className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-electrique/10 blur-3xl" />
      <div aria-hidden="true" data-parallax="0.18" className="absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-electrique/5 blur-3xl" />

      <div className={`${container} relative`}>
        {/* En-tête */}
        <div data-stagger className="mx-auto max-w-3xl text-center">
          <p className={eyebrow}>{t.audiences.eyebrow}</p>
          <h2 data-split className={`${sectionTitle} mt-3`}>
            {t.audiences.titleStart}{" "}
            <span className="bg-linear-to-r from-electrique to-marine bg-clip-text text-transparent rtl:bg-linear-to-l">
              {t.audiences.titleHighlight}
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-texte-doux">
            {t.audiences.intro(audiences.length)}
          </p>
        </div>

        {/* Grille des activités */}
        <div
          role="tablist"
          aria-label={t.audiences.tablist}
          onKeyDown={onKeyDown}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {audiences.map((audience) => {
            const selected = audience.id === activeId;
            return (
              <button
                key={audience.id}
                ref={(element) => {
                  tabRefs.current[audience.id] = element;
                }}
                type="button"
                role="tab"
                id={`onglet-${audience.id}`}
                aria-selected={selected}
                aria-controls="panneau-activite"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(audience.id)}
                className={`card-in group relative flex items-center gap-3 rounded-2xl border p-3 text-start transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electrique sm:flex-col sm:items-start sm:p-5 ${
                  selected
                    ? "border-marine bg-marine text-white shadow-xl shadow-marine/25"
                    : "border-gris bg-white text-marine hover:-translate-y-0.5 hover:border-electrique/40 hover:shadow-lg hover:shadow-marine/5"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors sm:h-11 sm:w-11 ${
                    selected
                      ? "pop bg-electrique text-white shadow-lg shadow-electrique/40"
                      : "bg-electrique/10 text-electrique group-hover:bg-electrique/15"
                  }`}
                >
                  <ActivityIcon id={audience.id} size={22} />
                </span>
                <span>
                  <span className="block text-sm font-semibold leading-snug sm:text-base">{audience.label}</span>
                  <span className={`mt-1 hidden text-[13px] leading-snug sm:block ${selected ? "text-white/65" : "text-texte-doux"}`}>
                    {audience.short}
                  </span>
                </span>
                {selected && (
                  <span aria-hidden="true" className="absolute end-4 top-4 hidden h-2 w-2 sm:block rounded-full bg-electrique-clair shadow-[0_0_10px_2px] shadow-electrique" />
                )}
              </button>
            );
          })}
        </div>

        <p data-reveal className="mt-5 text-center text-[15px] text-texte-doux">
          {t.audiences.notListed}{" "}
          <a
            href="#devis"
            onClick={() => sendActivity(t.audiences.otherActivity)}
            className="font-semibold text-electrique underline-offset-4 hover:underline"
          >
            {t.audiences.notListedLink} <span aria-hidden="true" className="nudge-arrow">{t.arrow}</span>
          </a>
        </p>

        {/* Détail de l'activité choisie */}
        <div
          ref={panelRef}
          data-reveal="zoom"
          id="panneau-activite"
          role="tabpanel"
          aria-labelledby={`onglet-${active.id}`}
          className="mt-8 scroll-mt-28 grid items-center gap-10 rounded-3xl border border-gris bg-white p-6 shadow-xl shadow-marine/5 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14"
        >
          <div key={active.id} className="motion-safe:animate-[fade-in_0.4s_ease-out]">
            <p className="inline-flex items-center gap-2 rounded-full bg-electrique/10 px-3 py-1 text-sm font-semibold text-electrique">
              <ActivityIcon id={active.id} size={16} />
              {active.label}
            </p>
            <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-marine sm:text-3xl">{active.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-texte-doux">{active.intro}</p>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.12em] text-electrique">
              {t.audiences.canShow}
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {active.examples.map((example) => (
                <li key={example} className="flex gap-3 rounded-xl bg-casse p-3 text-[15px] leading-snug text-marine">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-electrique text-white">
                    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {example}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-texte-doux">{t.audiences.dependsOnOffer}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#devis"
                data-cta={`activite-${active.id}`}
                data-magnetic
                onClick={() => sendActivity(active.label)}
                className={`${buttonPrimary} shine relative overflow-hidden`}
              >
                {t.audiences.cta} <span aria-hidden="true" className="nudge-arrow">{t.arrow}</span>
              </a>
              <a href="#offres" className={buttonSecondary}>
                {t.audiences.seeOffers}
              </a>
            </div>
          </div>

          <figure ref={demoRef} key={`demo-${active.id}`} className="relative motion-safe:animate-[fade-in_0.5s_ease-out]">
            <span className="absolute -top-3 start-4 z-10 rounded-full bg-marine px-3 py-1 text-xs font-semibold text-white shadow-md">
              {t.audiences.demoBadge}
            </span>
            <Tilt>
              <div role="img" aria-label={t.audiences.demoAria(active.label)}>
                <DemoMockup audience={active} lang={lang} />
              </div>
            </Tilt>
            <figcaption className="mt-3 text-center text-xs text-texte-doux">
              {t.audiences.demoCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
