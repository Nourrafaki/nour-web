/**
 * Illustrations vectorielles dessinées pour Nour Web (aucune photo réelle).
 * Palette limitée aux bleus de la marque et aux neutres clairs.
 * Elles servent uniquement dans les démonstrations fictives.
 */

type Props = { className?: string };

const MARINE = "#0b1f3a";
const SOFT = "#132c4f";
const ELEC = "#2563eb";
const CLAIR = "#93b4f5";
const PALE = "#dbe6fd";
const CASSE = "#f8fafc";

/** Plat de tajine fumant sur une table. */
export function TajineIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 320 180" className={className} role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id="tj-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={SOFT} />
          <stop offset="1" stopColor={MARINE} />
        </linearGradient>
        <radialGradient id="tj-light" cx="0.7" cy="0.2" r="0.7">
          <stop offset="0" stopColor={ELEC} stopOpacity="0.55" />
          <stop offset="1" stopColor={ELEC} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tj-lid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={ELEC} />
          <stop offset="0.55" stopColor={CLAIR} />
          <stop offset="1" stopColor={ELEC} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#tj-bg)" />
      <rect width="320" height="180" fill="url(#tj-light)" />
      {/* Table */}
      <rect y="132" width="320" height="48" fill={MARINE} />
      <rect y="132" width="320" height="3" fill={ELEC} opacity="0.5" />
      {/* Vapeur */}
      <g fill="none" stroke={CASSE} strokeWidth="3" strokeLinecap="round" opacity="0.55">
        <path d="M150 40c-8-10 8-16 0-28" />
        <path d="M168 46c-8-10 8-16 0-28" />
        <path d="M186 40c-8-10 8-16 0-28" />
      </g>
      {/* Assiette et base du tajine */}
      <ellipse cx="168" cy="140" rx="96" ry="14" fill="#000" opacity="0.25" />
      <ellipse cx="168" cy="132" rx="92" ry="16" fill={PALE} />
      <ellipse cx="168" cy="128" rx="80" ry="12" fill={CASSE} />
      {/* Couvercle conique */}
      <path d="M100 126 Q168 30 236 126 Z" fill="url(#tj-lid)" />
      <path d="M120 112 Q168 96 216 112" fill="none" stroke={CASSE} strokeWidth="3" opacity="0.7" />
      <path d="M134 92 Q168 80 202 92" fill="none" stroke={MARINE} strokeWidth="2" opacity="0.35" />
      <circle cx="168" cy="54" r="7" fill={CASSE} />
      {/* Verre de thé */}
      <path d="M262 108h22l-3 26h-16z" fill={CLAIR} opacity="0.85" />
      <rect x="262" y="104" width="22" height="5" rx="2" fill={CASSE} opacity="0.9" />
    </svg>
  );
}

/** Devanture de commerce avec auvent rayé. */
export function StorefrontIllustration({ className }: Props) {
  const stripes = Array.from({ length: 8 }, (_, i) => i);
  return (
    <svg viewBox="0 0 320 180" className={className} role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id="sf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={PALE} />
          <stop offset="1" stopColor={CASSE} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#sf-sky)" />
      {/* Façade */}
      <rect x="40" y="28" width="240" height="152" rx="6" fill={MARINE} />
      <rect x="56" y="38" width="208" height="20" rx="4" fill={SOFT} />
      <rect x="120" y="44" width="80" height="8" rx="4" fill={CLAIR} />
      {/* Auvent */}
      <g>
        {stripes.map((i) => (
          <path
            key={i}
            d={`M${40 + i * 30} 64h30l-4 22h-22z`}
            fill={i % 2 === 0 ? ELEC : CASSE}
          />
        ))}
        {stripes.map((i) => (
          <path key={`f${i}`} d={`M${44 + i * 30} 86a11 6 0 0 0 22 0z`} fill={i % 2 === 0 ? ELEC : CASSE} />
        ))}
      </g>
      {/* Vitrine */}
      <rect x="56" y="100" width="128" height="68" rx="4" fill={PALE} />
      <rect x="56" y="100" width="128" height="68" rx="4" fill="none" stroke={SOFT} strokeWidth="4" />
      <g>
        <rect x="66" y="132" width="108" height="3" fill={SOFT} opacity="0.4" />
        <rect x="70" y="112" width="18" height="20" rx="2" fill={ELEC} />
        <rect x="94" y="118" width="14" height="14" rx="2" fill={CLAIR} />
        <rect x="114" y="110" width="22" height="22" rx="3" fill={SOFT} />
        <circle cx="152" cy="124" r="8" fill={ELEC} />
        <rect x="70" y="142" width="24" height="18" rx="2" fill={SOFT} />
        <rect x="100" y="146" width="16" height="14" rx="2" fill={ELEC} />
        <rect x="122" y="140" width="20" height="20" rx="2" fill={CLAIR} />
        <rect x="148" y="144" width="18" height="16" rx="2" fill={SOFT} />
      </g>
      {/* Porte */}
      <rect x="200" y="100" width="64" height="80" rx="4" fill={SOFT} />
      <rect x="208" y="108" width="48" height="40" rx="3" fill={PALE} opacity="0.85" />
      <circle cx="250" cy="150" r="3" fill={CLAIR} />
      <rect x="212" y="114" width="28" height="9" rx="4.5" fill={ELEC} />
    </svg>
  );
}

