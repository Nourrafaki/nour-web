import Image from "next/image";
import { Draft } from "@/components/ui/Draft";
import { container, eyebrow, sectionTitle } from "@/components/ui/styles";
import { getContent } from "@/lib/content";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";
import { filled } from "@/lib/site-config";

export function About({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).about;
  const bio = filled(getContent(lang).about.bio);

  return (
    <section id="nour-web" className="overflow-hidden py-20 sm:py-28">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <div data-reveal="left" className="halo relative overflow-hidden rounded-3xl border border-gris bg-white p-10 shadow-xl shadow-marine/5 sm:p-14">
          <Image
            src="/images/logo-nour-web.png"
            alt={t.logoAlt}
            width={1124}
            height={672}
            sizes="(min-width: 1024px) 400px, 80vw"
            className="mx-auto h-auto w-full max-w-sm"
          />
          <p className="mt-8 text-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-electrique">
            {t.motto}
          </p>
        </div>

        <div data-stagger>
          <p className={eyebrow}>{t.eyebrow}</p>
          <h2 data-split className={`${sectionTitle} mt-3`}>{t.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-texte-doux">{t.text}</p>
          {bio ? (
            <p className="mt-4 text-lg leading-relaxed text-texte-doux">{bio}</p>
          ) : (
            <Draft className="mt-4">Courte présentation de vous (about.bio dans site-config.ts). Masquée en ligne tant qu&apos;elle est vide.</Draft>
          )}

          <ul data-stagger className="mt-8 grid gap-4 sm:grid-cols-3">
            {t.commitments.map((item) => (
              <li key={item.title} data-spotlight className="rounded-2xl border border-gris bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-electrique/30 hover:shadow-lg hover:shadow-marine/5">
                <p className="font-display font-semibold text-marine">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-texte-doux">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
