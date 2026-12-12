import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

function FadeUp({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp>
          <div className="flex items-center gap-4 mb-16 justify-center">
            <span className="h-px w-12 bg-gold opacity-50" />
            <span className="eyebrow text-[11px] text-accent">{t('about.section')}</span>
            <span className="h-px w-12 bg-gold opacity-50" />
          </div>
        </FadeUp>

        <div className="max-w-3xl mx-auto">
          {/* Bio */}
          <div className="space-y-6">
            <FadeUp delay={0.2}>
              <p className="eyebrow text-[11px] mb-2 text-accent">{t('about.intro')}</p>
              <h2 className="font-display font-medium leading-tight text-[clamp(1.5rem,3.2vw,2.3rem)] text-heading">
                {t('about.heading')}
                <span className="text-gold">{t('about.highlight')}</span>
              </h2>
            </FadeUp>

            {['paragraph1', 'paragraph2', 'paragraph3'].map((p, i) => (
              <FadeUp key={p} delay={0.3 + i * 0.1}>
                <p className="text-[16px] leading-[1.8] text-body">{t(`about.${p}`)}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
