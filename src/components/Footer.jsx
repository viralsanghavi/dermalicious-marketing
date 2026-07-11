import React from 'react';

export default function Footer() {
  return (
    <footer style={{ 
      backgroundColor: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(40px)', 
      color: 'var(--dermalicious-white)', 
      borderTop: '1px solid rgba(175, 158, 129,0.25)',
      padding: '60px 5vw 36px' 
    }}>
      <div className="grid grid-4" style={{ gap: '48px', marginBottom: '80px' }}>
        
        {/* Column 1 */}
        <div>
          <div className="display-font" style={{ fontSize: '17px', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--dermalicious-taupe)', marginBottom: '24px' }}>
            DERMALICIOUS
          </div>
          <p style={{ fontSize: '13px', color: 'var(--dermalicious-beige)', lineHeight: 1.6, maxWidth: '280px' }}>
            Integrated multi-specialty healthcare for the complete family.
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-white)', marginBottom: '24px' }}>
            SERVICES
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['Specialist Consultation', 'Diagnostics', 'Preventive Health Checks', 'Pharmacy'].map(link => (
              <li key={link}>
                <a href="#services" style={{ fontSize: '13px', color: 'var(--dermalicious-beige)', transition: 'color 0.3s' }} 
                   onMouseEnter={e => e.currentTarget.style.color = 'var(--dermalicious-taupe)'} 
                   onMouseLeave={e => e.currentTarget.style.color = 'var(--dermalicious-beige)'}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-white)', marginBottom: '24px' }}>
            EXPLORE
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {['About', 'Treatments', 'Doctor', 'Contact', 'Privacy Policy'].map(link => (
              <li key={link}>
                <a href={`#${link === 'Privacy Policy' ? '' : link.toLowerCase()}`} 
                   style={{ fontSize: '13px', color: 'var(--dermalicious-beige)', transition: 'color 0.3s' }} 
                   onMouseEnter={e => e.currentTarget.style.color = 'var(--dermalicious-taupe)'} 
                   onMouseLeave={e => e.currentTarget.style.color = 'var(--dermalicious-beige)'}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-white)', marginBottom: '24px' }}>
            CONTACT
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13px', color: 'var(--dermalicious-beige)', lineHeight: 1.6 }}>
            <a href="tel:+918356845135" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--dermalicious-taupe)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--dermalicious-beige)'}>
              +91 83568 45135
            </a>
            <a href="mailto:dermaliciousclinic@gmail.com" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--dermalicious-taupe)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--dermalicious-beige)'}>
              dermaliciousclinic@gmail.com
            </a>
            <p>
              Dr. Mukhi's Raj Hospital, Devidayal Rd,<br/>
              Mulund West, Mumbai, Maharashtra 400080
            </p>
          </div>
        </div>
      </div>

      <div style={{ 
        borderTop: '1px solid rgba(175, 158, 129,0.15)', 
        paddingTop: '32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '24px'
      }}>
        <div style={{ fontSize: '11px', color: 'var(--dermalicious-taupe)' }}>
          © 2026 Dermalicious. All rights reserved.
        </div>
        
        <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--dermalicious-taupe)' }}>
          Led by Dr Bindiya Mukhi Kataria
        </div>

        <div style={{ display: 'flex', gap: '24px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          {[
            { name: 'Instagram', url: 'https://www.instagram.com/dermaliciousbybindiya/' },
            { name: 'Facebook', url: 'https://www.facebook.com/Dermaliciouss' },
            { name: 'LinkedIn', url: 'https://www.linkedin.com/company/dermalicious/' },
            { name: 'Pinterest', url: 'https://in.pinterest.com/dermaliciousclinic/' }
          ].map(social => (
            <a key={social.name} href={social.url} target="_blank" rel="noreferrer"
               style={{ color: 'var(--dermalicious-beige)', transition: 'color 0.3s' }}
               onMouseEnter={e => e.currentTarget.style.color = 'var(--dermalicious-white)'}
               onMouseLeave={e => e.currentTarget.style.color = 'var(--dermalicious-beige)'}>
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
