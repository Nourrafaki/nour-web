import Link from "next/link";
import { buttonPrimary, container } from "@/components/ui/styles";

export default function NotFound() {
  return (
    <div className={`${container} flex flex-col items-start py-24`}>
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-electrique">Erreur 404</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-marine">
        Cette page n&apos;existe pas.
      </h1>
      <p className="mt-4 text-lg text-texte-doux">Le lien est peut-être incorrect ou la page a été déplacée.</p>
      <Link href="/" className={`${buttonPrimary} mt-8`}>
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
