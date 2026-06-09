export default function ClientLogos() {
  const logos = [
    'Mekong Mining Corp',
    'Khmer Gold Resources',
    'Angkor Minerals Ltd',
    'Tonle Sap Exploration',
    'Cambodia Copper Co',
    'Indochina Base Metals',
    'Royal Gems Cambodia',
    'Phnom Penh Mining',
  ];

  // Double the logos for seamless loop
  const allLogos = [...logos, ...logos];

  return (
    <section
      style={{
        background: '#f5f1eb',
        position: 'relative',
        zIndex: 1,
        padding: '40px 0',
        overflow: 'hidden',
        borderTop: '1px solid #d6cfc5',
        borderBottom: '1px solid #d6cfc5',
      }}
    >
      <p
        style={{
          fontFamily: '"Geologica", sans-serif',
          fontSize: 11,
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: '#8a7e72',
          textAlign: 'center',
          marginBottom: 24,
        }}
      >
        Trusted by Leading Mining Companies
      </p>

      {/* Marquee container */}
      <div
        style={{
          display: 'flex',
          overflow: 'hidden',
          width: '100%',
          maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div
          className="marquee-track"
          style={{
            display: 'flex',
            gap: 64,
            alignItems: 'center',
            animation: 'marquee-scroll 30s linear infinite',
            whiteSpace: 'nowrap',
            paddingRight: 64,
          }}
        >
          {allLogos.map((name, i) => (
            <div
              key={`${name}-${i}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                flexShrink: 0,
              }}
            >
              <svg width={32} height={32} viewBox="0 0 32 32" fill="none" opacity={0.35}>
                <path
                  d="M16 2L28 9V23L16 30L4 23V9L16 2Z"
                  stroke="#1e4d8c"
                  strokeWidth="1"
                  fill="none"
                />
                <circle cx="16" cy="16" r="5" stroke="#1e4d8c" strokeWidth="1" fill="none" />
              </svg>
              <span
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 13,
                  fontWeight: 400,
                  color: '#5c544a',
                  letterSpacing: '0.02em',
                }}
              >
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
