import { useEffect, useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    sampleType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    const blocks = document.querySelectorAll('.slide-in-block');
    blocks.forEach((block) => observer.observe(block));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{
        background: '#f5f1eb',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        className="contact-grid"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 64,
        }}
      >
        {/* Left column */}
        <div className="slide-in-block">
          <span
            className="section-label"
            style={{ color: '#1e4d8c', letterSpacing: '0.1em', fontWeight: 500 }}
          >
            GET IN TOUCH
          </span>
          <h2
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 42,
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              color: '#2a2520',
              marginTop: 8,
            }}
          >
            Request Analysis
          </h2>
          <p
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 16,
              fontWeight: 300,
              lineHeight: 1.65,
              color: '#3d3832',
              marginTop: 16,
            }}
          >
            Submit your samples for analysis or inquire about our services. Our team responds within 24 hours.
          </p>

          <div style={{ marginTop: 32 }}>
            <p
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 14,
                fontWeight: 500,
                color: '#1e4d8c',
              }}
            >
              laboratory@terracore.kh
            </p>
            <p
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 14,
                fontWeight: 300,
                color: '#5c544a',
                marginTop: 8,
              }}
            >
              +855 23 XXX XXXX
            </p>
            <p
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 14,
                fontWeight: 300,
                color: '#5c544a',
                marginTop: 8,
              }}
            >
              Phnom Penh, Cambodia
            </p>
          </div>

          {/* ISO badges */}
          <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
            <div
              style={{
                padding: '8px 16px',
                background: 'rgba(30, 77, 140, 0.08)',
                borderRadius: 4,
                border: '1px solid rgba(30, 77, 140, 0.15)',
              }}
            >
              <span
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#1e4d8c',
                  letterSpacing: '0.04em',
                }}
              >
                ISO 17025
              </span>
            </div>
            <div
              style={{
                padding: '8px 16px',
                background: 'rgba(45, 138, 78, 0.08)',
                borderRadius: 4,
                border: '1px solid rgba(45, 138, 78, 0.15)',
              }}
            >
              <span
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#2d8a4e',
                  letterSpacing: '0.04em',
                }}
              >
                ISO 9001
              </span>
            </div>
          </div>
        </div>

        {/* Right column - form */}
        <div className="slide-in-block">
          {submitted ? (
            <div
              style={{
                padding: '48px 0',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1e4d8c, #2d8a4e)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5L20 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 24,
                  color: '#2a2520',
                }}
              >
                Thank you!
              </h3>
              <p
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 14,
                  fontWeight: 300,
                  color: '#5c544a',
                  marginTop: 8,
                }}
              >
                We will contact you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
              />
              <input
                type="text"
                name="company"
                placeholder="Company"
                value={formData.company}
                onChange={handleChange}
                className="form-input"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                required
              />
              <select
                name="sampleType"
                value={formData.sampleType}
                onChange={handleChange}
                className="form-input"
                style={{ cursor: 'pointer' }}
              >
                <option value="">Sample Type</option>
                <option value="gold">Gold Ore</option>
                <option value="base">Base Metal</option>
                <option value="water">Water</option>
                <option value="soil">Soil</option>
                <option value="other">Other</option>
              </select>
              <textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                className="form-input"
                rows={4}
                style={{ resize: 'vertical' }}
              />
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(90deg, #1e4d8c, #2d8a4e)',
                  color: '#f0ebe3',
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 12,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  padding: '16px 48px',
                  border: 'none',
                  borderRadius: 3,
                  cursor: 'pointer',
                  marginTop: 24,
                  alignSelf: 'flex-start',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 16px rgba(30, 77, 140, 0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(30, 77, 140, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(30, 77, 140, 0.3)';
                }}
              >
                SUBMIT REQUEST
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
