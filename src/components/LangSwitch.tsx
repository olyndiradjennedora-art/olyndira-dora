import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const langs = [
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
  { code: 'en', flag: '🇬🇧', label: 'English' },
] as const;

type LangSwitchProps = {
  /** identifiant unique pour l'animation partagée (desktop vs mobile) */
  idSuffix?: string;
};

/**
 * Sélecteur de langue par drapeaux (sans libellés FR/EN), indicateur rose coulissant.
 */
export default function LangSwitch({ idSuffix = 'desktop' }: LangSwitchProps) {
  const { i18n } = useTranslation();
  const current = i18n.language?.slice(0, 2) || 'fr';

  return (
    <div
      className="relative inline-flex items-center gap-1 rounded-full p-1 bg-[var(--control-bg)] border border-[var(--control-border)]"
      role="group"
      aria-label="Language"
    >
      {langs.map(({ code, flag, label }) => {
        const active = current === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => i18n.changeLanguage(code)}
            aria-pressed={active}
            aria-label={label}
            title={label}
            className="relative w-9 h-8 flex items-center justify-center rounded-full text-[15px] leading-none transition-all"
            style={{ opacity: active ? 1 : 0.55, filter: active ? 'none' : 'grayscale(0.4)' }}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${idSuffix}`}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[var(--control-active-bg)]/15 ring-1 ring-[var(--control-active-bg)]"
              />
            )}
            <span className="relative z-10">{flag}</span>
          </button>
        );
      })}
    </div>
  );
}
