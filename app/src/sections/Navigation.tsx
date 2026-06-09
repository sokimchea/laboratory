import { useEffect, useRef, useState } from 'react';

interface NavigationProps {
  onNavClick: (id: string) => void;
}

export default function Navigation({ onNavClick }: NavigationProps) {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;
      if (window.scrollY > 200) {
        navRef.current.classList.add('scrolled');
      } else {
        navRef.current.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavClick(id);
  };

  const navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Expertise', id: 'expertise' },
    { label: 'Reports', id: 'reports' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav ref={navRef} className="main-nav">
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          position: 'relative',
        }}
      >
        {/* Brand */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="nav-brand"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              overflow: 'hidden',
              background: '#fff',
              border: '2px solid rgba(30, 77, 140, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <img
              src="/images/2__MME_LOGO.png"
              alt="MME Cambodia"
              style={{ width: 40, height: 40, objectFit: 'cover' }}
            />
          </div>
          <span
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 18,
              fontWeight: 400,
              letterSpacing: '0.02em',
            }}
          >
            TerraCore
          </span>
        </button>

        {/* Desktop nav */}
        <div
          className={`nav-links-container${mobileOpen ? ' mobile-open' : ''}`}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="nav-link"
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase' as const,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '6px 14px',
                borderRadius: 3,
                transition: 'all 0.2s ease',
              }}
            >
              {link.label}
            </button>
          ))}

          {/* EN / KH Toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(30, 77, 140, 0.08)',
              borderRadius: 20,
              padding: '3px 4px',
              marginLeft: 8,
              gap: 2,
            }}
          >
            <button
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: '#fff',
                background: '#1e4d8c',
                border: 'none',
                borderRadius: 16,
                padding: '4px 12px',
                cursor: 'pointer',
              }}
            >
              EN
            </button>
            <button
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 10,
                fontWeight: 500,
                letterSpacing: '0.04em',
                color: '#8a7e72',
                background: 'transparent',
                border: 'none',
                borderRadius: 16,
                padding: '4px 12px',
                cursor: 'pointer',
                transition: 'color 0.2s ease',
              }}
            >
              KH
            </button>
          </div>
        </div>

        {/* Hamburger */}
        <button
          className="hamburger-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ color: 'inherit' }}
        >
          <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none' }} />
          <span style={{ opacity: mobileOpen ? 0 : 1 }} />
          <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none' }} />
        </button>
      </div>
    </nav>
  );
}
