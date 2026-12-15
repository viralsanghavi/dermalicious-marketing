import { useRef } from 'react';
import Button from './Button';
import ArchImage from './ArchImage';
import Icon from './icons';
import { photos } from '../content/photos';
import { site } from '../content/site';
import { gsap, EASE, useMotionScope } from '../lib/gsap';

// Our experts: a large portrait, the doctor's profile in two columns, and her contact details with their icons.
// The one staggered entrance on the page: the portrait opens like a curtain from its lower edge (kept gentle,
// this section has to read as credible), her name is uncovered, then the profile follows in reading order and
// the line under "14 years of clinical experience" draws. Behind it, a faint wordmark drifts with the scroll (desktop).
const HL = 'over 14 years of clinical experience';
const highlight = (p) => {
  const i = p.indexOf(HL);
  if (i < 0) return p;
  return <>{p.slice(0, i)}<span className="founder-block__hl">{HL}</span>{p.slice(i + HL.length)}</>;
};
export default function Founder() {
  const f = site.founder;
  const ref = useRef(null);
  const markRef = useRef(null);
  useMotionScope(ref, () => {
    gsap.timeline({ defaults: { ease: EASE }, scrollTrigger: { trigger: ref.current, start: 'top 72%', once: true } })
      .fromTo('.founder-block__photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, clearProps: 'clipPath' }, 0)
      .from('.founder-block__photo .arch__zoom', { scale: 1.05, duration: 1.8 }, 0)
      .fromTo('h2', { clipPath: 'inset(0% 0% 100% 0%)', yPercent: 24 }, { clipPath: 'inset(0% 0% -20% 0%)', yPercent: 0, duration: 1.2, clearProps: 'clipPath' }, 0.3)
      .from(['.founder-block__tag', '.founder-block__quals', '.founder-block__role', '.founder-block__sub', '.founder-block__text p', '.founder-block__contact li', '.founder-block__cta'], { opacity: 0, y: 12, duration: 1, stagger: 0.07 }, 0.45)
      .fromTo('.founder-block__hl', { '--hl': 0 }, { '--hl': 1, duration: 1, ease: 'power2.inOut' }, 1.2);
  });
  useMotionScope(markRef, ({ desktop }) => {
    if (!desktop) return;
    gsap.fromTo(markRef.current, { xPercent: 3 }, { xPercent: -3, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
  }, { responsive: true });

  return (
    <section className="section founder-block" aria-labelledby="founder-h" ref={ref}>
      <span className="founder-block__mark" aria-hidden="true" ref={markRef}>dermalicious</span>
      <div className="container founder-block__grid">
        <ArchImage photo={photos.founder} ratio="4 / 5" className="founder-block__photo" />
        <div>
          <p className="founder-block__tag">Meet the founder</p>
          <h2 id="founder-h">{site.doctor}</h2>
          <p className="founder-block__quals">{site.qualifications}</p>
          <p className="founder-block__role">{site.role}</p>
          <p className="founder-block__sub">{f.subheadline}</p>
          <div className="founder-block__text">
            {f.paragraphs.slice(0, 3).map((p) => <p key={p}>{highlight(p)}</p>)}
          </div>
          <ul className="founder-block__contact" aria-label="Contact details">
            <li><a href={site.phoneHref}><Icon name="phone" size={20} /> Call</a></li>
            <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} /> WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`}><Icon name="mail" size={20} /> Email</a></li>
            <li><a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer"><Icon name="instagram" size={20} /> Instagram</a></li>
          </ul>
          <Button to="/experts" variant="ghost" className="founder-block__cta">Read her story</Button>
        </div>
      </div>
    </section>
  );
}
