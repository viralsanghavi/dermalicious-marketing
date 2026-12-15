import Button from '../components/Button';
import Icon from '../components/icons';
import PageHeader from '../components/PageHeader';
import FaqList from '../components/FaqList';
import CtaBand from '../components/CtaBand';
import NotFound from './NotFound';
import { findTreatment } from '../content/treatments';
import { faq } from '../content/faq';
import { photos } from '../content/photos';

export default function TreatmentDetail({ slug }) {
  const t = findTreatment(slug);
  if (!t) return <NotFound />;
  const questions = faq.filter((f) => t.faqIds.includes(f.id));
  return (
    <>
      <PageHeader crumb={['Treatments', '/treatments']} title={t.title} intro={t.intro} photo={photos[`card-${t.slug}`]} photoName="treatment-photo">
        <Button to="/contact">Book a consultation <Icon name="arrow" size={18} /></Button>
      </PageHeader>

      <section className="section section--tint" aria-labelledby="services-h">
        <div className="container">
          <h2 id="services-h">Services in this area</h2>
          <ul className="service-list">
            {t.modalities.map((m) => (
              <li key={m.name}>
                  <h3>{m.name}</h3>
                  {m.text && <p>{m.text}</p>}
              </li>
            ))}
          </ul>
          <p className="service-note">Availability and suitability are confirmed at your consultation. Outcomes vary between individuals.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="container container--narrow">
          <h2 id="faq-h">Questions about this treatment</h2>
          <FaqList items={questions} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
