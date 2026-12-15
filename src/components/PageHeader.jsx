import { Link } from 'react-router-dom';
import ArchImage from './ArchImage';
import Wave from './Wave';

// The inner-page version of the home hero: ivory band, a small label (or a link back when crumb is set),
// the serif title, an optional photograph in the same rounded frame, and the curved lower edge.
export default function PageHeader({ title, intro, photo, photoName, crumb, eyebrow, children }) {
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
        {photo && <ArchImage photo={photo} ratio="4 / 5" className="page-header__photo" priority vtName={photoName} />}
      </div>
      <Wave />
    </header>
  );
}
