import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site } from '../content/site';
import Icon from './icons';
import { toggleMotion } from '../hooks/useReducedMotion';

const explore = [
  ['About us', '/about'],
  ['Our experts', '/experts'],
  ['Gallery', '/gallery'],
  ['Blogs', '/blog'],
  ['Media presence', '/media'],
  ['FAQs', '/faq'],
  ['Location', '/contact'],
  ['Contact', '/contact'],
];

export default function Footer() {
  const [paused, setPaused] = useState(false);
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <img className="wordmark__logo wordmark__logo--light" src="/images/logo.png" alt="Dermalicious" width="161" height="107" />
          <p className="site-footer__by">by Dr. Bindiya Mukhi Kataria</p>
          <p className="site-footer__tag">Skin. Hair. Longevity. Performance. Recovery.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="foot-title">Explore</h2>
          <ul className="site-footer__list">
            {explore.map(([label, to]) => (
              <li key={label}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="foot-title">Visit and contact</h2>
          <address className="site-footer__address">
            {site.address.lines.map((l) => <span key={l}>{l}</span>)}
          </address>
          <ul className="site-footer__list site-footer__contact">
            <li><a href={site.phoneHref}><Icon name="phone" size={20} /> {site.phone}</a></li>
            <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={20} /> WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`}><Icon name="mail" size={20} /> {site.email}</a></li>
            <li><a href={`https://www.instagram.com/${site.instagram}/`} target="_blank" rel="noreferrer"><Icon name="instagram" size={20} /> Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className="container site-footer__legal">
        <p>© {new Date().getFullYear()} Dermalicious. All Rights Reserved.</p>
        <p>
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <button type="button" aria-pressed={paused} onClick={() => { toggleMotion(); setPaused((v) => !v); }}>
            {paused ? 'Play motion' : 'Pause motion'}
          </button>
        </p>
      </div>
    </footer>
  );
}
