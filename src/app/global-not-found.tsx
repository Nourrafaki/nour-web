import type { Metadata } from "next";
import { Bricolage_Grotesque, Cairo, Inter } from "next/font/google";
import Link from "next/link";
import { buttonPrimary, container } from "@/components/ui/styles";
import { baseUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const cairo = Cairo({ variable: "--font-cairo", subsets: ["arabic"] });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Page introuvable — Nour Web",
};

/** Page 404 commune aux deux langues (le site a une mise en page par langue). */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${inter.variable} ${bricolage.variable} ${cairo.variable} antialiased`}>
      <body className="font-sans">
        <main className={`${container} flex min-h-screen flex-col items-start justify-center py-24`}>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-electrique">Erreur 404</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-marine">
            Cette page n&apos;existe pas.
          </h1>
          <p className="mt-4 text-lg text-texte-doux">Le lien est peut-être incorrect ou la page a été déplacée.</p>
          <Link href="/" className={`${buttonPrimary} mt-8`}>
            Retour à l&apos;accueil
          </Link>

          <div lang="ar" dir="rtl" className="mt-14 w-full border-t border-gris pt-10 font-[family-name:var(--font-cairo)]">
            <p className="text-2xl font-bold text-marine">هاد الصفحة ما كايناش.</p>
            <p className="mt-3 text-lg text-texte-doux">يمكن الرابط غالط ولا الصفحة تبدلات.</p>
            <Link href="/ar" className={`${buttonPrimary} mt-6`}>
              رجوع للصفحة الرئيسية
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
