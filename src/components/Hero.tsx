import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Marquee from './Marquee';
import heroBg from '../assets/hero-bg.jpg';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-28 pb-6 overflow-hidden bg-espresso">
      {/* Image de fond */}
      <img src={heroBg} alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-center" />
      {/* Voiles de contraste — s'adaptent au thème (clair en thème clair, sombre en thème sombre) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--hero-veil-1),var(--hero-veil-2)_45%,var(--hero-veil-end))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,var(--hero-radial-1),var(--hero-radial-2))]" />
      <div className="pointer-events-none absolute -top-40 -right-32 w-[40rem] h-[40rem] rounded-full opacity-25 blur-3xl bg-[radial-gradient(circle,var(--gold)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-[32rem] h-[32rem] rounded-full opacity-25 blur-3xl bg-[radial-gradient(circle,var(--gold-2)_0%,transparent_65%)]" />

      {/* Contenu centré */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 w-full flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 border border-od-line bg-[rgba(255,124,166,0.1)] backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60 bg-gold" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold" />
          </span>
          <span className="eyebrow text-[10px] text-od-body">{t('hero.badge')}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="eyebrow text-[11px] mb-6 text-gold"
        >
          {t('hero.eyebrow')}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display font-medium text-od-heading max-w-3xl leading-[1.05] tracking-[-0.01em] text-[clamp(2.5rem,6vw,4.6rem)]"
          style={{ textShadow: 'var(--hero-text-shadow)' }}
        >
          {t('hero.title')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-7 max-w-2xl text-[17px] leading-relaxed text-od-body"
          style={{ textShadow: 'var(--hero-text-shadow)' }}
        >
          {t('hero.tagline')}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="eyebrow mt-6 text-[11px] text-od-muted"
        >
          — {t('hero.name')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <Link
            to="/#contact"
            className="group flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.15em] uppercase rounded-full text-[#2a0e18] bg-gradient-to-br from-gold-1 to-gold-2 shadow-lg shadow-[rgba(255,124,166,0.3)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {t('hero.getInTouch')}
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            to="/#projects"
            className="flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.15em] uppercase rounded-full border border-od-line text-od-heading bg-[rgba(255,255,255,0.04)] backdrop-blur-sm transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {t('hero.viewWork')}
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="relative z-10 mt-10"
      >
        <Marquee />
      </motion.div>
    </section>
  );
}
