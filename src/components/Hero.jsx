import { Fragment, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Button from './Button';
import Icon from './icons';
import { photos } from '../content/photos';
import { site } from '../content/site';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { dur, ease } from '../lib/motion';

// A full-width photograph under a soft ivory wash. The headline rises word by word on load; the last phrase is set in italic as in the reference.
const word = { hidden: { y: '105%' }, show: (i) => ({ y: 0, transition: { duration: 0.8, ease, delay: 0.1 + i * 0.07 } }) };
const rest = { hidden: { opacity: 0, y: 12 }, show: (i) => ({ opacity: 1, y: 0, transition: { duration: dur.reveal, ease, delay: 0.7 + i * 0.1 } }) };
const icons = { Skin: 'skin', Hair: 'hair', Longevity: 'longevity', Performance: 'performance', Recovery: 'recovery' };

export default function Hero() {
  const reduced = useReducedMotion();
  const init = reduced ? false : 'hidden';
  // The intro loader in index.html covers the page on a first visit; start the entrance as it lifts.
  const [ready, setReady] = useState(() => !window.__introOpen);
  useEffect(() => {
    if (ready) return;
    const go = () => setReady(true);
    addEventListener('introdone', go, { once: true });
    if (!window.__introOpen) go(); // lifted between first render and this effect
    return () => removeEventListener('introdone', go);
  }, [ready]);
  const show = ready || reduced ? 'show' : 'hidden';
  const words = site.hero.headline.split(' ');
  const italicFrom = words.length - 3; // "Wellness & Recovery"
  const photo = photos.hero;
  return (
    <>
      <section className="hero" aria-labelledby="hero-h">
        <div className="hero__bg" aria-hidden="true">
          <img src={photo.src} alt="" style={{ objectPosition: photo.pos }} loading="eager" decoding="async" fetchpriority="high" />
        </div>
        <div className="container hero__content">
          <h1 id="hero-h" aria-label={site.hero.headline}>
            {words.map((w, i) => (
              <Fragment key={`${w}-${i}`}>
                <span className={`hero__word${i >= italicFrom ? ' hero__word--em' : ''}`} aria-hidden="true">
                  <motion.span variants={word} custom={i} initial={init} animate={show}>{w}</motion.span>
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <motion.ul className="hero__pillars" variants={rest} custom={0} initial={init} animate={show} aria-label="The five pillars of Dermalicious">
            {site.hero.pillars.map((p) => <li key={p}>{p}</li>)}
          </motion.ul>
          <motion.div className="hero__actions" variants={rest} custom={1} initial={init} animate={show}>
            <Button to="/contact">Book a consultation <Icon name="arrow" size={18} /></Button>
            <Button to="/treatments" variant="ghost">Explore treatments</Button>
          </motion.div>
        </div>
        <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 C 320 110, 720 0, 1080 40 S 1360 70, 1440 30 L1440 90 L0 90 Z" /></svg>
      </section>
      <ul className="container pillar-row" aria-label="Five areas of focus">
        {site.hero.pillars.map((p) => (
          <li key={p}><Icon name={icons[p]} size={32} /><span>{p}</span></li>
        ))}
      </ul>
    </>
  );
}
