import { Fragment, useRef } from 'react';
import Button from './Button';
import Icon from './icons';
import Wave from './Wave';
import { photos } from '../content/photos';
import { site } from '../content/site';
import { gsap, EASE, afterIntro, useMotionScope } from '../lib/gsap';

// A full-width photograph under a soft ivory wash. On load the photograph settles back from a slight
// zoom while the headline rises word by word out of its own line masks (.hero__word clips), then the
// pillar line and buttons arrive, and one soft light sweep crosses the photograph (then fainter
// ones, rarely). On a first visit it all waits for the intro loader to lift.
// The buttons are never hidden for long: they are fully visible by about 1.05s into the sequence.
const icons = { Skin: 'skin', Hair: 'hair', Longevity: 'longevity', Performance: 'performance', Recovery: 'recovery' };

export default function Hero() {
  const heroRef = useRef(null);
  const rowRef = useRef(null);
  const words = site.hero.headline.split(' ');
  const italicFrom = words.length - 3; // "Wellness & Recovery"
  const photo = photos.hero;

  useMotionScope(heroRef, () => {
    // Entrance settles by ~1.4s and the sheen's first pass ends at ~3.5s;
    // nothing is click-blocked while it runs.
    const tl = gsap.timeline({ paused: true, defaults: { ease: EASE } })
      .from('.hero__bg', { scale: 1.06, duration: 1.5, ease: 'power2.out' }, 0)
      .from('.hero__word:not(.hero__word--em) > span', { yPercent: 108, duration: 0.9, stagger: 0.05 }, 0.05)
      .from('.hero__word--em > span', { yPercent: 108, duration: 0.9, stagger: 0.05 }, 0.38) // "Wellness & Recovery" lands a beat later
      .from('.hero__actions', { opacity: 0, y: 12, duration: 0.6 }, 0.45)
      .from('.hero__pillars li', { opacity: 0, duration: 0.6, stagger: 0.04 }, 0.5)
      .fromTo('.hero__pillars', { '--sep': 0 }, { '--sep': 1, duration: 0.7, ease: 'power2.inOut' }, 0.55)
      // Light sweep (x-shift + opacity only): one full pass, then faint repeats from a separate looping timeline.
      // The skew gives the diagonal; a slanted gradient on a narrow box shows a hard edge on phones.
      .fromTo('.hero__sheen', { xPercent: -100, skewX: -14 }, { xPercent: 260, skewX: -14, duration: 2.4, ease: 'sine.inOut' }, 1.1)
      .fromTo('.hero__sheen', { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'sine.out' }, 1.1)
      .to('.hero__sheen', { opacity: 0, duration: 1.2, ease: 'sine.in' }, 2.3);
    // Kept out of `tl` so the hero timeline still ends; useMotionScope reverts both.
    const loop = gsap.timeline({ paused: true, delay: 9.6, repeat: -1, repeatDelay: 9.6 })
      .fromTo('.hero__sheen', { xPercent: -100, skewX: -14 }, { xPercent: 260, skewX: -14, duration: 2.4, ease: 'sine.inOut' }, 0)
      .fromTo('.hero__sheen', { opacity: 0 }, { opacity: 0.6, duration: 1.2, ease: 'sine.out' }, 0)
      .to('.hero__sheen', { opacity: 0, duration: 1.2, ease: 'sine.in' }, 1.2);
    tl.call(() => loop.play(), null, 1.1 + 2.4); // as the first pass ends
    return afterIntro(() => tl.play());
  });

  // The five pillar icons draw their own line, one after another, as the row comes into view.
  useMotionScope(rowRef, () => {
    const paths = gsap.utils.toArray('path');
    paths.forEach((p) => { const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len }); });
    const draw = gsap.to(paths, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.14, paused: true });
    let stop = () => {};
    gsap.timeline({ scrollTrigger: { trigger: rowRef.current, start: 'top 92%', once: true, onEnter: () => { stop = afterIntro(() => draw.play()); } } });
    return () => stop();
  });

  return (
    <>
      <section className="hero" aria-labelledby="hero-h" ref={heroRef}>
        <div className="hero__bg" aria-hidden="true">
          <img src={photo.src} alt="" style={{ objectPosition: photo.pos }} loading="eager" decoding="async" fetchpriority="high" />
          <span className="hero__sheen" />
        </div>
        <div className="container hero__content">
          <h1 id="hero-h" aria-label={site.hero.headline}>
            {words.map((w, i) => (
              <Fragment key={`${w}-${i}`}>
                <span className={`hero__word${i >= italicFrom ? ' hero__word--em' : ''}`} aria-hidden="true"><span>{w}</span></span>{' '}
              </Fragment>
            ))}
          </h1>
          <ul className="hero__pillars" aria-label="The five pillars of Dermalicious">
            {site.hero.pillars.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="hero__actions">
            <Button to="/contact">Book a consultation <Icon name="arrow" size={18} /></Button>
            <Button to="/treatments" variant="ghost">Explore treatments</Button>
          </div>
        </div>
        <Wave />
      </section>
      <ul className="container pillar-row" aria-label="Five areas of focus" ref={rowRef}>
        {site.hero.pillars.map((p) => (
          <li key={p}><Icon name={icons[p]} size={32} /><span>{p}</span></li>
        ))}
      </ul>
    </>
  );
}
