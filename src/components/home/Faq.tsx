import { showDrafts } from "@/components/ui/Draft";
import { container, eyebrow, sectionTitle } from "@/components/ui/styles";
import { siteConfig } from "@/lib/site-config";

/** En ligne, seules les réponses confirmées sont affichées. */
const items = siteConfig.faq.filter((item) => item.confirmed || showDrafts);

export function Faq() {
  return (
    <section id="questions" className="reveal border-t border-gris bg-white py-20 sm:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className={eyebrow}>Questions fréquentes</p>
          <h2 className={`${sectionTitle} mt-3`}>Vos questions avant de vous lancer.</h2>
          <p className="mt-5 leading-relaxed text-texte-doux">
            Une question qui n&apos;est pas ici ? Posez-la directement dans votre demande.
          </p>
          <a href="#devis" className="mt-6 inline-block font-semibold text-electrique hover:underline">
            Poser ma question →
          </a>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-gris bg-casse px-6 py-5 transition-colors open:border-electrique/40 open:bg-white open:shadow-lg open:shadow-marine/5"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-semibold text-marine group-open:text-electrique [&::-webkit-details-marker]:hidden">
                <span>
                  {item.question}
                  {!item.confirmed && (
                    <span className="ml-2 inline-block rounded-full bg-electrique px-2 py-0.5 align-middle font-sans text-[11px] font-semibold uppercase tracking-wider text-white">
                      À valider
                    </span>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-electrique shadow-sm transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              {item.list && (
                <ul className="mt-4 space-y-3 pr-10">
                  {item.list.map((entry) => (
                    <li key={entry.title} className="rounded-xl border border-gris bg-casse px-4 py-3">
                      <p className="font-semibold text-marine">{entry.title}</p>
                      <p className="mt-1 leading-relaxed text-texte-doux">{entry.text}</p>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-3 pr-10 leading-relaxed text-texte-doux">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
