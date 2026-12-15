import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import ArchImage from './ArchImage';
import Icon from './icons';
import { treatments } from '../content/treatments';
import { photos } from '../content/photos';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { gsap, ScrollTrigger, useMotionScope } from '../lib/gsap';
import { useRipple } from '../lib/ripple';

// Five clickable cards; each opens its treatment page. Where the browser has View Transitions, the
// card's photograph travels into the treatment page's header photo (the same "treatment-photo" name);
// everywhere else, and under reduced motion or Pause motion, it is an ordinary link.
// Each card's film grain fades out the first time that card scrolls into view, so the skin goes from textured to smooth.
export default function TreatmentCards() {
  const navigate = useNavigate();
  const reduced = useReducedMotion();
  const gridRef = useRef(null);
  useRipple(gridRef, '.t-card');

  useMotionScope(gridRef, () => {
    gsap.set('.t-card__grain', { opacity: 0.6 });
    ScrollTrigger.batch('.t-card', {
      start: 'top 85%',
      once: true,
      onEnter: (cards) => gsap.to(cards.map((c) => c.querySelector('.t-card__grain')), { opacity: 0, duration: 1.2, ease: 'power2.out', stagger: 0.08 }),
    });
  });

  const open = (e, to) => {
    if (reduced || !document.startViewTransition || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const frame = e.currentTarget.querySelector('.arch');
    frame.style.viewTransitionName = 'treatment-photo';
    // state.shared tells Layout to swap pages at once, so the new page exists when the transition snapshots it.
    document.startViewTransition(() => flushSync(() => navigate(to, { state: { shared: true } })));
  };

  return (
    <ul className="t-grid" ref={gridRef}>
      {treatments.map((t) => {
        const to = `/treatments/${t.slug}`;
        return (
          <li key={t.slug}>
            <Link to={to} className="t-card" onClick={(e) => open(e, to)}>
              <ArchImage photo={photos[`card-${t.slug}`]} ratio="4 / 3" className="arch--card" />
              <span className="t-card__grain" aria-hidden="true" />
              <span className="t-card__label">
                <span>{t.title}</span>
                <Icon name="arrow" size={20} />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
