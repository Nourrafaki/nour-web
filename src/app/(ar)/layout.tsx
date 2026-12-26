import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cairo } from "next/font/google";
import { RootDocument } from "@/components/layout/RootDocument";
import { defaultMetadata } from "@/lib/seo";
import "../globals.css";

/** Police lisible en arabe comme en lettres latines (prix, « Nour Web », WhatsApp). */
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = defaultMetadata("ar");

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <RootDocument lang="ar" fontClassName={cairo.variable}>
      {children}
    </RootDocument>
  );
}
