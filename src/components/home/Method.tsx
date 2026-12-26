import type { CSSProperties } from "react";
import { container, eyebrow, sectionTitle } from "@/components/ui/styles";
import { getContent } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

function CheckList({ items, tone }: { items: string[]; tone: "light" | "dark" }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              tone === "dark" ? "bg-electrique text-white" : "bg-electrique/10 text-electrique"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={tone === "dark" ? "text-white/85" : "text-marine"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Method({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).method;
  const { steps, quotePreparation } = getContent(lang);
  return (
    <section id="methode" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className={container}>
        <div data-stagger className="max-w-2xl">
          <p className={eyebrow}>{t.eyebrow}</p>
          <h2 data-split className={`${sectionTitle} mt-3`}>{t.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-texte-doux">{t.intro}</p>
        </div>

        {/* Étapes */}
        <ol className="relative mt-14 grid gap-4 md:grid-cols-5">
          <span
            aria-hidden="true"
            data-reveal="line-x"
            className="absolute start-[2.6rem] end-[10%] top-[2.6rem] hidden h-px bg-linear-to-r rtl:bg-linear-to-l from-electrique via-electrique/40 to-gris md:block"
          />
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal
              data-spotlight
              style={{ "--d": `${0.15 + index * 0.12}s` } as CSSProperties}
              className="group relative rounded-2xl border border-gris bg-casse p-5 transition-transform duration-300 hover:-translate-y-1 md:border-0 md:bg-transparent md:p-4"
            >
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-marine font-display text-lg font-bold text-white transition duration-300 group-hover:scale-110 group-hover:bg-electrique group-hover:shadow-lg group-hover:shadow-electrique/40 md:ring-8 md:ring-white">
                {index + 1}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-marine">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-texte-doux">{step.text}</p>
            </li>
          ))}
        </ol>

        {/* Comment le devis est préparé */}
        <div data-reveal="zoom" className="mt-16 grid overflow-hidden rounded-3xl border border-gris lg:grid-cols-[0.9fr_1fr_1fr]">
          <div className="bg-casse p-8 lg:p-10">
            <p className={eyebrow}>{t.quoteEyebrow}</p>
            <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-marine">{t.quoteTitle}</h3>
            <p className="mt-3 leading-relaxed text-texte-doux">{t.quoteText}</p>
          </div>
          <div className="border-t border-gris p-8 lg:border-s lg:border-t-0 lg:p-10">
            <p className="font-display text-lg font-semibold text-marine">{t.weAsk}</p>
            <CheckList items={quotePreparation.weAsk} tone="light" />
          </div>
          <div className="halo bg-marine p-8 text-white lg:p-10">
            <p className="font-display text-lg font-semibold">{t.quoteStates}</p>
            <CheckList items={quotePreparation.quoteStates} tone="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}
