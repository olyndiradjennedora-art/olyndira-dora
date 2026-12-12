import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../types';

export default function Faq() {
  const { t } = useTranslation();
  const faqs = t('faq.items', { returnObjects: true }) as FaqItem[];
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="py-16 md:py-24 bg-cream">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="h-px w-12 bg-gold opacity-50" />
            <span className="eyebrow text-[11px] text-accent">{t('faq.eyebrow')}</span>
            <span className="h-px w-12 bg-gold opacity-50" />
          </div>
          <h2 className="font-display font-medium text-[clamp(1.5rem,3.2vw,2.3rem)] text-heading">
            {t('faq.title')} <span className="text-gold">{t('faq.highlight')}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl overflow-hidden bg-card border border-cardline"
        >
          {faqs.map(({ question, answer }, i) => (
            <div key={question} className={i < faqs.length - 1 ? 'border-b border-cardline' : ''}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
                className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-200 hover:opacity-80"
              >
                <span className="font-semibold text-[15px] leading-[1.4] pr-4 text-heading">{question}</span>
                <motion.span
                  animate={{ rotate: openIndex === i ? 135 : 0 }}
                  transition={{ duration: 0.25 }}
                  className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center border border-cardline ${
                    openIndex === i ? 'bg-gold text-[#2a0e18]' : 'bg-skill text-muted'
                  }`}
                >
                  <Plus size={15} strokeWidth={2.5} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-[14px] leading-[1.75] text-body">{answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
