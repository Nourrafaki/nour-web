import type { ReactNode } from "react";

/** Vrai sur votre PC (npm run dev), faux sur le site en ligne. */
export const showDrafts = process.env.NODE_ENV !== "production";

/**
 * Bloc « À compléter » : visible uniquement en développement, pour repérer
 * les informations manquantes. Rien n'est affiché sur le site en ligne.
 */
export function Draft({ children, label = "À compléter", className = "" }: { children: ReactNode; label?: string; className?: string }) {
  if (!showDrafts) return null;
  return (
    <div
      className={`rounded-xl border border-dashed border-electrique/50 bg-electrique/5 px-4 py-3 text-sm text-texte-doux ${className}`}
    >
      <span className="mr-2 inline-block rounded-full bg-electrique px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
        {label}
      </span>
      {children}
    </div>
  );
}
