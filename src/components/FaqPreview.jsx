import { Link } from 'react-router-dom';
import FaqList from './FaqList';
import Icon from './icons';
import { faq } from '../content/faq';

export default function FaqPreview() {
  return (
    <section className="section faq-preview" aria-labelledby="faq-h">
      <div className="container faq-preview__grid">
        <div>
          <h2 id="faq-h">Questions, answered</h2>
          <Link className="text-link" to="/faq">All FAQs <Icon name="arrow" size={20} /></Link>
        </div>
        <FaqList items={faq.slice(0, 5)} />
      </div>
    </section>
  );
}
