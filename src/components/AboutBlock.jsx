import { useRef } from 'react';
import { Link } from 'react-router-dom';
import ArchImage from './ArchImage';
import Icon from './icons';
import { photos } from '../content/photos';
import { site } from '../content/site';
import { gsap, EASE, SplitText, useMotionScope } from '../lib/gsap';

// About Dermalicious: the words beside one large photograph of the clinic in a soft rounded frame.
// On first view the label's rule draws, the heading rises line by line from its own masks, the text
// follows as one block, and the photograph opens upward inside its arched frame.
export default function AboutBlock() {
  const { heading, paragraphs } = site.intro;
  const ref = useRef(null);
  useMotionScope(ref, () => {
    const split = SplitText.create('h2', { type: 'lines', mask: 'lines' });
    gsap.timeline({ defaults: { ease: EASE }, scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true }, onComplete: () => split.revert() })
      .fromTo('.eyebrow', { '--rule': 0 }, { '--rule': 1, duration: 0.9, ease: 'power2.inOut' }, 0)
      .from(split.lines, { yPercent: 105, duration: 1.1, stagger: 0.09 }, 0.1)
      .from('.about-block__body', { opacity: 0, y: 12, duration: 1 }, 0.45);
  });
  return (
    <section className="section about-block" aria-labelledby="about-h" ref={ref}>
      <div className="container about-block__grid">
        <div>
          <p className="eyebrow eyebrow--rule">About Dermalicious</p>
          <h2 id="about-h">{heading}</h2>
          <div className="about-block__body">
            {paragraphs.map((p) => <p key={p} className="lead-sm">{p}</p>)}
            <Link className="text-link" to="/about">Discover more <Icon name="arrow" size={18} /></Link>
          </div>
        </div>
        <ArchImage photo={photos.contact} ratio="4 / 5" className="about-block__photo" reveal parallax />
      </div>
    </section>
  );
}
