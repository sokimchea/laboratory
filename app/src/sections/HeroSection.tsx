import { useEffect, useRef, useState } from 'react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: 600,
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
      />
      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15, 25, 35, 0.3) 0%, rgba(15, 25, 35, 0.7) 60%, rgba(15, 25, 35, 0.9) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 1200,
          margin: '0 auto',
          width: '100%',
          padding: '0 24px 100px',
        }}
      >
        <div
          style={{
            maxWidth: 640,
            opacity: scrolled ? 0.3 : 1,
            transform: scrolled ? 'translateY(20px)' : 'translateY(0)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          {/* MME Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              background: 'rgba(232, 163, 23, 0.12)',
              border: '1px solid rgba(232, 163, 23, 0.3)',
              borderRadius: 40,
              padding: '6px 20px 6px 6px',
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#fff',
                border: '1px solid rgba(232, 163, 23, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <img
                src="/images/2__MME_LOGO.png"
                alt="MME Cambodia"
                style={{ width: 44, height: 44, objectFit: 'cover' }}
              />
            </div>
            <span
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 12,
                fontWeight: 500,
                color: '#e8a317',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Ministry of Mines and Energy Cambodia
            </span>
          </div>

          <span
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 12,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              color: '#e8a317',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.6)',
              display: 'block',
              marginBottom: 12,
            }}
          >
            National Geological Laboratory
          </span>

          <h1
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(36px, 6vw, 68px)',
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#ffffff',
              textShadow: '0 2px 30px rgba(0, 0, 0, 0.7)',
              margin: 0,
            }}
          >
            Where Minerals
            <br />
            Tell Their Story
          </h1>

          <p
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 'clamp(14px, 2vw, 17px)',
              fontWeight: 400,
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.8)',
              maxWidth: 500,
              marginTop: 20,
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
            }}
          >
            ISO-certified mineral analysis and geochemical testing services
            serving Cambodia&apos;s mining and exploration industry since 2012.
          </p>

          <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                const el = document.getElementById('services');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 13,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#ffffff',
                background: 'linear-gradient(90deg, #1e4d8c, #2d8a4e)',
                border: 'none',
                padding: '14px 36px',
                borderRadius: 3,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(30, 77, 140, 0.4)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(30, 77, 140, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(30, 77, 140, 0.4)';
              }}
            >
              View Services
            </button>
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 13,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#ffffff',
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                padding: '14px 36px',
                borderRadius: 3,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
              }}
            >
              Submit Sample
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
