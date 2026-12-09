import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../ThemeContext';

/**
 * Bascule thème sombre / clair — icône lucide animée (crossfade + rotation).
 * Couleurs via variables --control-* : héritent du contexte (navbar en haut vs scrollée).
 */
export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      aria-label={isDark ? 'Activer le thème clair' : 'Activer le thème sombre'}
      className="relative flex items-center justify-center w-9 h-9 rounded-full overflow-hidden border bg-[var(--control-bg)] border-[var(--control-border)] text-[var(--control-inactive-text)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ y: 14, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -14, rotate: 90, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute text-[var(--accent)]"
          >
            <Sun size={17} strokeWidth={1.8} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ y: 14, rotate: 90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -14, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute"
          >
            <Moon size={17} strokeWidth={1.8} />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
