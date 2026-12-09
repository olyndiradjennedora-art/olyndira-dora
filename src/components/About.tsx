import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import profilePhoto from '../assets/profile.jpeg';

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
  const pills = t('about.pills', { returnObjects: true }) as string[];
  const formations = t('about.formations', { returnObjects: true }) as string[];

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

        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Photo — fondue, sans cadre */}
          <FadeUp delay={0.1}>
            <div className="flex justify-center md:justify-start">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-4 rounded-[32px] opacity-30 blur-2xl bg-[radial-gradient(circle_at_50%_40%,var(--gold)_0%,transparent_70%)]" />
                <div className="relative overflow-hidden rounded-[26px] border border-cardline">
                  <img src={profilePhoto} alt="Olyndira Djenne DORA" className="w-full object-cover object-top aspect-[4/5]" />
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_35%,transparent_60%,rgba(28,20,16,0.35)_100%)]" />
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Bio */}
          <div className="space-y-6">
            <FadeUp delay={0.2}>
              <p className="eyebrow text-[11px] mb-2 text-accent">{t('about.intro')}</p>
              <h2 className="font-display font-medium leading-tight text-[clamp(2rem,4vw,3rem)] text-heading">
                {t('about.heading')}
                <span className="text-gold">{t('about.highlight')}</span>
              </h2>
            </FadeUp>

            {['paragraph1', 'paragraph2', 'paragraph3'].map((p, i) => (
              <FadeUp key={p} delay={0.3 + i * 0.1}>
                <p className="text-[16px] leading-[1.8] text-body">{t(`about.${p}`)}</p>
              </FadeUp>
            ))}

            <FadeUp delay={0.55}>
              <div className="pt-2">
                <h3 className="eyebrow text-[11px] mb-4 text-accent">{t('about.formationsTitle')}</h3>
                <ul className="space-y-3">
                  {formations.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="shrink-0 mt-0.5 flex items-center justify-center w-5 h-5 rounded-full text-[#2a0e18] bg-gradient-to-br from-gold-1 to-gold-2">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className="text-[15px] leading-[1.6] text-body">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.7}>
              <div className="flex flex-wrap gap-3 pt-2">
                {pills.map((pill) => (
                  <span key={pill} className="px-4 py-2 rounded-full text-xs font-medium tracking-wide bg-skill border border-cardline text-body">
                    {pill}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
