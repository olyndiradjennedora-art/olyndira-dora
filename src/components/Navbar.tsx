import { useState, useEffect } from 'react';
import type { CSSProperties } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import LangSwitch from './LangSwitch';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { key: 'home', to: '/#home' },
  { key: 'about', to: '/#about' },
  { key: 'parcours', to: '/#parcours' },
  { key: 'services', to: '/#services' },
  { key: 'projects', to: '/#projects' },
  { key: 'skills', to: '/#skills' },
  { key: 'process', to: '/#process' },
] as const;

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const barStyle: CSSProperties = scrolled
    ? { background: 'var(--navbar-scrolled-bg)', borderColor: 'var(--navbar-border)' }
    : { background: 'transparent', borderColor: 'transparent' };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 inset-x-0 z-50 px-4 pt-3 md:pt-4"
    >
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-5 md:px-7 rounded-2xl border transition-all duration-300 ${
          scrolled ? 'py-2.5 backdrop-blur-xl shadow-lg shadow-black/5' : 'py-3'
        }`}
        style={barStyle}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" aria-label="Olyndira Djenne DORA">
          <span className="transition-transform duration-300 group-hover:scale-[1.04]">
            <Logo variant="horizontal" size={38} nameColor="var(--text-heading)" />
          </span>
        </Link>

        {/* Liens desktop — police serif Fraunces */}
        <div className="hidden lg:flex items-center gap-5">
          <ul className="flex items-center gap-5">
            {navLinks.map(({ key, to }) => (
              <li key={key}>
                <Link
                  to={to}
                  className="font-display relative text-[15px] font-medium capitalize text-nav transition-colors group hover:text-accent"
                >
                  {t(`nav.${key}`)}
                  <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/#contact"
            className="whitespace-nowrap px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.08em] uppercase text-[#2a0e18] bg-gradient-to-br from-gold-1 to-gold-2 transition-transform hover:scale-[1.04]"
          >
            {t('nav.contact')}
          </Link>

          <div className="flex items-center gap-2.5">
            <LangSwitch idSuffix="desktop" />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 cursor-pointer text-[var(--hamburger-color)]"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden max-w-7xl mx-auto mt-2 rounded-2xl overflow-hidden border backdrop-blur-xl bg-[var(--mobile-menu-bg)] border-[var(--mobile-menu-border)]"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map(({ key, to }) => (
                <Link
                  key={key}
                  to={to}
                  className="font-display text-[18px] capitalize py-2 text-[var(--mobile-link-text)]"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(`nav.${key}`)}
                </Link>
              ))}
              <Link
                to="/#contact"
                className="mt-3 text-center px-5 py-3 rounded-full text-[13px] font-semibold tracking-[0.08em] uppercase text-[#2a0e18] bg-gradient-to-br from-gold-1 to-gold-2"
                onClick={() => setMenuOpen(false)}
              >
                {t('nav.contact')}
              </Link>
              <div className="pt-3">
                <LangSwitch idSuffix="mobile" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
