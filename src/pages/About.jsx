import PageHeader from '../components/PageHeader';
import CtaBand from '../components/CtaBand';
import { photos } from '../content/photos';
import { site } from '../content/site';

export default function About() {
  const a = site.about;
  return (
    <>
      <PageHeader eyebrow="About us" title={a.heading} photo={photos['gallery-8']} />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container container--narrow">
          {a.paragraphs.map((p) => <p key={p} className="lead-sm">{p}</p>)}
          <p className="about-closing">{a.closing}</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
