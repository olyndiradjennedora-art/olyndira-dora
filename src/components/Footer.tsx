import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/olyndiradjennedora-art' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/olyndira-djenne-dora-b38254413' },
  { icon: Phone, label: 'Phone', href: 'tel:+23672166776' },
  { icon: Mail, label: 'Email', href: 'mailto:olyndiradjennedora@gmail.com' },
];

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="pt-16 pb-8 bg-footer">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 pb-12">
          {/* Marque */}
          <div>
            <Logo variant="horizontal" size={44} nameColor="var(--od-heading)" />
            <p className="mt-5 max-w-xs leading-relaxed text-[14px] text-od-muted">{t('footer.tagline')}</p>
            <div className="flex items-start gap-2 mt-5">
              <MapPin size={16} className="shrink-0 mt-0.5 text-accent" />
              <span className="text-[13px] text-od-body">{t('footer.location')}</span>
            </div>
          </div>

          {/* Contact */}
          <div className="md:text-right">
            <h4 className="eyebrow text-[11px] mb-5 text-gold">{t('footer.reach')}</h4>
            <div className="flex items-center gap-4 md:justify-end">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-od-line text-od-body transition-all hover:scale-110 hover:text-accent"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <p className="mt-5 text-[13px] text-od-muted">olyndiradjennedora@gmail.com</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-od-line">
          <p className="text-[13px] text-od-muted">© {year} — {t('footer.copyright', { name: 'Olyndira DORA' })}</p>
          <div className="flex items-center gap-5">
            <Link to="/mentions-legales" className="text-[13px] text-od-muted transition-colors hover:text-accent">{t('footer.legal')}</Link>
            <p className="eyebrow text-[10px] text-od-muted opacity-70">{t('footer.rights')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
