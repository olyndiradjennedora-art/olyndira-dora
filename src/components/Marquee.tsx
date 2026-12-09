import { useTranslation } from 'react-i18next';

/**
 * Bandeau défilant : nom + rôle répétés, séparés par un losange rose (motif maquette).
 */
export default function Marquee() {
  const { t } = useTranslation();
  const items = [t('hero.name'), t('hero.role')];
  const base = Array.from({ length: 6 }).flatMap(() => items);
  const loop = [...base, ...base];

  return (
    <div className="w-full overflow-hidden py-4 border-y border-od-line bg-[rgba(216,27,96,0.05)]">
      <div className="animate-marquee">
        {loop.map((label, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="font-display px-7 text-[22px] font-medium text-od-heading">{label}</span>
            <span className="inline-block w-1.5 h-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
