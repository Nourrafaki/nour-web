import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Symbole du logo Nour Web suivi du nom, pour l'en-tête. */
export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electrique-clair"
      aria-label={`${siteConfig.name} — accueil`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white p-1.5 shadow-[0_0_20px_-4px] shadow-electrique/60">
        <Image
          src="/images/logo-nour-web-symbole.png"
          alt=""
          width={866}
          height={486}
          className="h-auto w-full"
          preload
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Nour <span className="text-electrique-clair">Web</span>
        </span>
        <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 sm:block">
          Agence web · Maroc
        </span>
      </span>
    </Link>
  );
}
