import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const treatmentList = [
  { name: 'Cool Sculpting', specialty: 'Medical Cosmetology', desc: 'Targeted body contouring for lasting confidence.' },
  { name: 'Skin Diseases', specialty: 'Dermatology', desc: 'Comprehensive diagnosis and management of dermatological conditions.' },
  { name: 'Hair Disorders', specialty: 'Dermatology', desc: 'Advanced analysis and treatment for hair thinning and loss.' },
  { name: 'Laser Hair Reduction', specialty: 'Medical Cosmetology', desc: 'Safe and effective long-term hair reduction using advanced laser technology.' },
  { name: 'Anti Aging & Medical Cosmetology', specialty: 'Cosmetology', desc: 'Personalised treatments to restore youthful vitality and skin health.' },
  { name: 'Dermatosurgery Procedures', specialty: 'Surgical Dermatology', desc: 'Specialised surgical interventions for functional and cosmetic improvements.' },
  
  // Wellness Therapies
  { name: 'Red Light Therapy', specialty: 'Wellness', desc: 'Stimulates cellular repair and supports skin rejuvenation and muscle recovery.' },
  { name: 'Hydrogen Therapy', specialty: 'Wellness', desc: 'Supports natural antioxidant defenses, promoting recovery and energy.' },
  { name: 'Far Infrared Sauna', specialty: 'Wellness', desc: 'Deep penetrating heat relaxes muscles, improves circulation, and encourages detoxification.' },
  { name: 'Cold Plunge Therapy', specialty: 'Wellness', desc: 'Controlled cold immersion to reduce inflammation and accelerate recovery.' },
  { name: 'Contrast Therapy', specialty: 'Wellness', desc: 'Alternating heat and cold improves circulation and relieves muscle fatigue.' },
  { name: 'Normatec Compression', specialty: 'Wellness', desc: 'Dynamic air compression enhances circulation and relieves tired legs.' },
  { name: 'IV Nutritional Therapy', specialty: 'Wellness', desc: 'Personalized vitamin and hydration infusions delivered under medical supervision.' }
];

export default function Treatments() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.treatment-card', 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.05,
          scrollTrigger: { trigger: '.treatments-grid', start: 'top 85%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="treatments" className="section" style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)', backdropFilter: 'blur(30px)', color: 'var(--dermalicious-white)' }} ref={containerRef}>
      <span className="section-label">03 — OUR TREATMENTS & WELLNESS</span>
      <h2 className="section-title">Specialised care, guided by experience.</h2>
      <p className="section-text" style={{ marginBottom: '64px', color: 'var(--dermalicious-beige)' }}>
        Dermalicious is a multi-specialty clinic led by Dr Bindiya Mukhi Kataria, offering personalised treatments based on individual healthcare needs, along with advanced wellness therapies.
      </p>

      <div className="grid grid-3 treatments-grid">
        {treatmentList.map((treatment, index) => (
          <div 
            key={treatment.name}
            className="treatment-card"
            style={{
              padding: '32px',
              borderBottom: '1px solid rgba(175, 158, 129,0.2)',
              position: 'relative',
              transition: 'background-color 0.4s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255,0.03)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <span style={{ position: 'absolute', top: '32px', right: '32px', fontSize: '11px', color: 'rgba(175, 158, 129,0.6)' }}>
              {(index + 1).toString().padStart(2, '0')}
            </span>
            <p style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--dermalicious-taupe)', marginBottom: '12px' }}>
              {treatment.specialty}
            </p>
            <h3 className="display-font" style={{ fontSize: '24px', marginBottom: '16px', color: 'var(--dermalicious-white)' }}>
              {treatment.name}
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--dermalicious-beige)', lineHeight: 1.6, marginBottom: '24px' }}>
              {treatment.desc}
            </p>
            <a href="#contact" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-white)', borderBottom: '1px solid #C6A66B', paddingBottom: '4px', transition: 'color 0.3s' }}>
              ENQUIRE ABOUT THIS TREATMENT
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
