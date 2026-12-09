import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projects" className="py-24 md:py-32 bg-cream-2">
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
            <span className="eyebrow text-[11px] text-accent">{t('projects.work')}</span>
            <span className="h-px w-12 bg-gold opacity-50" />
          </div>
          <h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.2rem)] text-heading">
            {t('projects.title')} <span className="text-gold">{t('projects.highlight')}</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto leading-relaxed text-[16px] text-muted">{t('projects.description')}</p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((p, i) => {
            const base = `projects.items.${p.slug}`;
            const title = t(`${base}.title`);
            const category = t(`${base}.category`);
            const description = t(`${base}.description`);
            return (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="group grid md:grid-cols-5 overflow-hidden rounded-2xl bg-card border border-cardline transition-all duration-300 hover:shadow-2xl"
              >
                <Link to={`/projets/${p.slug}`} className="md:col-span-2 min-h-56 relative overflow-hidden block" aria-label={title}>
                  <img
                    src={p.screenshot}
                    alt={`${title} — aperçu`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    style={{ minHeight: '224px' }}
                  />
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}50)` }} />
                </Link>

                <div className="md:col-span-3 p-8 flex flex-col justify-between gap-6">
                  <div>
                    <span className="inline-block text-xs tracking-[0.2em] uppercase font-semibold px-3 py-1 rounded-full mb-3" style={{ background: `${p.color}18`, color: p.color }}>
                      {category}
                    </span>
                    <h3 className="font-display font-semibold mb-3 text-[24px] leading-tight text-heading">{title}</h3>
                    <p className="text-[14px] leading-[1.75] text-muted">{description}</p>
                  </div>

                  <div>
                    <div className="h-px mb-5 bg-cardline" />
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 font-bold text-sm text-white" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}99)` }}>
                          {p.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold truncate text-[14px] text-heading">{title}</p>
                          <p className="truncate mt-0.5 text-[12px] text-muted">{p.year} · {category}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          to={`/projets/${p.slug}`}
                          className="flex items-center justify-center gap-1.5 rounded-lg font-semibold tracking-[0.08em] uppercase px-4 py-2.5 text-[11px] bg-heading text-card transition-transform hover:scale-[1.03]"
                        >
                          {t('projects.viewProject')}
                          <ArrowUpRight size={14} strokeWidth={2.5} />
                        </Link>
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t('projects.liveDemo')}
                          className="flex items-center justify-center w-10 h-10 rounded-lg border border-cardline text-muted transition-colors hover:text-accent"
                        >
                          <ExternalLink size={16} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