/** Sac en cuir (produit fictif). */
export function BagIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="presentation" aria-hidden="true">
      <rect width="120" height="120" fill={PALE} />
      <circle cx="90" cy="24" r="40" fill={CLAIR} opacity="0.35" />
      <path d="M44 44c0-14 32-14 32 0" fill="none" stroke={MARINE} strokeWidth="5" strokeLinecap="round" />
      <path d="M30 44h60l6 52a6 6 0 0 1-6 7H30a6 6 0 0 1-6-7z" fill={ELEC} />
      <path d="M30 44h60l1 10H29z" fill={MARINE} opacity="0.25" />
      <rect x="54" y="60" width="12" height="8" rx="2" fill={CASSE} />
    </svg>
  );
}

/** Plaid tissé plié (produit fictif). */
export function PlaidIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="presentation" aria-hidden="true">
      <rect width="120" height="120" fill={CASSE} />
      <ellipse cx="60" cy="100" rx="44" ry="6" fill={MARINE} opacity="0.12" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="18" y={34 + i * 20} width="84" height="20" rx="6" fill={i === 1 ? CLAIR : SOFT} />
          <rect x="18" y={41 + i * 20} width="84" height="3" fill={i === 1 ? ELEC : CLAIR} opacity="0.8" />
          <rect x="18" y={47 + i * 20} width="84" height="2" fill={CASSE} opacity="0.6" />
        </g>
      ))}
      <path d="M96 40v52" stroke={CASSE} strokeWidth="2" strokeDasharray="2 4" opacity="0.7" />
    </svg>
  );
}

/** Bougie parfumée en pot (produit fictif). */
export function CandleIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="presentation" aria-hidden="true">
      <rect width="120" height="120" fill={SOFT} />
      <circle cx="60" cy="40" r="34" fill={ELEC} opacity="0.35" />
      <path d="M60 22c7 9 7 16 0 22-7-6-7-13 0-22z" fill={CLAIR} />
      <path d="M60 30c3 4 3 8 0 11-3-3-3-7 0-11z" fill={CASSE} />
      <rect x="59" y="44" width="2" height="8" fill={CASSE} />
      <rect x="36" y="52" width="48" height="48" rx="8" fill={PALE} />
      <rect x="36" y="52" width="48" height="10" rx="5" fill={CASSE} />
      <rect x="44" y="72" width="32" height="14" rx="3" fill={ELEC} />
    </svg>
  );
}

/** Bloc-notes de prestataire avec liste cochée et calendrier. */
export function ServicesIllustration({ className }: Props) {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={className} role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id="sv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PALE} />
          <stop offset="1" stopColor={CASSE} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#sv-bg)" />
      <circle cx="270" cy="30" r="70" fill={CLAIR} opacity="0.3" />
      {/* Bloc-notes */}
      <rect x="60" y="24" width="120" height="146" rx="10" fill={MARINE} />
      <rect x="70" y="40" width="100" height="122" rx="6" fill={CASSE} />
      <rect x="98" y="16" width="44" height="18" rx="6" fill={ELEC} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="80" y={56 + i * 26} width="16" height="16" rx="4" fill={i < 3 ? ELEC : PALE} />
          {i < 3 && (
            <path d={`M84 ${64 + i * 26}l3 3 6-6`} fill="none" stroke={CASSE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          )}
          <rect x="104" y={58 + i * 26} width={i % 2 ? 44 : 56} height="5" rx="2.5" fill={SOFT} opacity="0.8" />
          <rect x="104" y={66 + i * 26} width="36" height="4" rx="2" fill={CLAIR} />
        </g>
      ))}
      {/* Calendrier */}
      <rect x="196" y="70" width="84" height="80" rx="10" fill="#ffffff" stroke={PALE} strokeWidth="2" />
      <rect x="196" y="70" width="84" height="20" rx="10" fill={ELEC} />
      <rect x="196" y="80" width="84" height="10" fill={ELEC} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={206 + (i % 4) * 17}
          y={98 + Math.floor(i / 4) * 16}
          width="11"
          height="10"
          rx="2"
          fill={i === 6 ? ELEC : PALE}
        />
      ))}
    </svg>
  );
}
