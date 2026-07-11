import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Introduction() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animations
      gsap.fromTo('.intro-heading', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, y: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.intro-heading', start: 'top 80%' }
        }
      );
      
      gsap.fromTo('.intro-text', 
        { opacity: 0, y: 20 },
        { 
          opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.2,
          scrollTrigger: { trigger: '.intro-text', start: 'top 85%' }
        }
      );

      // Editorial Statement
      gsap.fromTo('.editorial-word', 
        { opacity: 0.2 },
        { 
          opacity: 1, stagger: 0.05, ease: 'none',
          scrollTrigger: { trigger: '.editorial-section', start: 'top 75%', end: 'center center', scrub: true }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const editorialText = "Superior healthcare is not only about treatment. It is about comfort, clarity and continuity of care.";
  const editorialWords = editorialText.split(' ');

  return (
    <div ref={containerRef}>
      {/* Introduction Section */}
      <section id="about" className="section" style={{ minHeight: '100vh', backgroundColor: 'rgba(255, 255, 255, 0.45)', backdropFilter: 'blur(24px)' }}>
        <div className="grid grid-2" style={{ alignItems: 'flex-start' }}>
          <div>
            <span className="section-label">01 — ABOUT DERMALICIOUS</span>
            <h2 className="section-title intro-heading" style={{ color: 'var(--dermalicious-taupe)', maxWidth: '600px' }}>
              Healthcare thoughtfully designed around you.
            </h2>
          </div>
          <div>
            <p className="section-text intro-text" style={{ marginBottom: '24px' }}>
              Dermalicious is committed to not only providing consistently superior-quality healthcare services, but also addressing the day-to-day healthcare needs of the entire family.
            </p>
            <p className="section-text intro-text">
              To maximise convenience and comfort, Dermalicious follows an integrated healthcare model offering Specialist Consultation, Diagnostics, Preventive Health Checks and Pharmacy facilities under one roof.
            </p>
            
            <div className="intro-text" style={{ 
              width: '100%', height: '1px', backgroundColor: 'rgba(175, 158, 129,0.3)', marginTop: '48px' 
            }} />
          </div>
        </div>
      </section>

      {/* Editorial Statement Section */}
      <section className="section editorial-section" style={{ 
        backgroundColor: 'rgba(175, 158, 129, 0.6)', backdropFilter: 'blur(30px)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        minHeight: '60vh'
      }}>
        {/* Subtle radial gold glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(175, 158, 129,0.15) 0%, rgba(175, 158, 129,0) 70%)',
          pointerEvents: 'none'
        }} />

        <h3 className="display-font" style={{ 
          fontSize: 'clamp(32px, 5vw, 58px)', 
          color: 'var(--dermalicious-white)', 
          lineHeight: 1.15, 
          maxWidth: '1000px',
          marginBottom: '32px',
          position: 'relative',
          zIndex: 1
        }}>
          {editorialWords.map((word, i) => (
            <span key={i} className="editorial-word" style={{ display: 'inline-block', marginRight: '0.25em' }}>
              {word}
            </span>
          ))}
        </h3>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '10px',
          textTransform: 'uppercase',
          letterSpacing: '0.3em',
          color: 'var(--dermalicious-beige)',
          position: 'relative',
          zIndex: 1
        }}>
          THE DERMALICIOUS APPROACH
        </p>
      </section>
    </div>
  );
}
