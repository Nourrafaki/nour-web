"use client";

import { useEffect, useState } from "react";
import { getDictionary } from "@/lib/dictionary";
import type { Lang } from "@/lib/i18n";

/**
 * Bouton « Demander un devis » fixé en bas de l'écran sur téléphone.
 * Il apparaît après l'accueil et disparaît dès que la section devis est atteinte.
 */
export function MobileQuoteBar({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const quote = document.getElementById("devis");
      const quoteReached = quote ? quote.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(window.scrollY > 600 && !quoteReached);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-40 transition-[transform,opacity] duration-300 md:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0"
      }`}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-marine p-2 ps-4 shadow-2xl shadow-black/40">
        <p className="flex-1 text-sm leading-tight text-white/80">
          {t.mobileBar.question}
          <span className="block font-semibold text-white">{t.mobileBar.offer}</span>
        </p>
        <a
          href="#devis"
          data-cta="barre-mobile-devis"
          tabIndex={visible ? undefined : -1}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-electrique px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-4px] shadow-electrique"
        >
          {t.mobileBar.cta} {t.arrow}
        </a>
      </div>
    </div>
  );
}
