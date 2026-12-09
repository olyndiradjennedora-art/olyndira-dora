/*
  Monogramme ODD — Olyndira Djenne DORA
  Marque typographique haut de gamme SANS médaillon :
  deux lettres sérif « O » et « D » entrelacées (profondeur bi-ton) + filet fin.
  variant="emblem"     -> monogramme seul
  variant="horizontal" -> monogramme + nom
*/

type LogoProps = {
  variant?: 'emblem' | 'horizontal';
  size?: number;
  className?: string;
  nameColor?: string;
};

function Emblem({ size = 44 }: { size?: number }) {
  // ratio ~ 76/64
  const w = (size * 76) / 64;
  return (
    <svg
      width={w}
      height={size}
      viewBox="0 0 76 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="oddRose" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--gold-1)" />
          <stop offset="55%" stopColor="var(--gold)" />
          <stop offset="100%" stopColor="var(--gold-2)" />
        </linearGradient>
      </defs>

      {/* Lettre arrière « O » — ton profond, légèrement en retrait */}
      <text
        x="2"
        y="47"
        fontFamily="'Fraunces', serif"
        fontWeight="600"
        fontSize="54"
        fill="var(--accent-2)"
        opacity="0.9"
      >
        O
      </text>

      {/* Lettre avant « D » — dégradé rose, entrelacée */}
      <text
        x="28"
        y="47"
        fontFamily="'Fraunces', serif"
        fontWeight="600"
        fontSize="54"
        fill="url(#oddRose)"
      >
        D
      </text>

      {/* Filet fin couture */}
      <line x1="4" y1="56" x2="66" y2="56" stroke="url(#oddRose)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ variant = 'emblem', size = 44, className = '', nameColor }: LogoProps) {
  if (variant === 'horizontal') {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <Emblem size={size} />
        <span className="flex flex-col leading-none">
          <span
            className="font-display"
            style={{
              fontWeight: 600,
              fontSize: size * 0.44,
              letterSpacing: '0.04em',
              color: nameColor || 'var(--text-heading)',
            }}
          >
            Olyndira&nbsp;DORA
          </span>
          <span className="eyebrow" style={{ fontSize: size * 0.18, color: 'var(--accent)', marginTop: 4 }}>
            Djenne · Dev
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex ${className}`}>
      <Emblem size={size} />
    </span>
  );
}
