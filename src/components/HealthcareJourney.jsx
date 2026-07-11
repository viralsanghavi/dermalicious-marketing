import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: '01', title: 'Consult', desc: 'Meet the appropriate specialist and discuss your healthcare concerns in a comfortable environment.' },
  { num: '02', title: 'Diagnose', desc: 'Receive guidance on relevant diagnostic evaluations when medically required.' },
  { num: '03', title: 'Plan', desc: 'Understand the recommended treatment, preventive care or follow-up plan.' },
  { num: '04', title: 'Continue', desc: 'Access coordinated support, pharmacy convenience and follow-up care under one roof.' },
];

export default function HealthcareJourney() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the connecting line
      gsap.fromTo(lineRef.current, 
        { scaleX: 0 },
        { 
          scaleX: 1, ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            end: 'center 40%',
            scrub: true
          }
        }
      );

      // Reveal steps sequentially
      gsap.fromTo('.journey-step', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%'
          }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section" style={{ backgroundColor: 'rgba(255, 255, 255, 0.45)', backdropFilter: 'blur(24px)' }} ref={containerRef}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <span className="section-label">04 — YOUR CARE JOURNEY</span>
        <h2 className="section-title">From consultation to continued care.</h2>
      </div>

      <div style={{ position: 'relative', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Connecting Line (Desktop) */}
        <div style={{ 
          position: 'absolute', 
          top: '24px', 
          left: '10%', 
          right: '10%', 
          height: '1px', 
          backgroundColor: 'rgba(175, 158, 129,0.2)',
          display: 'none',
        }} className="journey-line-bg" />
        
        <div ref={lineRef} style={{ 
          position: 'absolute', 
          top: '24px', 
          left: '10%', 
          width: '80%', 
          height: '1px', 
          backgroundColor: 'var(--dermalicious-taupe)',
          transformOrigin: 'left',
          display: 'none',
        }} className="journey-line-active" />

        <div className="grid grid-4" style={{ position: 'relative', zIndex: 1 }}>
          {steps.map((step) => (
            <div key={step.num} className="journey-step" style={{ textAlign: 'center', padding: '0 16px' }}>
              <div style={{ 
                width: '48px', height: '48px', 
                borderRadius: '50%', 
                backgroundColor: 'rgba(255, 255, 255, 0.5)', 
                border: '1px solid #C6A66B',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 24px',
                fontSize: '14px', color: 'var(--dermalicious-taupe)', fontFamily: "'Cormorant Garamond', serif"
              }}>
                {step.num}
              </div>
              <h3 className="display-font" style={{ fontSize: '24px', marginBottom: '12px', color: 'var(--dermalicious-black)' }}>{step.title}</h3>
              <p style={{ fontSize: '13px', color: 'var(--dermalicious-taupe)', lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 769px) {
          .journey-line-bg, .journey-line-active {
            display: block !important;
          }
        }
        @media (max-width: 768px) {
          .journey-step {
            margin-bottom: 40px;
          }
        }
      `}</style>
      
      {/* Family Healthcare / Wellness Note */}
      <div style={{ textAlign: 'center', marginTop: '120px', maxWidth: '700px', margin: '120px auto 0' }}>
        <h3 className="display-font" style={{ fontSize: '32px', marginBottom: '24px', color: 'var(--dermalicious-black)' }}>
          Healthcare for everyday concerns and every stage of family life.
        </h3>
        <p style={{ fontSize: '15px', color: 'var(--dermalicious-taupe)', lineHeight: 1.8, marginBottom: '40px' }}>
          Dermalicious brings together specialist knowledge, preventive care, diagnostics and pharmacy support to make healthcare more convenient for individuals and families.
        </p>
        <a href="#services" className="btn-primary">
          DISCOVER OUR SERVICES
        </a>
      </div>
    </section>
  );
}
