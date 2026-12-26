/**
 * Maquettes de démonstration dessinées en code.
 * Ce sont des sites fictifs : aucun ne représente un vrai client.
 */

import type { ReactNode } from "react";
import { getDictionary, type Dictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import type { Audience, AudienceId } from "@/lib/site-config";
import { ActivityIcon } from "./ActivityIcon";
import {
  BagIllustration,
  CandleIllustration,
  PlaidIllustration,
  ServicesIllustration,
  StorefrontIllustration,
  TajineIllustration,
} from "@/components/illustrations/Illustrations";

function BrowserFrame({ address, children }: { address: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gris bg-white shadow-2xl shadow-marine/15">
      <div className="flex items-center gap-3 border-b border-gris bg-casse px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-gris" />
          <span className="h-2.5 w-2.5 rounded-full bg-gris" />
          <span className="h-2.5 w-2.5 rounded-full bg-gris" />
        </div>
        <div dir="ltr" className="flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-texte-doux rtl:text-right">
          {address}
        </div>
      </div>
      {children}
    </div>
  );
}

function MiniNav({ name, links, dark = false }: { name: string; links: string; dark?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-5 py-3 text-[11px] ${dark ? "text-white/60" : "text-texte-doux"}`}>
      <span className={`font-display text-sm font-bold ${dark ? "text-white" : "text-marine"}`}>{name}</span>
      <span className="hidden sm:inline">{links}</span>
    </div>
  );
}

type Demos = Dictionary["demos"];

function RestaurantMockup({ t }: { t: Demos }) {
  const d = t.restaurant;
  return (
    <BrowserFrame address="restaurant-demo.ma">
      <div className="relative bg-marine">
        <MiniNav name={d.name} links={d.links} dark />
        <div className="flex items-end justify-between gap-3 px-5 pb-4 text-white">
          <p className="font-display text-lg font-bold leading-tight">{d.headline}</p>
          <span className="shrink-0 rounded-full bg-electrique px-3 py-1.5 text-[11px] font-semibold">{d.reserve}</span>
        </div>
        <TajineIllustration className="block h-auto w-full" />
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-electrique">{d.menuLabel}</p>
          <ul className="mt-2 divide-y divide-gris text-[13px]">
            {d.menu.map(([dish, price]) => (
              <li key={dish} className="flex justify-between py-2">
                <span className="text-marine">{dish}</span>
                <span className="font-semibold text-marine">{price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg bg-casse p-3 text-[12px] text-texte-doux">
          <p className="font-semibold text-marine">{d.hoursLabel}</p>
          <p className="mt-1">{d.hours}</p>
          <p className="mt-3 font-semibold text-marine">{d.addressLabel}</p>
          <p className="mt-1 text-electrique">{d.directions}</p>
        </div>
      </div>
    </BrowserFrame>
  );
}

function CommerceMockup({ t }: { t: Demos }) {
  const d = t.commerce;
  return (
    <BrowserFrame address="commerce-demo.ma">
      <MiniNav name={d.name} links={d.links} />
      <StorefrontIllustration className="block h-auto w-full" />
      <div className="grid gap-4 p-5 sm:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-electrique">{d.rayonsLabel}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {d.rayons.map((rayon) => (
              <span key={rayon} className="rounded-full bg-casse px-3 py-1 text-[12px] font-medium text-marine">{rayon}</span>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-marine p-3 text-[12px] text-white/70">
          <p className="font-semibold text-white">{d.openToday}</p>
          <p className="mt-1">{d.hours}</p>
          <span className="mt-2 inline-block rounded-full bg-electrique px-3 py-1 text-[11px] font-semibold text-white">{d.call}</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

function ServicesMockup({ t }: { t: Demos }) {
  const d = t.services;
  return (
    <BrowserFrame address="services-demo.ma">
      <MiniNav name={d.name} links={d.links} />
      <div className="grid sm:grid-cols-[1.1fr_1fr]">
        <div className="p-5 pt-2">
          <p className="font-display text-lg font-bold leading-tight text-marine">{d.headline}</p>
          <ul className="mt-4 space-y-2 text-[13px] text-texte-doux">
            {d.services.map((service, index) => (
              <li key={service} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-electrique/10 text-[10px] font-bold text-electrique">
                  {index + 1}
                </span>
                {service}
              </li>
            ))}
          </ul>
          <span className="mt-4 inline-block rounded-full bg-electrique px-3 py-1.5 text-[11px] font-semibold text-white">
            {d.cta}
          </span>
        </div>
        <ServicesIllustration className="block h-full w-full object-cover" />
      </div>
    </BrowserFrame>
  );
}

const productArt = [BagIllustration, PlaidIllustration, CandleIllustration];

function BoutiqueMockup({ t }: { t: Demos }) {
  const d = t.boutique;
  const products = d.products.map(([name, price], index) => ({ name, price, Art: productArt[index] }));
  return (
    <BrowserFrame address="boutique-demo.ma">
      <div className="flex items-center justify-between border-b border-gris px-5 py-3">
        <span className="font-display text-sm font-bold text-marine">{d.name}</span>
        <span className="rounded-full bg-marine px-3 py-1 text-[11px] font-semibold text-white">{d.cart}</span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-electrique">{d.newLabel}</p>
          <p className="text-[11px] text-texte-doux">{d.categories}</p>
        </div>
        <ul className="mt-3 grid grid-cols-3 gap-3">
          {products.map(({ name, price, Art }) => (
            <li key={name}>
              <div className="overflow-hidden rounded-lg">
                <Art className="block aspect-square h-auto w-full" />
              </div>
              <p className="mt-2 truncate text-[12px] text-marine">{name}</p>
              <p className="text-[12px] font-semibold text-marine">{price}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-lg bg-electrique px-3 py-2 text-center text-[12px] font-semibold text-white">
          {d.addToCart}
        </div>
      </div>
    </BrowserFrame>
  );
}

/** Démonstration construite à partir des données de l'activité (site-config.ts). */
function GenericMockup({ audience, t, arrow }: { audience: Audience; t: Demos; arrow: string }) {
  const demo = audience.demo;
  const d = t.generic;
  if (!demo) return <></>;
  return (
    <BrowserFrame address={`${audience.id}-demo.ma`}>
      <div className="relative overflow-hidden bg-marine">
        <MiniNav name={demo.name} links={d.links} dark />
        <div className="relative px-5 pb-8 pt-3 text-white">
          <p className="max-w-[70%] font-display text-xl font-bold leading-tight">{demo.tagline}</p>
          <span className="mt-4 inline-block rounded-full bg-electrique px-3 py-1.5 text-[11px] font-semibold">{demo.cta}</span>
          <span aria-hidden="true" className="absolute -bottom-6 end-2 text-electrique-clair/25">
            <ActivityIcon id={audience.id} size={150} />
          </span>
        </div>
        <div aria-hidden="true" className="light-line absolute inset-x-0 bottom-0" />
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-electrique">{d.discover}</p>
          <ul className="mt-2 divide-y divide-gris text-[13px]">
            {demo.items.map((item) => (
              <li key={item} className="flex items-center justify-between gap-3 py-2 text-marine">
                {item}
                <span aria-hidden="true" className="text-electrique">{arrow}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-lg bg-casse p-3 text-[12px] text-texte-doux">
          <div>
            <p className="font-semibold text-marine">{d.contact}</p>
            <p className="mt-1">{d.contactWays}</p>
          </div>
          <span className="w-fit rounded-full bg-marine px-3 py-1 text-[11px] font-semibold text-white">{d.writeUs}</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

const customMockups: Partial<Record<AudienceId, (props: { t: Demos }) => React.JSX.Element>> = {
  restaurant: RestaurantMockup,
  commerce: CommerceMockup,
  services: ServicesMockup,
  boutique: BoutiqueMockup,
};

/** Maquette fictive d'une activité : dédiée si elle existe, sinon construite depuis les données. */
export function DemoMockup({ audience, lang }: { audience: Audience; lang: Lang }) {
  const t = getDictionary(lang);
  const Custom = customMockups[audience.id];
  return Custom ? <Custom t={t.demos} /> : <GenericMockup audience={audience} t={t.demos} arrow={t.arrow} />;
}
