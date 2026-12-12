import ikoueLogo from '../assets/client-ikoue.png';
import sknLogo from '../assets/client-skn.png';
import eliaaraLogo from '../assets/client-eliaara.png';

/**
 * Bandeau défilant : logo + nom de chaque client (preuve sociale sous le hero).
 * Les logos sont présentés en petites cartes blanches, lisibles dans les deux thèmes.
 */
const clients = [
  { name: 'IKOUE', logo: ikoueLogo },
  { name: 'SKN Valid&Ship', logo: sknLogo },
  { name: 'ELIAARA', logo: eliaaraLogo },
];

export default function Marquee() {
  const base = Array.from({ length: 5 }).flatMap(() => clients);
  const loop = [...base, ...base];

  return (
    <div className="w-full overflow-hidden py-4 border-y border-od-line bg-[rgba(216,27,96,0.04)]">
      <div className="animate-marquee">
        {loop.map((c, i) => (
          <span key={i} className="mx-5 inline-flex items-center gap-2.5 align-middle">
            <span className="inline-flex items-center h-10 px-3.5 rounded-xl bg-white border border-cardline">
              <img src={c.logo} alt={c.name} className="h-5 w-auto object-contain" draggable={false} />
            </span>
            <span className="font-display text-[16px] font-medium whitespace-nowrap text-od-heading">{c.name}</span>
            <span className="ml-5 inline-block w-1.5 h-1.5 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
