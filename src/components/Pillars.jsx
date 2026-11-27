import { useEffect, useState } from 'react';
import { photos } from '../content/photos';
import { useReducedMotion } from '../hooks/useReducedMotion';

const items = [
  ['Skin', 'pillar-skin'],
  ['Hair', 'pillar-hair'],
  ['Longevity', 'pillar-longevity'],
  ['Performance', 'pillar-performance'],
  ['Recovery', 'pillar-recovery'],
];

// Five photographic panels; the open one widens. They open one after another by themselves
// until the visitor hovers or picks one, then it stays where they put it. Reduced motion never cycles.
export default function Pillars() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!auto || reduced) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 2800);
    return () => clearInterval(id);
  }, [auto, reduced]);

  const pick = (i) => { setAuto(false); setActive(i); };
  const tracks = items.map((_, i) => (i === active ? '5fr' : '1fr')).join(' ');

  return (
    <section className="pillars" aria-labelledby="pillars-h">
      <div className="container">
        <h2 id="pillars-h">Five areas, one integrated approach</h2>
        <ul className="panels" data-auto={auto} style={{ '--tracks': tracks }} onMouseEnter={() => setAuto(false)}>
          {items.map(([name, slot], i) => (
            <li key={name} className={i === active ? 'is-on' : ''}>
              <button type="button" aria-pressed={i === active} onClick={() => pick(i)} onFocus={() => pick(i)}>
                <img src={photos[slot].src} alt="" style={{ objectPosition: photos[slot].pos }} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                <span className="panels__name">{name}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
