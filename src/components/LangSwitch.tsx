import { useTranslation } from 'react-i18next';

const next: Record<string, { to: string; label: string; title: string }> = {
  fr: { to: 'en', label: 'FR', title: 'Switch to English' },
  en: { to: 'fr', label: 'EN', title: 'Passer en français' },
};

type LangSwitchProps = {
  /** conservé pour compatibilité d'appel (desktop / mobile) */
  idSuffix?: string;
};

/**
 * Sélecteur de langue minimal : un seul bouton affichant la langue active
 * (FR ou EN, sans drapeau) et qui bascule vers l'autre langue au clic.
 */
export default function LangSwitch({ idSuffix }: LangSwitchProps) {
  void idSuffix;
  const { i18n } = useTranslation();
  const current = i18n.language?.slice(0, 2) === 'en' ? 'en' : 'fr';
  const m = next[current];

  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(m.to)}
      aria-label={m.title}
      title={m.title}
      className="inline-flex items-center justify-center h-9 min-w-[44px] px-3 rounded-full text-[13px] font-semibold tracking-wide text-nav bg-[var(--control-bg)] border border-[var(--control-border)] transition-transform hover:scale-[1.04]"
    >
      {m.label}
    </button>
  );
}
