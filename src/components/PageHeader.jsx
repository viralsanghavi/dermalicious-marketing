import { Link } from 'react-router-dom';
import ArchImage from './ArchImage';

// The inner-page version of the home hero: ivory band, a small label (or a link back when crumb is set),
// the serif title, an optional photograph in the same rounded frame, and the curved lower edge.
export default function PageHeader({ title, intro, photo, crumb, eyebrow, children }) {
  return (
    <header className={`page-header${photo ? ' page-header--photo' : ''}`}>
      <div className={`container ${photo ? 'page-header__grid' : ''}`}>
        <div>
          {crumb
            ? <Link className="eyebrow eyebrow--rule page-header__crumb" to={crumb[1]}>{crumb[0]}</Link>
            : eyebrow && <p className="eyebrow eyebrow--rule">{eyebrow}</p>}
          <h1>{title}</h1>
          {intro && <p className="lead">{intro}</p>}
          {children}
        </div>
        {photo && <ArchImage photo={photo} ratio="4 / 5" className="page-header__photo" priority />}
      </div>
      <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50 C 320 110, 720 0, 1080 40 S 1360 70, 1440 30 L1440 90 L0 90 Z" /></svg>
    </header>
  );
}
