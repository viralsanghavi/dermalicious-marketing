import PageHeader from '../components/PageHeader';
import TreatmentCards from '../components/TreatmentCards';
import CtaBand from '../components/CtaBand';

export default function Treatments() {
  return (
    <>
      <PageHeader eyebrow="Explore our treatments" title="A range of aesthetics and wellness treatments" intro="Each area has its own page. Every treatment begins with a consultation and a clinical assessment." />
      <section className="section container" style={{ paddingTop: 0 }}>
        <TreatmentCards />
      </section>
      <CtaBand />
    </>
  );
}
