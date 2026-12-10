import munasphereScreenshot from '../assets/munasphere-screenshot.png';
import lyndiraScreenshot from '../assets/lyndira-screenshot.png';
import eliaaraScreenshot from '../assets/eliaara-screenshot.png';
import sknScreenshot from '../assets/skn-screenshot.png';

/**
 * Source unique des projets.
 * Les données non traduisibles (slug, image, couleur, lien, techno, année) vivent ici ;
 * les textes (titre, catégorie, descriptions) vivent dans `i18n.ts` sous `projects.items.<slug>`
 * et sont lus via `t()` dans les composants et pages.
 */
export type ProjectMeta = {
  slug: string;
  screenshot: string;
  /** initiales du client pour l'avatar */
  initials: string;
  color: string;
  liveUrl: string;
  githubUrl?: string;
  year: string;
  tech: string[];
};

export const projects: ProjectMeta[] = [
  {
    slug: 'munasphere',
    screenshot: munasphereScreenshot,
    initials: 'MU',
    color: '#C9A24B',
    liveUrl: 'https://munaspher.vercel.app/',
    year: '2024',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Vercel'],
  },
  {
    slug: 'lyndira',
    screenshot: lyndiraScreenshot,
    initials: 'LY',
    color: '#B07E2F',
    liveUrl: 'https://lyndira-fashion.vercel.app/',
    year: '2026',
    tech: ['React', 'Tailwind CSS', 'E-commerce', 'Framer Motion', 'Vercel'],
  },
  {
    slug: 'eliaara',
    screenshot: eliaaraScreenshot,
    initials: 'EL',
    color: '#8F6522',
    liveUrl: 'https://eliaara.vercel.app/',
    year: '2026',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Vercel'],
  },
  {
    slug: 'skn',
    screenshot: sknScreenshot,
    initials: 'SK',
    color: '#E85D20',
    liveUrl: 'https://skn-valid-ship.vercel.app/',
    year: '2026',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Vercel'],
  },
];

export const getProject = (slug: string): ProjectMeta | undefined =>
  projects.find((p) => p.slug === slug);
