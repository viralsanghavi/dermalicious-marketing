import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const headerRef = useRef(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Add subtle background when scrolling past hero
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -800%', // After hero section (which is 800vh)
        end: 99999,
        onUpdate: (self) => {
          if (self.progress > 0) {
            gsap.to(headerRef.current, {
              backgroundColor: 'rgba(255, 255, 255,0.88)',
              backdropFilter: 'blur(18px)',
              borderBottom: '1px solid rgba(175, 158, 129,0.15)',
              duration: 0.3,
            });
            // Update logo/text colors to dark
            gsap.to('.header-logo, .nav-link', { color: 'var(--dermalicious-black)', duration: 0.3 });
          } else {
            gsap.to(headerRef.current, {
              backgroundColor: 'transparent',
              backdropFilter: 'blur(0px)',
              borderBottom: '1px solid transparent',
              duration: 0.3,
            });
            gsap.to('.header-logo, .nav-link', { color: 'var(--dermalicious-white)', duration: 0.3 });
          }
        },
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      style={{
        height: '72px',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '0 5vw',
        backgroundColor: 'transparent',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        className="header-logo display-font"
        style={{
          fontSize: '17px',
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
          color: 'var(--dermalicious-white)', // Initial warm ivory
        }}
      >
        DERMALICIOUS
      </div>

      {/* Desktop Navigation */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
        }}
        className="desktop-nav"
      >
        {['About', 'Services', 'Treatments', 'Doctor', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="nav-link"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--dermalicious-white)',
              cursor: 'pointer',
            }}
          >
            {item}
          </a>
        ))}

        <a href="#contact" className="btn-primary" style={{ padding: '10px 20px', fontSize: '11px' }}>
          BOOK APPOINTMENT
        </a>
      </nav>

      {/* Basic Mobile Styles in CSS (we'll hide .desktop-nav on small screens and show a burger icon) */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </header>
  );
}
