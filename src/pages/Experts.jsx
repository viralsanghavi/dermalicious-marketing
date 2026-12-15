import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import Icon from '../components/icons';
import { photos } from '../content/photos';
import { site } from '../content/site';

// Wraps the first occurrence of `phrase` in <mark>; returns the text unchanged if the phrase is missing.
const highlight = (text, phrase) => {
  const at = phrase ? text.indexOf(phrase) : -1;
  if (at < 0) return text;
  return <>{text.slice(0, at)}<mark>{phrase}</mark>{text.slice(at + phrase.length)}</>;
};

// Our experts: name and qualifications beside a portrait, then the bio summary-first (facts, one quote, three chapters) with the full story on request.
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
      <section className="section bio" style={{ paddingTop: 0 }} aria-label={`About ${site.doctor}`}>
        <div className="container">
          <ul className="bio__facts">
            {f.facts.map((x) => (
              <li key={x.value}><strong>{x.value}</strong><span>{x.label}</span></li>
            ))}
          </ul>

          <blockquote className="bio__quote"><p>{f.quote}</p></blockquote>

          <ol className="bio__chapters">
            {f.chapters.map((c, i) => (
              <li key={c.title}>
                <span className="bio__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h2>{c.title}</h2>
                <p>{highlight(f.paragraphs[c.paragraph], c.highlight)}</p>
              </li>
            ))}
          </ol>

          <details className="bio__more">
            <summary>Read her full story <Icon name="arrow" size={18} /></summary>
            <div className="two-col">
              {f.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          </details>
        </div>
      </section>
      <CtaBand title="Begin with a conversation" text="Your first visit is a consultation: a chance to share your concerns and understand your options." />
    </>
  );
}
