/**
 * Maquettes de démonstration dessinées en code.
 * Ce sont des sites fictifs : aucun ne représente un vrai client.
 */

import type { ReactNode } from "react";
import type { AudienceId } from "@/lib/site-config";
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
        <div className="flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-texte-doux">{address}</div>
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

function RestaurantMockup() {
  const menu = [
    ["Petit-déjeuner du matin", "45 DH"],
    ["Tajine du jour", "70 DH"],
    ["Thé à la menthe", "15 DH"],
  ];
  return (
    <BrowserFrame address="restaurant-demo.ma">
      <div className="relative bg-marine">
        <MiniNav name="Restaurant Démo" links="Menu · Horaires · Accès" dark />
        <div className="flex items-end justify-between gap-3 px-5 pb-4 text-white">
          <p className="font-display text-lg font-bold leading-tight">Cuisine maison, servie tous les jours.</p>
          <span className="shrink-0 rounded-full bg-electrique px-3 py-1.5 text-[11px] font-semibold">Réserver</span>
        </div>
        <TajineIllustration className="block h-auto w-full" />
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-electrique">Le menu</p>
          <ul className="mt-2 divide-y divide-gris text-[13px]">
            {menu.map(([dish, price]) => (
              <li key={dish} className="flex justify-between py-2">
                <span className="text-marine">{dish}</span>
                <span className="font-semibold text-marine">{price}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg bg-casse p-3 text-[12px] text-texte-doux">
          <p className="font-semibold text-marine">Horaires</p>
          <p className="mt-1">Lun – Sam · 8h – 22h</p>
          <p className="mt-3 font-semibold text-marine">Adresse</p>
          <p className="mt-1 text-electrique">Itinéraire →</p>
        </div>
      </div>
    </BrowserFrame>
  );
}

function CommerceMockup() {
  const rayons = ["Épicerie fine", "Produits locaux", "Coffrets cadeaux"];
  return (
    <BrowserFrame address="commerce-demo.ma">
      <MiniNav name="Commerce Démo" links="Produits · Horaires · Contact" />
      <StorefrontIllustration className="block h-auto w-full" />
      <div className="grid gap-4 p-5 sm:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-electrique">Nos rayons</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {rayons.map((rayon) => (
              <span key={rayon} className="rounded-full bg-casse px-3 py-1 text-[12px] font-medium text-marine">{rayon}</span>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-marine p-3 text-[12px] text-white/70">
          <p className="font-semibold text-white">Ouvert aujourd&apos;hui</p>
          <p className="mt-1">9h – 20h · Fermé le dimanche</p>
          <span className="mt-2 inline-block rounded-full bg-electrique px-3 py-1 text-[11px] font-semibold text-white">Nous appeler</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

function ServicesMockup() {
  const services = ["Conseil et diagnostic", "Intervention sur place", "Suivi après prestation"];
  return (
    <BrowserFrame address="services-demo.ma">
      <MiniNav name="Cabinet Démo" links="Services · Méthode · Contact" />
      <div className="grid sm:grid-cols-[1.1fr_1fr]">
        <div className="p-5 pt-2">
          <p className="font-display text-lg font-bold leading-tight text-marine">Des services clairs, un contact simple.</p>
          <ul className="mt-4 space-y-2 text-[13px] text-texte-doux">
            {services.map((service, index) => (
              <li key={service} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-electrique/10 text-[10px] font-bold text-electrique">
                  {index + 1}
                </span>
                {service}
              </li>
            ))}
          </ul>
          <span className="mt-4 inline-block rounded-full bg-electrique px-3 py-1.5 text-[11px] font-semibold text-white">
            Demander un rendez-vous
          </span>
        </div>
        <ServicesIllustration className="block h-full w-full object-cover" />
      </div>
    </BrowserFrame>
  );
}

function BoutiqueMockup() {
  const products = [
    { name: "Sac en cuir", price: "390 DH", Art: BagIllustration },
    { name: "Plaid tissé", price: "260 DH", Art: PlaidIllustration },
    { name: "Bougie parfumée", price: "120 DH", Art: CandleIllustration },
  ];
  return (
    <BrowserFrame address="boutique-demo.ma">
      <div className="flex items-center justify-between border-b border-gris px-5 py-3">
        <span className="font-display text-sm font-bold text-marine">Boutique Démo</span>
        <span className="rounded-full bg-marine px-3 py-1 text-[11px] font-semibold text-white">Panier · 2</span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-electrique">Nouveautés</p>
          <p className="text-[11px] text-texte-doux">Maison · Accessoires · Cadeaux</p>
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
          Ajouter au panier
        </div>
      </div>
    </BrowserFrame>
  );
}

export const demoMockups: Record<AudienceId, { Mockup: () => React.JSX.Element; label: string }> = {
  restaurant: { Mockup: RestaurantMockup, label: "Démonstration d'un site de restaurant fictif" },
  commerce: { Mockup: CommerceMockup, label: "Démonstration d'un site de commerce fictif" },
  services: { Mockup: ServicesMockup, label: "Démonstration d'un site de prestataire fictif" },
  boutique: { Mockup: BoutiqueMockup, label: "Démonstration d'une boutique en ligne fictive" },
};
