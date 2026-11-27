import { useState } from 'react';
import Icon from './icons';

// One question open at a time. Closed panels are not focusable (visibility: hidden).
export default function FaqList({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <ul className="faq">
      {items.map((f) => {
        const isOpen = open === f.id;
        return (
          <li key={f.id} className={`faq__item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${f.id}`} id={`faq-q-${f.id}`} onClick={() => setOpen(isOpen ? null : f.id)}>
                <span>{f.q}</span>
                <Icon name="plus" size={22} />
              </button>
            </h3>
            <div className="faq__panel" id={`faq-${f.id}`} role="region" aria-labelledby={`faq-q-${f.id}`}>
              <div><p>{f.a}</p></div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
