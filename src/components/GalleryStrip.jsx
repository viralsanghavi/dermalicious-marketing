import { useRef } from 'react';
import { Link } from 'react-router-dom';
import ArchImage from './ArchImage';
import Icon from './icons';
import { photos } from '../content/photos';
import { useAlternatingParallax } from '../lib/parallax';
import { useRipple } from '../lib/ripple';

// A short look at the therapies, the doctor and the clinic; the full set lives on the gallery page.
const slots = ['gallery-1', 'gallery-8', 'gallery-10', 'gallery-2', 'gallery-9'];

export default function GalleryStrip() {
  const ref = useRef(null);
  useAlternatingParallax(ref);
  useRipple(ref, '.arch');
  return (
    <section className="section gallery-strip" aria-labelledby="gallery-h">
      <div className="container">
        <div className="gallery-strip__head">
          <h2 id="gallery-h">Gallery</h2>
          <Link className="text-link" to="/gallery">View the gallery <Icon name="arrow" size={20} /></Link>
        </div>
        <ul className="gallery-strip__grid" ref={ref}>
          {slots.map((s, i) => (
            <li key={s} className={`gallery-strip__${i}`}>
              <ArchImage photo={photos[s]} ratio="4 / 5" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
