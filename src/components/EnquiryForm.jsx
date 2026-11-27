import { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../lib/whatsapp';

const messages = {
  name: 'Please enter your name.',
  message: 'Please tell us what you would like to discuss.',
  consent: 'Please confirm you agree to be contacted about this enquiry.',
};

// No server: a valid form opens WhatsApp with the message ready to send. Nothing is stored on the site.
export default function EnquiryForm() {
  const [values, setValues] = useState({ name: '', message: '', consent: false });
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false);

  const change = (key) => (e) => {
    setReady(false);
    setValues((v) => ({ ...v, [key]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = messages.name;
    if (!values.message.trim()) next.message = messages.message;
    if (!values.consent) next.consent = messages.consent;
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`enq-${first}`)?.focus();
      return;
    }
    window.open(buildWhatsAppUrl(values), '_blank', 'noopener');
    setReady(true);
  };

  const field = (key) => ({
    id: `enq-${key}`,
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `enq-${key}-err` : undefined,
  });

  return (
    <form className="enquiry" onSubmit={submit} noValidate id="enquiry">
      <h3>Request a consultation</h3>
      <p className="enquiry__note">This opens WhatsApp with your message ready to send. Nothing is stored on this site.</p>

      <div className="field">
        <label htmlFor="enq-name">Your name</label>
        <input type="text" autoComplete="name" value={values.name} onChange={change('name')} {...field('name')} />
        {errors.name && <p className="field__err" id="enq-name-err">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="enq-message">What would you like to discuss?</label>
        <textarea rows={4} value={values.message} onChange={change('message')} {...field('message')} />
        {errors.message && <p className="field__err" id="enq-message-err">{errors.message}</p>}
      </div>

      <div className="field field--check">
        <input type="checkbox" checked={values.consent} onChange={change('consent')} {...field('consent')} />
        <label htmlFor="enq-consent">
          I agree to be contacted about this enquiry. See the <Link to="/privacy">Privacy Policy</Link>.
        </label>
        {errors.consent && <p className="field__err" id="enq-consent-err">{errors.consent}</p>}
      </div>

      <button className="btn btn-primary" type="submit">Send on WhatsApp</button>
      <p className="enquiry__status" role="status">
        {ready ? 'Your message is ready in WhatsApp. Send it there and the clinic will confirm your appointment.' : ''}
      </p>
    </form>
  );
}
