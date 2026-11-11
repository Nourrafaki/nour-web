"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { buttonPrimary, buttonSecondary, container, eyebrow, sectionTitle } from "@/components/ui/styles";
import { siteConfig, type AudienceId } from "@/lib/site-config";
import { demoMockups } from "./DemoMockups";

const audiences = siteConfig.audiences;

function AudienceIcon({ id }: { id: AudienceId }) {
  const paths: Record<AudienceId, React.JSX.Element> = {
    restaurant: <path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 0-3 3-3 6s1 4 3 4v8" />,
    commerce: <path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6" />,
    services: <path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.4 2.4-2.6-.6-.6-2.6z" />,
    boutique: <path d="M5 8h14l-1.2 12H6.2zM9 8V6a3 3 0 0 1 6 0v2" />,
  };
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[id]}
    </svg>
  );
}

export function Audiences() {
  const [activeId, setActiveId] = useState<AudienceId>("restaurant");
  const tabRefs = useRef<Partial<Record<AudienceId, HTMLButtonElement | null>>>({});
  const active = audiences.find((audience) => audience.id === activeId) ?? audiences[0];
  const { Mockup, label } = demoMockups[active.id];

  // Flèches gauche/droite pour passer d'un onglet à l'autre au clavier.
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = audiences.findIndex((audience) => audience.id === activeId);
    const next = audiences[(index + (event.key === "ArrowRight" ? 1 : -1) + audiences.length) % audiences.length];
    setActiveId(next.id);
    tabRefs.current[next.id]?.focus();
  }

  return (
    <section id="demonstrations" className="reveal relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-electrique/10 blur-3xl" />
      <div className={`${container} relative`}>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className={eyebrow}>Pour qui · Démonstrations</p>
            <h2 className={`${sectionTitle} mt-3`}>Un site pensé pour votre activité.</h2>
          </div>
          <p className="text-lg leading-relaxed text-texte-doux">
            Choisissez votre activité pour voir ce que votre site peut présenter. Les exemples sont des{" "}
            <strong className="font-semibold text-marine">démonstrations fictives</strong>, pas des projets clients.
          </p>
        </div>

        {/* Onglets */}
        <div
          role="tablist"
          aria-label="Types d'activité"
          onKeyDown={onKeyDown}
          className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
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
                onClick={() => setActiveId(audience.id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-3 text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electrique ${
                  selected
                    ? "border-marine bg-marine text-white shadow-lg shadow-marine/20"
                    : "border-gris bg-white text-marine hover:border-electrique/50 hover:text-electrique"
                }`}
              >
                <span className={selected ? "text-electrique-clair" : "text-electrique"}>
                  <AudienceIcon id={audience.id} />
                </span>
                {audience.label}
              </button>
            );
          })}
        </div>

        {/* Panneau */}
        <div
          id="panneau-activite"
          role="tabpanel"
          aria-labelledby={`onglet-${active.id}`}
          className="mt-8 grid items-center gap-10 rounded-3xl border border-gris bg-white p-6 shadow-xl shadow-marine/5 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14"
        >
          <div key={active.id} className="motion-safe:animate-[fade-in_0.4s_ease-out]">
            <h3 className="font-display text-2xl font-bold leading-snug text-marine sm:text-3xl">{active.title}</h3>
            <p className="mt-3 text-lg leading-relaxed text-texte-doux">{active.intro}</p>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.12em] text-electrique">
              Ce que votre site peut présenter
            </p>
            <ul className="mt-4 space-y-3">
              {active.examples.map((example) => (
                <li key={example} className="flex gap-3 text-marine">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electrique/10 text-electrique">
                    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {example}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-texte-doux">Le contenu exact dépend de la formule choisie.</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#devis" data-cta={`activite-${active.id}`} className={buttonPrimary}>
                Parler de mon projet
              </a>
              <a href="#offres" className={buttonSecondary}>
                Voir les offres
              </a>
            </div>
          </div>

          <figure key={`demo-${active.id}`} className="relative motion-safe:animate-[fade-in_0.5s_ease-out]">
            <span className="absolute -top-3 left-4 z-10 rounded-full bg-marine px-3 py-1 text-xs font-semibold text-white shadow-md">
              Démonstration
            </span>
            <div role="img" aria-label={label}>
              <Mockup />
            </div>
            <figcaption className="mt-3 text-center text-xs text-texte-doux">
              Exemple fictif créé pour illustrer, sans lien avec un client réel.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
