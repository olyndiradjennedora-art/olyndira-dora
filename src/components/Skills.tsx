import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import type { IconType } from 'react-icons';
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript,
  SiReact, SiNextdotjs, SiAstro, SiTailwindcss, SiBootstrap,
  SiFigma, SiVite, SiFramer,
  SiNodedotjs, SiSpringboot, SiSpringsecurity, SiThymeleaf, SiOpenjdk,
  SiGit, SiIntellijidea, SiAndroidstudio, SiFlutter, SiCursor,
  SiPostgresql, SiMysql, SiSqlite, SiVercel, SiXampp,
} from 'react-icons/si';
// VS Code, SQL Server et WAMP n'ont plus de logo de marque dans Simple Icons :
// on utilise des icônes lucide génériques avec leurs couleurs de marque.
import { Code2, Database, Server } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Skill = { icon: IconType | LucideIcon; label: string; color: string };
type Category = { label: string; color: string; skills: Skill[] };

const categories: Category[] = [
  {
    label: 'Frontend',
    color: '#E63B82',
    skills: [
      { icon: SiHtml5, label: 'HTML5', color: '#E34F26' },
      { icon: SiCss, label: 'CSS3', color: '#1572B6' },
      { icon: SiJavascript, label: 'JavaScript', color: '#D4A800' },
      { icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
      { icon: SiReact, label: 'React', color: '#00B0CC' },
      { icon: SiNextdotjs, label: 'Next.js', color: '#666666' },
      { icon: SiAstro, label: 'Astro', color: '#FF5D01' },
      { icon: SiTailwindcss, label: 'Tailwind CSS', color: '#06B6D4' },
      { icon: SiBootstrap, label: 'Bootstrap', color: '#7952B3' },
      { icon: SiFigma, label: 'Figma', color: '#F24E1E' },
      { icon: SiVite, label: 'Vite', color: '#646CFF' },
      { icon: SiFramer, label: 'Framer Motion', color: '#0055FF' },
    ],
  },
  {
    label: 'Backend',
    color: '#D81B60',
    skills: [
      { icon: SiOpenjdk, label: 'Java', color: '#5382a1' },
      { icon: SiSpringboot, label: 'Spring Boot', color: '#6DB33F' },
      { icon: SiSpringsecurity, label: 'Spring Security', color: '#6DB33F' },
      { icon: SiThymeleaf, label: 'Thymeleaf', color: '#005C00' },
      { icon: SiNodedotjs, label: 'Node.js', color: '#339933' },
    ],
  },
  {
    label: 'DevOps',
    color: '#C2185B',
    skills: [
      { icon: SiGit, label: 'Git', color: '#F05032' },
      { icon: Code2, label: 'VS Code', color: '#007ACC' },
      { icon: SiCursor, label: 'Cursor', color: '#8A8A8A' },
      { icon: SiIntellijidea, label: 'IntelliJ IDEA', color: '#FE315D' },
      { icon: SiAndroidstudio, label: 'Android Studio', color: '#3DDC84' },
      { icon: SiFlutter, label: 'Flutter', color: '#0085BA' },
      { icon: SiVercel, label: 'Vercel', color: '#888888' },
    ],
  },
  {
    label: 'BDD',
    color: '#AD1457',
    skills: [
      { icon: SiPostgresql, label: 'PostgreSQL', color: '#336791' },
      { icon: SiMysql, label: 'MySQL', color: '#00758F' },
      { icon: Database, label: 'SQL Server', color: '#CC2927' },
      { icon: SiSqlite, label: 'SQLite', color: '#4A90D9' },
      { icon: SiXampp, label: 'XAMPP', color: '#FB9600' },
      { icon: Server, label: 'WAMP', color: '#D6435B' },
    ],
  },
];

function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex flex-col"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-6 rounded-full" style={{ background: category.color }} />
        <span className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: category.color }}>
          {category.label}
        </span>
        <div className="flex-1 h-px opacity-25" style={{ background: category.color }} />
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {category.skills.map(({ icon: Icon, label, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 + i * 0.03, duration: 0.4 }}
            whileHover={{ scale: 1.06 }}
            className="flex flex-col items-center gap-2 p-3 rounded-xl cursor-default transition-all duration-300 bg-skill border border-skillline"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
              <Icon size={22} style={{ color }} />
            </div>
            <span className="text-xs text-center leading-tight text-skilllabel">{label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-12 bg-gold opacity-50" />
            <span className="eyebrow text-[11px] text-accent">{t('skills.eyebrow')}</span>
            <span className="h-px w-12 bg-gold opacity-50" />
          </div>
          <h2 className="font-display font-medium text-[clamp(1.5rem,3.2vw,2.3rem)] text-heading">
            {t('skills.title')} <span className="text-gold">{t('skills.highlight')}</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto leading-relaxed text-[16px] text-muted">{t('skills.description')}</p>
        </motion.div>

        <div className="flex flex-col gap-10 max-w-4xl mx-auto">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.label} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
