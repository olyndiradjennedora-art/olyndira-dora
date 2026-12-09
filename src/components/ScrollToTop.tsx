import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Au changement de route :
 *  - s'il y a un hash (#services), scroll vers l'ancre correspondante ;
 *  - sinon, remonte en haut de page.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // laisse le temps au DOM de monter la section cible
      const id = hash.replace('#', '');
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        window.scrollTo({ top: 0 });
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);

  return null;
}
