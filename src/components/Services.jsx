import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: '01',
    title: 'Specialist Consultation',
    description: 'Consult experienced medical specialists in a calm, comfortable and professionally managed clinical environment.',
    image: '/specialist-consultation.jpg'
  },
  {
    id: '02',
    title: 'Diagnostics',
    description: 'Access dependable diagnostic services and clinically relevant testing designed to support accurate medical decisions.',
    image: '/diagnostics.jpg'
  },
  {
    id: '03',
    title: 'Preventive Health Checks',
    description: 'Take a proactive approach to health through structured preventive screenings and personalised health assessments.',
    image: '/preventive-health.jpg'
  },
  {
    id: '04',
    title: 'Pharmacy',
    description: 'Complete your healthcare journey conveniently with pharmacy support available within the same integrated facility.',
    image: '/pharmacy.jpg'
  }
];

export default function Services() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.service-card', 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%' }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="section" style={{ backgroundColor: 'rgba(255, 255, 255, 0.65)', backdropFilter: 'blur(24px)' }} ref={containerRef}>
      <span className="section-label">02 — COMPLETE CARE</span>
      <h2 className="section-title">Everything your family needs, thoughtfully connected.</h2>
      <p className="section-text" style={{ marginBottom: '64px' }}>
        One integrated healthcare destination created to offer convenience, comfort and trusted clinical support.
      </p>

      <div className="grid grid-4 services-grid">
        {services.map((service) => (
          <div 
            key={service.id} 
            className="service-card"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.5)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(175, 158, 129,0.3)',
              borderRadius: '4px',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.borderColor = 'rgba(175, 158, 129,0.8)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(175, 158, 129,0.1)';
              const img = e.currentTarget.querySelector('.service-img');
              if(img) img.style.transform = 'scale(1.05)';
              const arrow = e.currentTarget.querySelector('.service-arrow');
              if(arrow) arrow.style.transform = 'translateX(5px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = 'rgba(175, 158, 129,0.3)';
              e.currentTarget.style.boxShadow = 'none';
              const img = e.currentTarget.querySelector('.service-img');
              if(img) img.style.transform = 'scale(1)';
              const arrow = e.currentTarget.querySelector('.service-arrow');
              if(arrow) arrow.style.transform = 'translateX(0)';
            }}
          >
            <div style={{ overflow: 'hidden', marginBottom: '24px', borderRadius: '2px', aspectRatio: '4/3', backgroundColor: 'var(--dermalicious-white)' }}>
              <img 
                src={service.image} 
                alt={service.title} 
                className="service-img"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
            <span style={{ fontSize: '11px', color: 'var(--dermalicious-taupe)', marginBottom: '12px' }}>{service.id}</span>
            <h3 className="display-font" style={{ fontSize: '24px', marginBottom: '16px', color: 'var(--dermalicious-black)' }}>{service.title}</h3>
            <p style={{ fontSize: '14px', color: 'var(--dermalicious-taupe)', lineHeight: 1.6, marginBottom: '32px', flexGrow: 1 }}>
              {service.description}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', fontSize: '11px', letterSpacing: '0.1em', fontWeight: 500, color: 'var(--dermalicious-taupe)', textTransform: 'uppercase' }}>
              LEARN MORE <span className="service-arrow" style={{ transition: 'transform 0.3s ease', marginLeft: '8px' }}>→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
