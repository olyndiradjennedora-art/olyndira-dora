import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { ProcessStep } from '../types';
import analyseImg from '../assets/service-analyse.jpg';
import designImg from '../assets/service-design.jpg';
import deployImg from '../assets/service-web.jpg';

const stepImages = [analyseImg, designImg, deployImg];

export default function Process() {
  const { t } = useTranslation();
  const steps = t('process.steps', { returnObjects: true }) as ProcessStep[];

  return (
    <section className="py-24 md:py-32 bg-espresso">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-[32px] px-6 sm:px-10 py-14 md:py-20 bg-cream border border-cardline">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-14 text-center"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold opacity-50" />
              <span className="eyebrow text-[11px] text-accent">{t('process.eyebrow')}</span>
              <span className="h-px w-12 bg-gold opacity-50" />
            </div>
            <h2 className="font-display font-medium mx-auto max-w-2xl leading-[1.12] text-[clamp(2rem,4.5vw,3.2rem)] text-heading">
              {t('process.title')} <span className="text-gold">{t('process.highlight')}</span>
            </h2>
            <p className="mt-5 max-w-xl mx-auto leading-relaxed text-[16px] text-muted">{t('process.description')}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="group relative overflow-hidden rounded-2xl bg-card border border-cardline"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={stepImages[i]} alt={step.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,20,16,0.6),transparent_70%)]" />
                  <span className="font-display font-bold absolute bottom-3 left-5 text-[42px] leading-none text-white/90">{step.step}</span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold mb-3 text-[20px] text-heading">{step.title}</h3>
                  <p className="text-[14px] leading-[1.7] text-muted">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
