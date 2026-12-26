import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { getDictionary } from "@/lib/dictionary";
import { homePath, type Lang } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

/** Symbole du logo Nour Web suivi du nom, pour l'en-tête. Réagit au survol et au clic. */
export function Logo({ lang, onClick }: { lang: Lang; onClick?: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  const t = getDictionary(lang).logo;
  return (
    <Link
      href={homePath(lang)}
      onClick={onClick}
      title={t.title}
      className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electrique-clair"
      aria-label={`${siteConfig.name} — ${t.home}`}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_0_20px_-4px] shadow-electrique/60 transition duration-300 group-hover:shadow-[0_0_28px_-2px] group-hover:shadow-electrique motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 motion-safe:group-active:scale-95">
        <Image
          src="/images/logo-nour-web-symbole.png"
          alt=""
          width={866}
          height={486}
          className="relative h-auto w-full"
          preload
        />
        {/* Reflet de lumière (« nour ») qui traverse le symbole au survol */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-electrique-clair/60 to-transparent motion-safe:transition-transform motion-safe:duration-700 group-hover:translate-x-[450%]"
        />
      </span>
      <span className="flex flex-col leading-none">
        {/* Le nom de la marque reste en lettres latines, aussi en arabe */}
        <span dir="ltr" className="font-display text-lg font-bold tracking-tight text-white">
          Nour{" "}
          <span className="bg-linear-to-r from-electrique-clair via-white to-electrique-clair bg-[length:200%_100%] bg-clip-text text-transparent transition-[background-position] duration-700 group-hover:bg-[position:100%_0]">
            Web
          </span>
        </span>
        <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 transition-colors duration-300 group-hover:text-electrique-clair sm:block">
          {t.sub}
        </span>
      </span>
    </Link>
  );
}
