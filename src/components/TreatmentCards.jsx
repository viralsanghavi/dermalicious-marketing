import { Link } from 'react-router-dom';
import ArchImage from './ArchImage';
import Icon from './icons';
import { treatments } from '../content/treatments';
import { photos } from '../content/photos';

// Five clickable cards; each opens its treatment page.
export default function TreatmentCards() {
  return (
    <ul className="t-grid">
      {treatments.map((t) => (
        <li key={t.slug}>
          <Link to={`/treatments/${t.slug}`} className="t-card">
            <ArchImage photo={photos[`card-${t.slug}`]} ratio="4 / 3" className="arch--card" />
            <span className="t-card__label">
              <span>{t.title}</span>
              <Icon name="arrow" size={20} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
