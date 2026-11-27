import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Button from './Button';
import Icon from './icons';

const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Treatments', '/treatments'],
  ['Wellness & Recovery', '/treatments/recovery-longevity'],
  ['Our Experts', '/experts'],
  ['Contact', '/contact'],
];

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${hidden && !open ? ' is-hidden' : ''}`}>
      <div className="site-header__bar container">
        <Link to="/" className="wordmark" aria-label="Dermalicious by Dr. Bindiya Kataria, home">
          <span className="wordmark__name">dermalicious</span>
          <span className="wordmark__by">By Dr. Bindiya Kataria</span>
        </Link>

        <nav className="site-nav" aria-label="Primary">
          {nav.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} className="site-nav__link">{label}</NavLink>
          ))}
        </nav>

        <Button to="/contact" className="site-header__cta">Book a consultation <Icon name="arrow" size={16} /></Button>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>

      <nav id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} aria-label="Mobile" aria-hidden={!open} inert={open ? undefined : ''}>
        {nav.map(([label, to]) => (
          <NavLink key={to} to={to} end={to === '/'} className="mobile-menu__link">{label}</NavLink>
        ))}
        <Button to="/contact">Book a consultation</Button>
      </nav>
    </header>
  );
}
