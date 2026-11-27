import { useState } from 'react';
import Icon from './icons';

// Shown once real, permitted reviews are added to src/content/reviews.js ({ name, date, text }).
// An outlined line of text drifts across above; the cards move with the previous and next buttons only.
export default function Reviews({ items }) {
  const [start, setStart] = useState(0);
  if (!items.length) return null;
  const n = items.length;
  const shown = [0, 1, 2].slice(0, Math.min(3, n)).map((k) => items[(start + k) % n]);
  const line = 'Hear from our happy clients';
  return (
    <section className="section reviews-block" aria-labelledby="reviews-h">
      <h2 id="reviews-h" className="sr-only">{line}</h2>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">{Array.from({ length: 6 }, (_, i) => <span key={i}>{line}</span>)}</div>
      </div>
      <div className="container reviews-block__row">
        <button type="button" className="reviews-block__nav" aria-label="Previous reviews" onClick={() => setStart((s) => (s - 1 + n) % n)}><Icon name="arrow" size={20} style={{ rotate: '180deg' }} /></button>
        <ul className="reviews" aria-live="polite">
          {shown.map((r, k) => (
            <li key={`${r.name}-${r.date}`} className={k === 1 ? 'is-mid' : ''}>
              <figure className="review">
                <figcaption>{r.name}<span>{r.date}</span></figcaption>
                <blockquote>{r.text}</blockquote>
              </figure>
            </li>
          ))}
        </ul>
        <button type="button" className="reviews-block__nav" aria-label="Next reviews" onClick={() => setStart((s) => (s + 1) % n)}><Icon name="arrow" size={20} /></button>
      </div>
    </section>
  );
}
