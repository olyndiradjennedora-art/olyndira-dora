import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Check } from 'lucide-react';
import { projects, getProject } from '../data/projects';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { t } = useTranslation();
  const { slug = '' } = useParams();
  const project = getProject(slug);

  if (!project) return <NotFound />;

  const base = `projects.items.${project.slug}`;
  const title = t(`${base}.title`);
  const category = t(`${base}.category`);
  const role = t(`${base}.role`);
  const overview = t(`${base}.overview`);

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const meta = [
    { label: t('projects.detail.category'), value: category },
    { label: t('projects.detail.role'), value: role },
    { label: t('projects.detail.year'), value: project.year },
  ];

  return (
    <main className="bg-espresso">
      {/* En-tête */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-espresso">
        <div
          className="pointer-events-none absolute -top-40 -right-40 w-[40rem] h-[40rem] rounded-full opacity-20 blur-3xl"
          style={{ background: `radial-gradient(circle, ${project.color} 0%, transparent 65%)` }}
        />
        <div className="relative max-w-5xl mx-auto px-6">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase mb-10 text-od-muted transition-colors hover:text-accent">
            <ArrowLeft size={15} /> {t('projects.detail.back')}
          </Link>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block text-xs tracking-[0.2em] uppercase font-semibold px-3 py-1 rounded-full mb-5 text-gold" style={{ background: `${project.color}22` }}>
              {category}
            </span>
            <h1 className="font-display font-medium leading-[1.05] text-[clamp(2.4rem,6vw,4rem)] text-od-heading">{title}</h1>
          </motion.div>
        </div>
      </section>

      {/* Visuel */}
      <section className="relative pb-4 bg-espresso">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="overflow-hidden rounded-2xl border border-od-line"
          >
            <img src={project.screenshot} alt={`${title} — aperçu`} className="w-full object-cover object-top" />
          </motion.div>
        </div>
      </section>

      {/* Contenu */}
      <section className="py-16 md:py-20 bg-espresso">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="eyebrow text-[11px] mb-5 text-gold">{t('projects.detail.overview')}</h2>
            <p className="text-[17px] leading-[1.85] text-od-body">{overview}</p>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 mt-9 px-7 py-4 text-xs font-semibold tracking-[0.15em] uppercase rounded-full text-[#2a0e18] bg-gradient-to-br from-gold-1 to-gold-2"
            >
              {t('projects.detail.visit')}
              <ExternalLink size={15} className="transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <aside className="space-y-8">
            <div className="space-y-5">
              {meta.map((m) => (
                <div key={m.label}>
                  <p className="eyebrow text-[10px] mb-1.5 text-od-muted">{m.label}</p>
                  <p className="text-[15px] text-od-heading">{m.value}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="eyebrow text-[10px] mb-3 text-od-muted">{t('projects.detail.techUsed')}</p>
              <ul className="space-y-2">
                {project.tech.map((tech) => (
                  <li key={tech} className="flex items-center gap-2 text-[14px] text-od-body">
                    <Check size={14} strokeWidth={2.5} className="text-accent" /> {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Projet suivant */}
      <section className="py-14 bg-espresso border-t border-od-line">
        <div className="max-w-5xl mx-auto px-6 flex items-center justify-between gap-6">
          <Link to="/#projects" className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-od-muted transition-colors hover:text-accent">
            <ArrowLeft size={15} /> {t('projects.detail.allProjects')}
          </Link>
          <Link to={`/projets/${next.slug}`} className="group inline-flex items-center gap-2 text-sm font-semibold text-od-heading transition-colors">
            <span className="flex flex-col items-end leading-tight">
              <span className="eyebrow text-[9px] text-od-muted">{t('projects.detail.next')}</span>
              <span className="font-display text-[18px]">{t(`projects.items.${next.slug}.title`)}</span>
            </span>
            <ArrowUpRight size={18} className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
