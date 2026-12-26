import { Draft } from "@/components/ui/Draft";
import { container } from "@/components/ui/styles";
import { responseTimeText } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site-config";
import { QuoteForm } from "./QuoteForm";

export function QuoteSection({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const whatsapp = whatsappLink(t.quoteSection.whatsappGreeting);
  const responseTime = responseTimeText(lang);

  return (
    <section id="devis" data-glow className="halo relative overflow-hidden bg-marine py-20 text-white sm:py-28">
      <div aria-hidden="true" className="cursor-glow" />
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_top,black,transparent_80%)]" />
      <div aria-hidden="true" className="light-line absolute inset-x-0 top-0" />
      <div className={`${container} relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
        <div data-stagger>
          <p className="eyebrow-bar text-sm font-semibold uppercase tracking-[0.14em] text-electrique-clair">{t.quoteSection.eyebrow}</p>
          <h2 data-split className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-[2.6rem]">
            {t.quoteSection.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            {t.quoteSection.intro}
          </p>

          <ol className="relative mt-8 space-y-6">
            <span aria-hidden="true" data-reveal="line-y" className="absolute bottom-4 start-[1.05rem] top-4 w-px bg-linear-to-b from-electrique to-transparent" />
            {t.quoteSection.nextSteps.map((step, index) => (
              <li key={step.title} className="relative flex gap-4">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-electrique font-display font-bold text-white shadow-lg shadow-electrique/40">
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-0.5 text-[15px] text-white/65">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {responseTime ? (
            <p className="mt-8 text-sm text-white/70">{responseTime}</p>
          ) : (
            <Draft className="mt-8 border-white/30 bg-white/5 text-white/80">Délai de réponse (contact.responseDelay).</Draft>
          )}

          {whatsapp ? (
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex-1">
                <p className="font-semibold">{t.quoteSection.preferWrite}</p>
                <p className="mt-0.5 text-sm text-white/65">{t.quoteSection.preferWriteText}</p>
              </div>
              <a href={whatsapp} data-cta="whatsapp" className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-marine hover:bg-casse">
                {t.quoteSection.whatsappButton} {t.arrow}
              </a>
            </div>
          ) : (
            <Draft className="mt-4 border-white/30 bg-white/5 text-white/80">
              Numéro WhatsApp (contact.whatsapp) : indispensable, c&apos;est là que le formulaire envoie les demandes.
            </Draft>
          )}
        </div>

        <div data-reveal="right">
          <QuoteForm lang={lang} />
        </div>
      </div>
    </section>
  );
}
