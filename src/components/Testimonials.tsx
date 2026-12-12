import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';
import type { TestimonialItem } from '../types';
import eliaaraPerson from '../assets/person-eliaara.jpg';
import sknPerson from '../assets/person-skn.jpg';

/** Portraits des clients. */
const people: Record<string, string> = {
  eliaara: eliaaraPerson,
  skn: sknPerson,
};

export default function Testimonials() {
  const { t } = useTranslation();
  const items = t('testimonials.items', { returnObjects: true }) as TestimonialItem[];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-cream-2">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-gold opacity-50" />
            <span className="eyebrow text-[11px] text-accent">{t('testimonials.eyebrow')}</span>
            <span className="h-px w-12 bg-gold opacity-50" />
          </div>
          <h2 className="font-display font-medium text-[clamp(1.5rem,3.2vw,2.3rem)] text-heading">
            {t('testimonials.title')} <span className="text-gold">{t('testimonials.highlight')}</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto leading-relaxed text-[16px] text-muted">{t('testimonials.description')}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {items.map((item, i) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative flex flex-col rounded-2xl p-7 bg-card border border-cardline"
            >
              <Quote size={34} className="shrink-0 mb-4 text-accent opacity-80" fill="currentColor" />
              <blockquote className="flex-1 text-[15px] leading-[1.75] text-body">“{item.quote}”</blockquote>

              <figcaption className="mt-6 pt-5 border-t border-cardline flex items-center gap-3">
                {people[item.key] ? (
                  <img
                    src={people[item.key]}
                    alt={item.name}
                    loading="lazy"
                    className="w-12 h-12 rounded-full object-cover shrink-0 border-2 border-[var(--gold)]/40"
                  />
                ) : (
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold text-sm text-white"
                    style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}99)` }}
                  >
                    {item.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="font-display font-semibold text-[15px] leading-tight text-heading">{item.name}</p>
                  <p className="truncate text-[12.5px] text-muted">{item.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
