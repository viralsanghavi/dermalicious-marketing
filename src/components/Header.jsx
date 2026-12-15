import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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

  // One underline slides between links: it rests under the current page, follows the pointer or
  // keyboard focus across the nav, and returns when they leave. Plain CSS transition, no layout work.
  const navRef = useRef(null);
  useLayoutEffect(() => {
    const nav = navRef.current;
    const bar = nav?.querySelector('.site-nav__bar');
    if (!bar) return undefined;
    const place = (link) => {
      bar.style.opacity = link ? '1' : '0';
      if (link) bar.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
    };
    const home = () => place(nav.querySelector('.site-nav__link.active'));
    const to = (e) => { const l = e.target.closest?.('.site-nav__link'); if (l) place(l); };
    home();
    const ready = requestAnimationFrame(() => nav.setAttribute('data-ready', '')); // no slide in from 0 on first paint
    const ro = new ResizeObserver(home);
    ro.observe(nav);
    nav.addEventListener('pointerover', to);
    nav.addEventListener('focusin', to);
    nav.addEventListener('pointerleave', home);
    nav.addEventListener('focusout', home);
    return () => {
      cancelAnimationFrame(ready); ro.disconnect();
      nav.removeEventListener('pointerover', to); nav.removeEventListener('focusin', to);
      nav.removeEventListener('pointerleave', home); nav.removeEventListener('focusout', home);
    };
  }, [pathname]);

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
        <Link to="/" className="wordmark" aria-label="Dermalicious by Dr. Bindiya Mukhi Kataria, home">
          <img className="wordmark__logo" src="/images/logo.png" alt="" width="161" height="107" />
        </Link>

        <nav className="site-nav" aria-label="Primary" ref={navRef}>
          <span className="site-nav__bar" aria-hidden="true" />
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
