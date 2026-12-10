/*
  Logo ODD — Olyndira Djenne DORA
  Marque officielle : fichier `public/logo.png` (monogramme « DoD », dégradé rose).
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
  return (
    <img
      src="/logo.png"
      alt=""
      aria-hidden="true"
      className="object-contain select-none"
      style={{ height: size * 1.25, width: 'auto' }}
      draggable={false}
    />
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
              fontSize: size * 0.4,
              letterSpacing: '0.03em',
              color: nameColor || 'var(--text-heading)',
            }}
          >
            Olyndira&nbsp;Djenne&nbsp;DORA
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
