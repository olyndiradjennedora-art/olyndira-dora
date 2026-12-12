import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Globe, Monitor, Smartphone, PenTool, Layers, UploadCloud,
  ArrowUpRight, Check,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ServiceItem } from '../types';

import webImg from '../assets/service-web.jpg';
import desktopImg from '../assets/service-desktop.jpg';
import mobileImg from '../assets/service-mobile.jpg';
import designImg from '../assets/service-design.jpg';
import analyseImg from '../assets/service-analyse.jpg';
import deployImg from '../assets/service-deploy.jpg';

const media: Record<string, { img: string; icon: LucideIcon }> = {
  web: { img: webImg, icon: Globe },
  desktop: { img: desktopImg, icon: Monitor },
  mobile: { img: mobileImg, icon: Smartphone },
  design: { img: designImg, icon: PenTool },
  analyse: { img: analyseImg, icon: Layers },
  deploy: { img: deployImg, icon: UploadCloud },
};

export default function Services() {
  const { t } = useTranslation();
  const items = t('services.items', { returnObjects: true }) as ServiceItem[];

  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden bg-cream">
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
            <span className="eyebrow text-[11px] text-accent">{t('services.eyebrow')}</span>
            <span className="h-px w-12 bg-gold opacity-50" />
          </div>
          <h2 className="font-display font-medium mx-auto max-w-3xl leading-[1.12] text-[clamp(1.5rem,3.2vw,2.3rem)] text-heading">
            {t('services.title')} <span className="text-gold">{t('services.highlight')}</span>
          </h2>
          <p className="mt-5 max-w-xl mx-auto leading-relaxed text-[16px] text-muted">{t('services.description')}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((srv, i) => {
            const m = media[srv.key] ?? media.web;
            const Icon = m.icon;
            return (
              <motion.article
                key={srv.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
                className="group relative overflow-hidden flex flex-col rounded-[18px] bg-card border border-cardline"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={m.img} alt={srv.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,20,16,0.78)_0%,rgba(28,20,16,0.1)_55%,transparent_100%)]" />
                  <div className="absolute bottom-4 left-4 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-sm text-[#2a0e18] bg-gradient-to-br from-gold-1 to-gold-2">
                    <Icon size={20} />
                  </div>
                  <span className="font-display font-semibold absolute top-2 right-4 text-[58px] leading-none text-white/15">0{i + 1}</span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-semibold mb-3 text-[21px] leading-tight text-heading">{srv.title}</h3>
                  <p className="text-[14px] leading-[1.7] text-muted">{srv.description}</p>

                  <ul className="mt-5 space-y-2">
                    {srv.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-[13.5px] text-body">
                        <Check size={14} strokeWidth={2.5} className="shrink-0 mt-0.5 text-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex justify-center"
        >
          <Link
            to="/#contact"
            className="group flex items-center gap-2 px-9 py-4 rounded-full text-xs font-semibold tracking-[0.15em] uppercase bg-heading text-cream-2 transition-transform hover:scale-105"
          >
            {t('services.cta')}
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
