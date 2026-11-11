/** Styles de boutons partagés, pour garder les appels à l'action cohérents. */

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2";

export const buttonPrimary = `${base} bg-electrique text-white shadow-lg shadow-electrique/25 hover:-translate-y-0.5 hover:bg-[#1d4fd8] hover:shadow-electrique/40 focus-visible:outline-electrique`;

export const buttonOnDark = `${base} border border-white/25 text-white hover:border-white/50 hover:bg-white/10 focus-visible:outline-white`;

export const buttonSecondary = `${base} border border-marine/15 bg-white text-marine hover:border-electrique hover:text-electrique focus-visible:outline-electrique`;

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

export const eyebrow =
  "eyebrow-bar text-sm font-semibold uppercase tracking-[0.14em] text-electrique";

export const sectionTitle =
  "font-display text-3xl font-bold leading-[1.1] tracking-tight text-marine sm:text-[2.6rem]";
