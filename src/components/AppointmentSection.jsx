import React, { useState } from 'react';

export default function AppointmentSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.phone.trim() || !/^\+?[0-9\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Valid phone number is required';
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Valid email address is required';
    }
    if (!formData.service) newErrors.service = 'Please select a preferred service';
    if (!formData.date) newErrors.date = 'Preferred date is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setStatus('success');
    // In a real app, API call goes here
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  return (
    <section id="contact" style={{ 
      background: 'linear-gradient(to bottom, rgba(0, 0, 0,0.86) 0%, rgba(0, 0, 0,0.62) 40%, rgba(0, 0, 0,0.82) 100%), url("/clinic-background.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '100px 5vw'
    }}>
      <div className="grid grid-2" style={{ width: '100%', gap: '64px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Left Side: Form */}
        <div>
          <span className="section-label" style={{ color: 'var(--dermalicious-beige)' }}>BOOK AN APPOINTMENT</span>
          <h2 className="display-font" style={{ fontSize: 'clamp(36px, 5vw, 56px)', color: 'var(--dermalicious-white)', marginBottom: '16px' }}>
            Your health deserves thoughtful attention.
          </h2>
          <p style={{ color: 'var(--dermalicious-beige)', marginBottom: '48px', fontSize: '15px' }}>
            Share your details and our clinic team will contact you to assist with an appointment.
          </p>

          {status === 'success' ? (
            <div style={{ padding: '32px', backgroundColor: 'rgba(255, 255, 255,0.05)', border: '1px solid rgba(175, 158, 129,0.3)', borderRadius: '4px' }}>
              <p style={{ color: 'var(--dermalicious-taupe)', fontSize: '15px', lineHeight: 1.6 }}>
                Thank you. Your appointment request has been received. The Dermalicious team will contact you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '24px' }}>
              <div>
                <label htmlFor="fullName" style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Full Name</label>
                <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} 
                  style={{ width: '100%', padding: '14px', background: 'transparent', border: '1px solid rgba(175, 158, 129,0.3)', color: 'var(--dermalicious-white)', fontFamily: "'Inter', sans-serif" }} />
                {errors.fullName && <span style={{ color: 'var(--dermalicious-beige)', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.fullName}</span>}
              </div>

              <div className="grid grid-2" style={{ gap: '24px' }}>
                <div>
                  <label htmlFor="phone" style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Phone Number</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} 
                    style={{ width: '100%', padding: '14px', background: 'transparent', border: '1px solid rgba(175, 158, 129,0.3)', color: 'var(--dermalicious-white)', fontFamily: "'Inter', sans-serif" }} />
                  {errors.phone && <span style={{ color: 'var(--dermalicious-beige)', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.phone}</span>}
                </div>
                <div>
                  <label htmlFor="email" style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Email Address</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} 
                    style={{ width: '100%', padding: '14px', background: 'transparent', border: '1px solid rgba(175, 158, 129,0.3)', color: 'var(--dermalicious-white)', fontFamily: "'Inter', sans-serif" }} />
                  {errors.email && <span style={{ color: 'var(--dermalicious-beige)', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '24px' }}>
                <div>
                  <label htmlFor="service" style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Preferred Service</label>
                  <select id="service" name="service" value={formData.service} onChange={handleChange} 
                    style={{ width: '100%', padding: '14px', background: 'rgba(0, 0, 0,0.8)', border: '1px solid rgba(175, 158, 129,0.3)', color: 'var(--dermalicious-white)', fontFamily: "'Inter', sans-serif", appearance: 'none' }}>
                    <option value="">Select a service</option>
                    <option value="Specialist Consultation">Specialist Consultation</option>
                    <option value="Diagnostics">Diagnostics</option>
                    <option value="Preventive Health Check">Preventive Health Check</option>
                    <option value="Pharmacy Enquiry">Pharmacy Enquiry</option>
                    <option value="Treatment Consultation">Treatment Consultation</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                  {errors.service && <span style={{ color: 'var(--dermalicious-beige)', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.service}</span>}
                </div>
                <div>
                  <label htmlFor="date" style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Preferred Date</label>
                  <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} 
                    style={{ width: '100%', padding: '14px', background: 'rgba(0, 0, 0,0.8)', border: '1px solid rgba(175, 158, 129,0.3)', color: 'var(--dermalicious-white)', fontFamily: "'Inter', sans-serif", colorScheme: 'dark' }} />
                  {errors.date && <span style={{ color: 'var(--dermalicious-beige)', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.date}</span>}
                </div>
              </div>

              <div>
                <label htmlFor="message" style={{ display: 'block', fontSize: '11px', textTransform: 'uppercase', color: 'var(--dermalicious-beige)', marginBottom: '8px' }}>Message (Optional)</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4}
                  style={{ width: '100%', padding: '14px', background: 'transparent', border: '1px solid rgba(175, 158, 129,0.3)', color: 'var(--dermalicious-white)', fontFamily: "'Inter', sans-serif", resize: 'vertical' }} />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px' }}>
                REQUEST APPOINTMENT
              </button>
            </form>
          )}
        </div>

        {/* Right Side: Contact Info */}
        <div style={{ paddingTop: '64px' }}>
          <div style={{ marginBottom: '40px' }}>
            <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>Clinic Address</h4>
            <p style={{ color: 'var(--dermalicious-white)', fontSize: '15px', lineHeight: 1.6 }}>
              Dr. Mukhi's Raj Hospital<br/>
              Devidayal Rd, Mulund West<br/>
              Mumbai, Maharashtra 400080
            </p>
          </div>

          <div style={{ marginBottom: '40px' }}>
            <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>Contact</h4>
            <p style={{ color: 'var(--dermalicious-white)', fontSize: '15px', lineHeight: 1.6, marginBottom: '8px' }}>
              <a href="tel:+918356845135" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--dermalicious-taupe)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--dermalicious-white)'}>+91 83568 45135</a>
            </p>
            <p style={{ color: 'var(--dermalicious-white)', fontSize: '15px', lineHeight: 1.6 }}>
              <a href="mailto:dermaliciousclinic@gmail.com" style={{ transition: 'color 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--dermalicious-taupe)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--dermalicious-white)'}>dermaliciousclinic@gmail.com</a>
            </p>
          </div>

          <div style={{ marginBottom: '48px' }}>
            <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-beige)', marginBottom: '16px' }}>Clinic Timings</h4>
            <p style={{ color: 'var(--dermalicious-white)', fontSize: '15px', lineHeight: 1.6 }}>
              Mon to Fri: 3pm - 6pm<br/>
              Saturday only by Appointments
            </p>
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="tel:+918356845135" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-taupe)', borderBottom: '1px solid #C6A66B', paddingBottom: '4px' }}>Call Clinic</a>
            <a href="https://maps.google.com/?q=Dr.+Mukhi's+Raj+Hospital,+Devidayal+Rd,+Mulund+West,+Mumbai" target="_blank" rel="noreferrer" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-taupe)', borderBottom: '1px solid #C6A66B', paddingBottom: '4px' }}>Get Directions</a>
            <a href="https://wa.me/918356845135" target="_blank" rel="noreferrer" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--dermalicious-taupe)', borderBottom: '1px solid #C6A66B', paddingBottom: '4px' }}>WhatsApp Enquiry</a>
          </div>
        </div>

      </div>
    </section>
  );
}
