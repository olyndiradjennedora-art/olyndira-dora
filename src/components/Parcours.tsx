import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { GraduationCap, Building2, BookOpen, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ParcoursItem } from '../types';
import itimLogo from '../assets/itim-logo.png';
import oniLogo from '../assets/oni-logo.png';
import ikoueLogo from '../assets/ikoue-logo.png';

/**
 * Métadonnées non traduisibles de chaque étape du parcours.
 * `logo` : chemin d'un vrai logo si disponible (à déposer dans src/assets).
 *          Tant qu'il est absent, un badge monogramme coloré est affiché.
 */
type ParcoursMeta = {
  acronym: string;
  color: string;
  icon: LucideIcon;
  logo?: string;
};

const meta: Record<string, ParcoursMeta> = {
  itim: { acronym: 'ITIM', color: '#1E5BA8', icon: GraduationCap, logo: itimLogo },
  oni: { acronym: 'ONI', color: '#1E5BA8', icon: Building2, logo: oniLogo },
  ikoue: { acronym: 'IKOUE', color: '#13263F', icon: BookOpen, logo: ikoueLogo },
  rjk: { acronym: 'RJK', color: '#E06A1B', icon: Users },
};

function Badge({ m }: { m: ParcoursMeta }) {
  if (m.logo) {
    return (
      <img
        src={m.logo}
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain p-1"
        draggable={false}
      />
    );
  }
  const Icon = m.icon;
  return (
    <div className="flex flex-col items-center justify-center gap-0.5">
      <Icon size={20} style={{ color: m.color }} />
      <span className="font-display font-bold leading-none text-[10px]" style={{ color: m.color }}>
        {m.acronym}
      </span>
    </div>
  );
}

export default function Parcours() {
  const { t } = useTranslation();
  const items = t('parcours.items', { returnObjects: true }) as ParcoursItem[];

  return (
    <section id="parcours" className="py-24 md:py-32 bg-cream-2">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-gold opacity-50" />
            <span className="eyebrow text-[11px] text-accent">{t('parcours.eyebrow')}</span>
            <span className="h-px w-12 bg-gold opacity-50" />
          </div>
          <h2 className="font-display font-medium text-[clamp(1.5rem,3.2vw,2.3rem)] text-heading">
            {t('parcours.title')} <span className="text-gold">{t('parcours.highlight')}</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto leading-relaxed text-[16px] text-muted">{t('parcours.description')}</p>
        </motion.div>

        <div className="relative">
          {/* Ligne verticale de la timeline */}
          <span className="absolute left-8 md:left-[42px] top-2 bottom-2 w-px bg-cardline" aria-hidden="true" />

          <div className="space-y-8">
            {items.map((item, i) => {
              const m = meta[item.key] ?? meta.itim;
              return (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="relative flex items-start gap-5 md:gap-7"
                >
                  {/* Badge / logo de l'étape */}
                  <div
                    className={`relative z-10 shrink-0 w-16 h-16 md:w-[84px] md:h-[84px] rounded-2xl flex items-center justify-center overflow-hidden border ${m.logo ? 'bg-white' : 'bg-card'}`}
                    style={{ borderColor: `${m.color}55`, boxShadow: `0 6px 20px ${m.color}1f` }}
                  >
                    <Badge m={m} />
                  </div>

                  {/* Carte de contenu */}
                  <div className="flex-1 rounded-2xl p-6 md:p-7 bg-card border border-cardline">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span
                        className="inline-block text-[10px] tracking-[0.2em] uppercase font-semibold px-3 py-1 rounded-full"
                        style={{ background: `${m.color}18`, color: m.color }}
                      >
                        {item.type}
                      </span>
                      <span className="text-[12px] font-semibold tracking-wide text-muted">{item.period}</span>
                    </div>
                    <h3 className="font-display font-semibold text-[20px] leading-tight text-heading">{item.role}</h3>
                    <p className="mt-1 text-[14px] font-medium text-accent">{item.place}</p>
                    <p className="mt-3 text-[14.5px] leading-[1.7] text-muted">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
