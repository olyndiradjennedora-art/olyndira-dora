import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Marquee from './Marquee';
import profilePhoto from '../assets/profile-cutout.png';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-24 pb-4 overflow-hidden bg-espresso">
      {/* Fond simple et épuré — suit le thème, avec de légers halos dorés */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,color-mix(in_srgb,var(--gold)_9%,transparent),transparent_60%)]" />
      <div className="pointer-events-none absolute -top-40 -right-32 w-[36rem] h-[36rem] rounded-full opacity-20 blur-3xl bg-[radial-gradient(circle,var(--gold)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 w-[30rem] h-[30rem] rounded-full opacity-[0.15] blur-3xl bg-[radial-gradient(circle,var(--gold-2)_0%,transparent_65%)]" />

      {/* Contenu centré */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 w-full flex-1 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative mb-4 flex justify-center"
        >
          <img
            src={profilePhoto}
            alt="Olyndira Djenne DORA"
            className="relative h-44 sm:h-52 md:h-60 w-auto object-contain"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-display font-medium text-od-heading max-w-2xl leading-[1.25] tracking-[-0.01em] text-[clamp(1.15rem,2.4vw,1.75rem)]"
          style={{ textShadow: 'var(--hero-text-shadow)' }}
        >
          {t('hero.tagline')}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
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
        className="relative z-10 mt-6"
      >
        <Marquee />
      </motion.div>
    </section>
  );
}
