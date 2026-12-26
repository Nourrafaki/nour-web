import type { Metadata } from "next";
import Link from "next/link";
import { Draft, showDrafts } from "@/components/ui/Draft";
import { container } from "@/components/ui/styles";
import { filled, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales et informations sur les données personnelles du site Nour Web.",
  alternates: { canonical: "/mentions-legales" },
};

const { legal, contact } = siteConfig;

/** Ligne affichée seulement si l'information est renseignée. */
function Line({ label, value }: { label: string; value: string }) {
  const content = filled(value);
  if (!content) {
    return showDrafts ? (
      <li>
        <Draft className="my-1" label="Manquant">{label}</Draft>
      </li>
    ) : null;
  }
  return (
    <li>
      {label} : {content}
    </li>
  );
}

export default function MentionsLegales() {
  const email = filled(contact.email);
  const host = filled(legal.host);

  return (
    <div className={`${container} max-w-3xl py-16 sm:py-20`}>
      <Link href="/" className="text-sm font-semibold text-electrique hover:underline">
        ← Retour à l&apos;accueil
      </Link>
      <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-marine">Mentions légales</h1>
      <Draft className="mt-4">
        Page à compléter et à faire vérifier selon votre statut avant la mise en ligne. Les lignes manquantes sont
        masquées sur le site en ligne.
      </Draft>

      <div className="mt-10 space-y-10 leading-relaxed text-texte-doux [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-marine">
        <section>
          <h2>Éditeur du site</h2>
          <ul className="mt-3 space-y-1">
            <li>Nom commercial : {siteConfig.name}</li>
            <Line label="Nom ou raison sociale" value={legal.owner} />
            <Line label="Statut juridique" value={legal.status} />
            <Line label="ICE" value={legal.ice} />
            <Line label="Adresse" value={legal.address} />
            <Line label="E-mail" value={contact.email} />
          </ul>
        </section>

        <section>
          <h2>Hébergement</h2>
          {host ? <p className="mt-3">{host}</p> : <Draft className="mt-3" label="Manquant">Hébergeur (legal.host).</Draft>}
        </section>

        <section id="donnees">
          <h2>Données personnelles</h2>
          <p className="mt-3">
            Le formulaire de devis ne stocke aucune donnée sur ce site : il prépare un message que vous envoyez
            vous-même par WhatsApp (service de Meta). Les informations de ce message (nom, e-mail ou numéro de
            téléphone, formule souhaitée et description du projet) servent uniquement à répondre à votre demande.
          </p>
          {email && (
            <p className="mt-3">
              Pour demander l&apos;accès, la rectification ou la suppression de vos données, écrivez à {email}.
            </p>
          )}
          <Draft className="mt-3" label="À vérifier">
            Durée de conservation, service utilisé pour recevoir les demandes, et obligations applicables au Maroc
            (loi 09-08, démarches auprès de la CNDP).
          </Draft>
          <p className="mt-3">Ce site n&apos;utilise pas d&apos;outil de mesure d&apos;audience ni de cookies publicitaires.</p>
        </section>

        <section>
          <h2>Contenus et illustrations</h2>
          <p className="mt-3">
            Les exemples de sites et les illustrations présentés sont des démonstrations fictives créées pour
            illustrer nos services. Ils ne représentent pas de vrais clients.
          </p>
        </section>
      </div>
    </div>
  );
}
