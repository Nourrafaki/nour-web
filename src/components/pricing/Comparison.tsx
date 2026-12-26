import { getContent } from "@/lib/content";
import { getDictionary, type Dictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import type { ComparisonRow, OfferId } from "@/lib/site-config";

function Cell({ value, t }: { value: ComparisonRow[OfferId]; t: Dictionary["comparison"] }) {
  if (value === true) {
    return (
      <>
        <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true" className="mx-auto text-electrique-clair">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">{t.included}</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-white/25">—</span>
        <span className="sr-only">{t.notIncluded}</span>
      </>
    );
  }
  if (value === null) return <span className="text-xs text-white/45">{t.perQuote}</span>;
  return <span className="font-semibold text-white">{value}</span>;
}

/** Tableau comparatif dépliable, construit depuis site-config.ts. */
export function Comparison({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).comparison;
  const { offers, comparison } = getContent(lang);
  return (
    <details className="group mx-auto mt-12 max-w-5xl rounded-3xl border border-white/10 bg-marine">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display text-lg font-semibold text-white sm:px-8 [&::-webkit-details-marker]:hidden">
        {t.summary}
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-electrique-clair transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>

      <div className="overflow-x-auto px-2 pb-6 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <caption className="sr-only">{t.caption}</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky start-0 bg-marine px-4 py-3 text-start font-medium text-white/50">
                <span className="sr-only">{t.element}</span>
              </th>
              {offers.map((offer) => (
                <th key={offer.id} scope="col" className="px-4 py-3 text-center">
                  <span className="block font-display text-base font-bold text-white">{offer.shortName}</span>
                  <span className="mt-0.5 block font-semibold text-electrique-clair">{offer.price}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.label} className="border-t border-white/10">
                <th scope="row" className="sticky start-0 bg-marine px-4 py-3 text-start font-medium text-white/80">
                  {row.label}
                </th>
                {offers.map((offer) => (
                  <td key={offer.id} className="px-4 py-3 text-center">
                    <Cell value={row[offer.id]} t={t} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 px-4 text-xs leading-relaxed text-white/50">
          {t.note}
        </p>
      </div>
    </details>
  );
}
