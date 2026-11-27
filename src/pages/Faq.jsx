import PageHeader from '../components/PageHeader';
import FaqList from '../components/FaqList';
import CtaBand from '../components/CtaBand';
import { faq } from '../content/faq';

export default function Faq() {
  return (
    <>
      <PageHeader eyebrow="FAQs" title="Frequently asked questions" intro="Answers about consultations, treatments, and the wellness and recovery facilities." />
      <section className="section container container--narrow" style={{ paddingTop: 0 }}>
        <FaqList items={faq} />
      </section>
      <CtaBand title="Have a question that is not here?" text="Contact the clinic and the team will reply with the information you need." />
    </>
  );
}
