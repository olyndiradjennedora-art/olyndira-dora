import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen flex items-center justify-center px-6 text-center bg-espresso">
      <div>
        <p className="font-display font-semibold text-gold leading-none text-[clamp(5rem,18vw,11rem)]">404</p>
        <h1 className="font-display font-medium mt-4 text-[clamp(1.6rem,4vw,2.4rem)] text-od-heading">{t('notFound.title')}</h1>
        <p className="mt-4 max-w-md mx-auto text-[16px] text-od-body">{t('notFound.text')}</p>
        <Link to="/" className="inline-flex items-center gap-2 mt-9 px-7 py-4 text-xs font-semibold tracking-[0.15em] uppercase rounded-full text-[#2a0e18] bg-gradient-to-br from-gold-1 to-gold-2">
          <ArrowLeft size={15} /> {t('notFound.back')}
        </Link>
      </div>
    </main>
  );
}
