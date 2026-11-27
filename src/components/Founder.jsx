import Button from './Button';
import ArchImage from './ArchImage';
import Icon from './icons';
import { photos } from '../content/photos';
import { site } from '../content/site';

// Our experts: a large portrait, the doctor's profile in two columns, and her contact details with their icons.
export default function Founder() {
  const f = site.founder;
  return (
    <section className="section founder-block" aria-labelledby="founder-h">
      <div className="container founder-block__grid">
        <ArchImage photo={photos.founder} ratio="4 / 5" className="founder-block__photo" />
        <div>
          <p className="founder-block__tag">Meet the founder</p>
          <h2 id="founder-h">{site.doctor}</h2>
          <p className="founder-block__quals">{site.qualifications}</p>
          <p className="founder-block__role">{site.role}</p>
          <p className="founder-block__sub">{f.subheadline}</p>
          <div className="founder-block__text">
            {f.paragraphs.slice(0, 3).map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="founder-block__contact" aria-label="Contact details">
            <li><a href={site.phoneHref}><Icon name="phone" size={20} /> Call</a></li>
            <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} /> WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`}><Icon name="mail" size={20} /> Email</a></li>
            <li><a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer"><Icon name="instagram" size={20} /> Instagram</a></li>
          </ul>
          <Button to="/experts" variant="ghost">Read her story</Button>
        </div>
      </div>
    </section>
  );
}
