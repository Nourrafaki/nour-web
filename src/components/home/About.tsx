import Image from "next/image";
import { Draft } from "@/components/ui/Draft";
import { container, eyebrow, sectionTitle } from "@/components/ui/styles";
import { filled, siteConfig } from "@/lib/site-config";

const commitments = [
  {
    title: "Des prix affichés",
    text: "Les trois formules et leurs tarifs sont publics, avant tout échange.",
  },
  {
    title: "Un devis écrit",
    text: "Il détaille le contenu prévu avant le démarrage du projet.",
  },
  {
    title: "Des exemples honnêtes",
    text: "Les démonstrations sont clairement signalées comme fictives.",
  },
];

export function About() {
  const bio = filled(siteConfig.about.bio);

  return (
    <section id="nour-web" className="reveal py-20 sm:py-28">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <div className="halo relative overflow-hidden rounded-3xl border border-gris bg-white p-10 shadow-xl shadow-marine/5 sm:p-14">
          <Image
            src="/images/logo-nour-web.png"
            alt="Logo Nour Web"
            width={1124}
            height={672}
            sizes="(min-width: 1024px) 400px, 80vw"
            className="mx-auto h-auto w-full max-w-sm"
          />
          <p className="mt-8 text-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-electrique">
            نور · lumière
          </p>
        </div>

        <div>
          <p className={eyebrow}>À propos de Nour Web</p>
          <h2 className={`${sectionTitle} mt-3`}>« Nour » signifie lumière. C&apos;est ce que nous voulons apporter à votre activité.</h2>
          <p className="mt-5 text-lg leading-relaxed text-texte-doux">
            Nour Web est une agence marocaine de création de sites internet. Notre objectif : rendre votre
            activité plus visible et plus claire en ligne, avec des sites simples à comprendre pour vos clients.
          </p>
          {bio ? (
            <p className="mt-4 text-lg leading-relaxed text-texte-doux">{bio}</p>
          ) : (
            <Draft className="mt-4">Courte présentation de vous (about.bio dans site-config.ts). Masquée en ligne tant qu&apos;elle est vide.</Draft>
          )}

          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {commitments.map((item) => (
              <li key={item.title} className="rounded-2xl border border-gris bg-white p-5">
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
