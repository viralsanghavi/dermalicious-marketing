import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DoctorSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.doctor-img-container', 
        { opacity: 0, scale: 0.95 },
        { 
          opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 70%' }
        }
      );
      
      gsap.fromTo('.doctor-content > *', 
        { opacity: 0, x: 30 },
        { 
          opacity: 1, x: 0, duration: 1, ease: 'power2.out', stagger: 0.15,
          scrollTrigger: { trigger: containerRef.current, start: 'top 70%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="doctor" className="section" style={{ backgroundColor: 'rgba(255, 255, 255, 0.55)', backdropFilter: 'blur(20px)' }} ref={containerRef}>
      <div className="grid grid-2" style={{ alignItems: 'center', gap: '80px' }}>
        
        {/* Left Side - Image */}
        <div className="doctor-img-container" style={{ position: 'relative' }}>
          <div style={{
            position: 'absolute',
            top: '-15px',
            left: '-15px',
            right: '15px',
            bottom: '15px',
            border: '1px solid #C6A66B',
            zIndex: 0
          }} />
          <img 
            src="/doctor-profile.jpg" 
            alt="Dr Bindiya Mukhi Kataria" 
            style={{ 
              width: '100%', 
              height: 'auto', 
              display: 'block', 
              position: 'relative', 
              zIndex: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.4)',
              aspectRatio: '3/4',
              objectFit: 'cover'
            }} 
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>

        {/* Right Side - Content */}
        <div className="doctor-content">
          <span className="section-label">MEDICAL LEADERSHIP</span>
          <h2 className="display-font" style={{ fontSize: 'clamp(36px, 5vw, 56px)', lineHeight: 1.1, marginBottom: '24px', color: 'var(--dermalicious-black)' }}>
            Care led by knowledge, experience and empathy.
          </h2>
          <h3 style={{ fontSize: '18px', fontWeight: 500, color: 'var(--dermalicious-taupe)', marginBottom: '8px' }}>
            Dr Bindiya Mukhi Kataria
          </h3>
          <p style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-taupe)', marginBottom: '32px' }}>
            DNB (SKIN, VD), MBBS
          </p>
          
          <p className="section-text" style={{ marginBottom: '24px', color: 'var(--dermalicious-taupe)' }}>
            Dermalicious is a multi-specialty clinic led by Dr Bindiya Mukhi Kataria. Every aspect of the clinic is designed to combine professional medical care with convenience, comfort and personal attention.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '48px', marginTop: '32px' }}>
            <div>
              <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Specialisations</p>
              <p style={{ fontSize: '13px', color: 'var(--dermalicious-black)' }}>Specialist Consultation, Diagnostics, Preventive Health Checks, Dermatology & Pharmacy</p>
            </div>
            <div>
              <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Experience</p>
              <p style={{ fontSize: '13px', color: 'var(--dermalicious-black)' }}>Years of Excellence in Medical & Aesthetic Dermatology</p>
            </div>
          </div>

          <a href="#contact" className="btn-primary">
            BOOK A CONSULTATION
          </a>
        </div>
      </div>
    </section>
  );
}
