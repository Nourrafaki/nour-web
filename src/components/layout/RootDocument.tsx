import type { ReactNode } from "react";
import { textDirection, type Lang } from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MotionEffects } from "./MotionEffects";

/** Structure commune des pages, dans la langue et le sens de lecture demandés. */
export function RootDocument({ lang, fontClassName, children }: { lang: Lang; fontClassName: string; children: ReactNode }) {
  return (
    <html lang={lang} dir={textDirection(lang)} className={`${fontClassName} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <Header lang={lang} />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} />
        <MotionEffects />
      </body>
    </html>
  );
}
