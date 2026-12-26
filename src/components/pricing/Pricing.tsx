"use client";

import { useRef, useState, type PointerEvent } from "react";
import { showDrafts } from "@/components/ui/Draft";
import { container } from "@/components/ui/styles";
import { Comparison } from "./Comparison";
import { getContent } from "@/lib/content";
import { getDictionary, type Dictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import type { Offer, OfferId } from "@/lib/site-config";

/** Événement écouté par le formulaire pour présélectionner la formule. */
export const OFFER_EVENT = "nour:choisir-formule";

function sendToForm(value: OfferId | "indecis") {
  window.dispatchEvent(new CustomEvent<string>(OFFER_EVENT, { detail: value }));
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------- Icônes des formules ---------- */

function OfferIcon({ id }: { id: OfferId }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (id === "essentiel") {
    return (
      <svg {...common}>
        <rect x="6" y="4" width="16" height="20" rx="2.5" />
        <path d="M10 10h8M10 14h8M10 18h5" />
      </svg>
    );
  }
  if (id === "vitrine") {
    return (
      <svg {...common}>
        <rect x="9" y="3" width="14" height="18" rx="2.5" />
        <path d="M5 7.5V22a3 3 0 0 0 3 3h11" />
        <path d="M13 9h6M13 13h6M13 17h3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 9h18l-1.6 13.1a2 2 0 0 1-2 1.9H8.6a2 2 0 0 1-2-1.9L5 9z" />
      <path d="M10 12V8a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/* ---------- Carte d'une formule ---------- */

function OfferCard({
  t,
  offer,
  index,
  selected,
  onSelect,
  cardRef,
}: {
  t: Dictionary;
  offer: Offer;
  index: number;
  selected: boolean;
  onSelect: () => void;
  cardRef: (element: HTMLElement | null) => void;
}) {
  // Halo de lumière qui suit le pointeur dans la carte.
  function moveLight(event: PointerEvent<HTMLElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  }

  // Le montant seul (« 3 500 ») ; l'unité (DH ou درهم) vient du dictionnaire.
  const amount = offer.price.replace(/[^\d\s]/g, "").trim();

  return (
    <article
      ref={cardRef}
      onPointerMove={moveLight}
      onClick={(event) => {
        if (!(event.target as HTMLElement).closest("a")) onSelect();
      }}
      aria-labelledby={`formule-${offer.id}`}
      className={`group relative flex w-[84%] shrink-0 snap-center cursor-pointer flex-col overflow-hidden rounded-3xl border p-7 transition duration-300 sm:w-[60%] md:w-auto md:shrink lg:p-8 ${
        selected
          ? "border-electrique bg-white text-marine shadow-2xl shadow-electrique/30 motion-safe:md:-translate-y-3"
          : "border-white/10 bg-white/[0.04] text-white hover:border-white/25 hover:bg-white/[0.07]"
      }`}
    >
      {/* Lumière au survol */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at var(--x, 50%) var(--y, 0%), ${
            selected ? "rgb(37 99 235 / 0.10)" : "rgb(37 99 235 / 0.28)"
          }, transparent 65%)`,
        }}
      />
      {/* Bordure lumineuse qui tourne autour de la carte choisie */}
      {selected && <div aria-hidden="true" className="glow-border" />}
      {/* Liseré lumineux en haut de la carte choisie */}
      <div
        aria-hidden="true"
        className={`light-line absolute inset-x-6 top-0 transition-opacity duration-300 ${selected ? "opacity-100" : "opacity-0"}`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${
            selected ? "bg-electrique text-white shadow-lg shadow-electrique/40" : "bg-white/10 text-electrique-clair"
          }`}
        >
          <OfferIcon id={offer.id} />
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-300 ${
            selected ? "bg-electrique/10 text-electrique opacity-100" : "opacity-0"
          }`}
          aria-hidden={!selected}
        >
          {t.pricing.matches}
        </span>
      </div>

      <p className={`relative mt-6 text-sm font-medium ${selected ? "text-electrique" : "text-electrique-clair"}`}>
        {t.pricing.formulaN(index + 1, offer.level)}
      </p>
      <h3 id={`formule-${offer.id}`} className="relative mt-2 font-display text-2xl font-bold">
        {offer.name}
      </h3>

      <p className="relative mt-5 flex items-baseline gap-2">
        <span data-count className="font-display text-5xl font-bold tabular-nums tracking-tight lg:text-[3.4rem]">{amount}</span>
        <span className={`text-lg font-semibold ${selected ? "text-texte-doux" : "text-white/60"}`}>{t.currency}</span>
      </p>

      {offer.delay && (
        <p
          className={`relative mt-3 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
            selected ? "bg-electrique/10 text-electrique" : "bg-white/10 text-white/80"
          }`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          {t.pricing.delay(offer.delay)}
        </p>
      )}

      <div className={`relative my-6 h-px ${selected ? "bg-gris" : "bg-white/10"}`} />

      <dl className="relative flex-1 space-y-5 text-[15px] leading-relaxed">
        <div>
          <dt className={`text-xs font-semibold uppercase tracking-[0.12em] ${selected ? "text-electrique" : "text-electrique-clair"}`}>
            {t.pricing.forWho}
          </dt>
          <dd className={`mt-1.5 ${selected ? "text-texte-doux" : "text-white/75"}`}>{offer.forWho}</dd>
        </div>
        <div>
          <dt className={`text-xs font-semibold uppercase tracking-[0.12em] ${selected ? "text-electrique" : "text-electrique-clair"}`}>
            {t.pricing.result}
          </dt>
          <dd className={`mt-1.5 ${selected ? "text-marine" : "text-white"}`}>{offer.result}</dd>
        </div>

        {offer.included.length > 0 && (
          <div>
            <dt className={`text-xs font-semibold uppercase tracking-[0.12em] ${selected ? "text-electrique" : "text-electrique-clair"}`}>
              {t.pricing.included}
            </dt>
            <dd>
              <ul className="mt-2 space-y-2">
                {offer.included.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 shrink-0 text-electrique">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

            </dd>
          </div>
        )}

        {offer.extras.length > 0 && (
          <div>
            <dt className={`text-xs font-semibold uppercase tracking-[0.12em] ${selected ? "text-electrique" : "text-electrique-clair"}`}>
              {t.pricing.extras}
            </dt>
            <dd className={`mt-1.5 ${selected ? "text-texte-doux" : "text-white/65"}`}>{offer.extras.join(" · ")}</dd>
          </div>
        )}
      </dl>

      {showDrafts && offer.toDecide.length > 0 && (
        <details className="relative mt-5 rounded-xl border border-dashed border-electrique/60 bg-electrique/10 p-3 text-sm">
          <summary className={`cursor-pointer font-semibold ${selected ? "text-electrique" : "text-electrique-clair"}`}>
            {t.pricing.toDecide} ({offer.toDecide.length})
          </summary>
          <ul className={`mt-2 list-disc space-y-1 ps-5 ${selected ? "text-texte-doux" : "text-white/70"}`}>
            {offer.toDecide.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </details>
      )}

      <a
        href="#devis"
        data-cta={`offre-${offer.id}`}
        onClick={() => sendToForm(offer.id)}
        className={`relative mt-8 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electrique ${
          selected
            ? "bg-electrique text-white shadow-lg shadow-electrique/30 hover:bg-[#1d4fd8]"
            : "bg-white text-marine hover:bg-casse"
        }`}
      >
        {t.pricing.cardCta}
        <span className="sr-only">{t.pricing.cardCtaFor(offer.name)}</span>
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
          {t.arrow}
        </span>
      </a>
    </article>
  );
}

/* ---------- Section ---------- */

export function Pricing({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const offers = getContent(lang).offers;
  const [selected, setSelected] = useState<OfferId | "indecis" | null>(null);
  const [visibleIndex, setVisibleIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Partial<Record<OfferId, HTMLElement | null>>>({});

  const selectedIndex = offers.findIndex((offer) => offer.id === selected);

  /** Sur téléphone, amène la carte au centre du carrousel. */
  function scrollToCard(id: OfferId) {
    const track = trackRef.current;
    const card = cardRefs.current[id];
    if (!track || !card || track.scrollWidth <= track.clientWidth) return;
    // Écart entre le centre de la carte et celui du carrousel : juste dans les deux sens de lecture.
    const trackBox = track.getBoundingClientRect();
    const cardBox = card.getBoundingClientRect();
    track.scrollBy({
      left: cardBox.left + cardBox.width / 2 - (trackBox.left + trackBox.width / 2),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  /** Amène la carte de la formule à l'écran (page et carrousel). */
  function showOffer(id: OfferId) {
    scrollToCard(id);
    cardRefs.current[id]?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "center",
      inline: "nearest",
    });
  }

  function choose(id: OfferId | "indecis") {
    setSelected(id);
    if (id !== "indecis") scrollToCard(id);
  }

  function onTrackScroll() {
    const track = trackRef.current;
    if (!track) return;
    const trackBox = track.getBoundingClientRect();
    const center = trackBox.left + trackBox.width / 2;
    let closest = 0;
    let distance = Infinity;
    offers.forEach((offer, index) => {
      const card = cardRefs.current[offer.id];
      if (!card) return;
      const cardBox = card.getBoundingClientRect();
      const d = Math.abs(cardBox.left + cardBox.width / 2 - center);
      if (d < distance) {
        distance = d;
        closest = index;
      }
    });
    setVisibleIndex(closest);
  }

  const guideOptions = [
    ...offers.map((offer) => ({ value: offer.id as OfferId | "indecis", label: offer.need })),
    { value: "indecis" as const, label: t.pricing.dontKnow },
  ];

  return (
    <section id="offres" data-glow className="halo relative overflow-hidden bg-marine py-20 text-white sm:py-28">
      <div aria-hidden="true" className="cursor-glow" />
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
      <div aria-hidden="true" className="light-line absolute inset-x-0 top-0" />

      <div className={`${container} relative`}>
        {/* En-tête */}
        <div data-stagger className="mx-auto max-w-3xl text-center">
          <p className="eyebrow-bar text-sm font-semibold uppercase tracking-[0.14em] text-electrique-clair">
            {t.pricing.eyebrow}
          </p>
          <h2 data-split className="mt-4 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            {t.pricing.titleStart}{" "}
            <span className="bg-linear-to-r from-electrique-clair to-white bg-clip-text text-transparent rtl:bg-linear-to-l">
              {t.pricing.titleHighlight}
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            {t.pricing.intro}
          </p>
        </div>

        {/* Guide interactif */}
        <fieldset data-reveal className="mx-auto mt-10 max-w-4xl">
          <legend className="sr-only">{t.pricing.needLegend}</legend>
          <div className="flex flex-wrap justify-center gap-2.5">
            {guideOptions.map((option) => {
              const active = selected === option.value;
              return (
                <label
                  key={option.value}
                  className={`relative cursor-pointer rounded-full border px-4 py-2 text-sm font-medium sm:px-5 sm:py-2.5 sm:text-[15px] transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-electrique-clair ${
                    active
                      ? "border-white bg-white text-marine shadow-lg shadow-electrique/30"
                      : "border-white/20 text-white/80 hover:border-white/50 hover:text-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="besoin-formule"
                    value={option.value}
                    checked={active}
                    onChange={() => choose(option.value)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>

          <div aria-live="polite" className="mx-auto mt-6 min-h-14 max-w-2xl">
            {selected === "indecis" ? (
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 text-center sm:flex-row sm:text-start">
                <p className="flex-1 text-white/80">{t.pricing.undecidedText}</p>
                <a
                  href="#devis"
                  onClick={() => sendToForm("indecis")}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-electrique px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-electrique/30 hover:bg-[#1d4fd8]"
                >
                  {t.pricing.describe} {t.arrow}
                </a>
              </div>
            ) : selectedIndex >= 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-electrique/40 bg-electrique/10 p-5 text-center sm:flex-row sm:text-start">
                <div className="flex-1">
                  <p className="text-sm text-electrique-clair">{t.pricing.recommendation}</p>
                  <p className="mt-0.5 text-white">
                    <strong className="font-display text-lg">{offers[selectedIndex].name}</strong>
                    <span className="text-white/70"> — {offers[selectedIndex].price}</span>
                  </p>
                  <p className="mt-1 text-sm text-white/70">{offers[selectedIndex].result}</p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                  <a
                    href="#devis"
                    data-cta={`guide-${offers[selectedIndex].id}`}
                    onClick={() => sendToForm(offers[selectedIndex].id)}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-electrique px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-electrique/30 hover:bg-[#1d4fd8]"
                  >
                    {t.pricing.quoteForThis}
                  </a>
                  <button
                    type="button"
                    onClick={() => showOffer(offers[selectedIndex].id)}
                    className="text-sm font-semibold text-electrique-clair underline-offset-4 hover:underline"
                  >
                    {t.pricing.seeDetail}
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-center text-sm text-white/60">
                {t.pricing.chooseHint}
              </p>
            )}
          </div>
        </fieldset>

        {/* Frise de progression (ordinateur) */}
        <div aria-hidden="true" className="relative mx-auto mt-12 hidden md:block">
          <div className="absolute inset-x-[16.66%] top-[7px] h-px bg-white/15" />
          <div
            className="absolute start-[16.66%] top-[7px] h-px bg-linear-to-r rtl:bg-linear-to-l from-electrique to-electrique-clair shadow-[0_0_8px_1px] shadow-electrique/70 transition-[width] duration-700 ease-out"
            style={{ width: selectedIndex >= 0 ? `${selectedIndex * 33.33}%` : "0%" }}
          />
          <div className="grid grid-cols-3">
            {offers.map((offer, index) => {
              const lit = selectedIndex >= 0 && index <= selectedIndex;
              return (
                <div key={offer.id} className="flex flex-col items-center gap-3">
                  <span
                    className={`h-[15px] w-[15px] rounded-full border-2 transition duration-500 ${
                      lit
                        ? "border-electrique-clair bg-electrique shadow-[0_0_14px_4px] shadow-electrique/60"
                        : "border-white/30 bg-marine"
                    }`}
                  />
                  <span className={`text-sm transition-colors ${index === selectedIndex ? "font-semibold text-white" : "text-white/50"}`}>
                    {offer.level}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cartes : carrousel sur téléphone, grille sur ordinateur */}
        <div
          ref={trackRef}
          data-stagger="tilt"
          onScroll={onTrackScroll}
          className="relative -mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[8%] pb-6 pt-4 [scrollbar-width:none] sm:-mx-6 md:mx-0 md:grid md:grid-cols-3 md:items-stretch md:gap-6 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {offers.map((offer, index) => (
            <OfferCard
              t={t}
              key={offer.id}
              offer={offer}
              index={index}
              selected={selected === offer.id}
              onSelect={() => choose(offer.id)}
              cardRef={(element) => {
                cardRefs.current[offer.id] = element;
              }}
            />
          ))}
        </div>

        {/* Points du carrousel (téléphone) */}
        <div className="mt-2 flex justify-center gap-2 md:hidden">
          {offers.map((offer, index) => (
            <button
              key={offer.id}
              type="button"
              onClick={() => scrollToCard(offer.id)}
              aria-label={t.pricing.seeOffer(offer.name)}
              aria-current={index === visibleIndex}
              className={`h-2 rounded-full transition-all ${index === visibleIndex ? "w-6 bg-electrique-clair" : "w-2 bg-white/30"}`}
            />
          ))}
        </div>

        <Comparison lang={lang} />

        <p data-reveal className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-white/60">
          {t.pricing.paymentNote(getContent(lang).payment)}
        </p>
      </div>
    </section>
  );
}
