import { useEffect, useRef, useState } from 'react';
import { photos } from '../content/photos';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { gsap, useMotionScope } from '../lib/gsap';

const items = [
  ['Skin', 'pillar-skin'],
  ['Hair', 'pillar-hair'],
  ['Longevity', 'pillar-longevity'],
  ['Performance', 'pillar-performance'],
  ['Recovery', 'pillar-recovery'],
];

// Five photographic panels; the open one widens. They open one after another by themselves,
// paced by the progress bar's own CSS animation (so pausing the bar pauses the cycle). Cycling stops
// for good when the visitor picks a panel or presses Pause, and holds while the section is off screen.
// Reduced motion and Pause motion never cycle.
export default function Pillars() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const [hover, setHover] = useState(false); // hovering holds the current panel without ending the slideshow
  const reduced = useReducedMotion();
  const listRef = useRef(null);
  const cycling = auto && !reduced;
  const running = cycling && onScreen && !hover;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 });
    io.observe(listRef.current);
    return () => io.disconnect();
  }, []);

  // Desktop: the photographs shift a little against the scroll inside their panels. GSAP moves the
  // .panels__media wrapper, never the img, whose CSS scale and translate carry the open/closed states.
  useMotionScope(listRef, ({ desktop }) => {
    if (!desktop) return;
    gsap.fromTo('.panels__media', { yPercent: -3.5 }, { yPercent: 3.5, ease: 'none', scrollTrigger: { trigger: listRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  }, { responsive: true });

  const pick = (i) => { setAuto(false); setActive(i); };
  const next = (e) => { if (cycling && e.animationName === 'fill') setActive((a) => (a + 1) % items.length); };
  const tracks = items.map((_, i) => (i === active ? '5fr' : '1fr')).join(' ');

  return (
    <section className="pillars" aria-labelledby="pillars-h">
      <div className="container">
        <div className="pillars__head">
          <h2 id="pillars-h">Five areas, one integrated approach</h2>
          {!reduced && (
            <button type="button" className="pillars__toggle" aria-pressed={!auto} onClick={() => setAuto((a) => !a)}>
              {auto ? 'Pause slideshow' : 'Play slideshow'}
            </button>
          )}
        </div>
        <ul className="panels" ref={listRef} data-auto={cycling} data-running={running} style={{ '--tracks': tracks }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          {items.map(([name, slot], i) => (
            <li key={name} className={i === active ? 'is-on' : ''}>
              <button type="button" aria-pressed={i === active} onClick={() => pick(i)} onFocus={() => pick(i)} onAnimationEnd={next}>
                <span className="panels__media"><img src={photos[slot].src} alt="" style={{ objectPosition: photos[slot].pos }} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" /></span>
                <span className="panels__name">{name}</span>
              </button>
            </li>
          ))}
        </ul>
        <ol className="panels__progress" aria-hidden="true" data-auto={cycling} data-running={running}>
          {items.map(([name], i) => <li key={name} className={i === active ? 'is-on' : i < active ? 'is-past' : ''} />)}
        </ol>
      </div>
    </section>
  );
}
