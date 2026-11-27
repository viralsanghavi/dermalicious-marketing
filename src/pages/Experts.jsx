import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import Icon from '../components/icons';
import { photos } from '../content/photos';
import { site } from '../content/site';

// Our experts, in the brief's order: small heading, name and qualifications, sub headline, profile in two columns, a large portrait.
export default function Experts() {
  const f = site.founder;
  return (
    <>
      <PageHeader eyebrow="Meet the founder" title={site.doctor} photo={photos.founder}>
        <p className="founder-page__quals">{site.qualifications}</p>
        <p className="founder-page__role">{site.role}</p>
        <p className="founder-page__sub">{f.subheadline}</p>
        <ul className="founder-page__contact" aria-label="Contact details">
          <li><a href={site.phoneHref}><Icon name="phone" size={20} /> Call</a></li>
          <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} /> WhatsApp</a></li>
          <li><a href={`mailto:${site.email}`}><Icon name="mail" size={20} /> Email</a></li>
          <li><a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer"><Icon name="instagram" size={20} /> Instagram</a></li>
        </ul>
      </PageHeader>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="two-col">
            {f.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>
      <CtaBand title="Begin with a conversation" text="Your first visit is a consultation: a chance to share your concerns and understand your options." />
    </>
  );
}
