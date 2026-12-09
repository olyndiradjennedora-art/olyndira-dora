import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { StatItem } from '../types';

export default function Stats() {
  const { t } = useTranslation();
  const items = t('stats.items', { returnObjects: true }) as StatItem[];

  return (
    <section className="py-20 md:py-28 overflow-hidden bg-espresso">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display font-medium mx-auto max-w-3xl leading-[1.12] text-[clamp(1.9rem,4.5vw,3.2rem)] text-od-heading"
        >
          {t('stats.statementLead')} <span className="text-gold">{t('stats.statementHighlight')}</span>{' '}
          {t('stats.statementRest')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-6 max-w-2xl mx-auto leading-relaxed text-[16px] text-od-body"
        >
          {t('stats.body')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-9 flex justify-center"
        >
          <Link
            to="/#contact"
            className="group flex items-center gap-2 px-8 py-4 text-xs font-semibold tracking-[0.15em] uppercase rounded-full bg-od-heading text-espresso transition-transform hover:scale-105"
          >
            {t('stats.cta')}
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-16 md:mt-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-8 py-10 border-y border-od-line">
          {items.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="text-center"
            >
              <div className="font-display font-semibold leading-none text-[clamp(2.4rem,5vw,3.4rem)]">
                <span className="text-gold">{s.value}</span>
              </div>
              <div className="eyebrow mt-3 text-[10px] text-od-muted">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
