import Button from './Button';
import Icon from './icons';

// The page-end call to action: one olive card inside the container.
export default function CtaBand({ title = 'Every treatment begins with a consultation', text = 'The doctor reviews your concerns, medical history and suitability before any plan is made.' }) {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-band__card">
          <h2>{title}</h2>
          <p>{text}</p>
          <Button to="/contact">Book a consultation <Icon name="arrow" size={18} /></Button>
        </div>
      </div>
    </section>
  );
}
