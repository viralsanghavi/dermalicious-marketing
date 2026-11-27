import Button from './Button';
import Icon from './icons';
import EnquiryForm from './EnquiryForm';
import { site } from '../content/site';

export default function ContactBlock({ heading = 'Visit or write to us' }) {
  return (
    <section className="section contact-block" aria-labelledby="contact-h">
      <div className="container split">
        <div>
          <h2 id="contact-h">{heading}</h2>
          <div>
            <address className="contact-block__address">
              <Icon name="pin" />
              <span>{site.address.lines.map((l) => <span key={l}>{l}</span>)}</span>
            </address>
            <ul className="contact-block__list">
              <li><a href={site.phoneHref}><Icon name="phone" /> {site.phone}</a></li>
              <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" /> WhatsApp</a></li>
              <li><a href={`mailto:${site.email}`}><Icon name="mail" /> {site.email}</a></li>
              <li><a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer"><Icon name="instagram" /> @{site.instagram}</a></li>
            </ul>
            <Button href={site.mapsUrl} variant="ghost" target="_blank" rel="noreferrer">Get directions</Button>
          </div>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
