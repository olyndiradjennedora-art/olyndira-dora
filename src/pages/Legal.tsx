import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { LegalSection } from '../types';

export default function Legal() {
  const { t } = useTranslation();
  const sections = t('legal.sections', { returnObjects: true }) as LegalSection[];

  return (
    <main className="min-h-screen pt-32 pb-24 bg-espresso">
      <div className="max-w-3xl mx-auto px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase mb-10 text-od-muted transition-colors hover:text-accent">
          <ArrowLeft size={15} /> {t('legal.back')}
        </Link>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-display font-medium text-[clamp(2.2rem,5vw,3.4rem)] text-od-heading">{t('legal.title')}</h1>
          <p className="eyebrow text-[10px] mt-4 text-od-muted">{t('legal.updated')}</p>
        </motion.div>

        <div className="mt-12 space-y-10">
          {sections.map((s, i) => (
            <motion.section
              key={s.heading}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            >
              <h2 className="font-display font-semibold mb-3 text-[22px] text-gold">{s.heading}</h2>
              <p className="text-[16px] leading-[1.8] text-od-body">{s.body}</p>
            </motion.section>
          ))}
        </div>
      </div>
    </main>
  );
}
