import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { RootDocument } from "@/components/layout/RootDocument";
import { defaultMetadata } from "@/lib/seo";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = defaultMetadata("fr");

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return (
    <RootDocument lang="fr" fontClassName={`${inter.variable} ${bricolage.variable}`}>
      {children}
    </RootDocument>
  );
}
