import { useRef } from 'react';

const reports = [
  { title: 'GOLD ORE', element: 'Au', method: 'Fire Assay / AAS', color: '#c46a30' },
  { title: 'SILVER CONC', element: 'Ag', method: 'AAS / ICP-OES', color: '#8a7e72' },
  { title: 'COPPER ORE', element: 'Cu', method: 'XRF / Titration', color: '#c46a30' },
  { title: 'LEAD-ZINC', element: 'Pb-Zn', method: 'AAS / ICP-OES', color: '#5c544a' },
  { title: 'LATERITE', element: 'Ni', method: 'XRF / AAS', color: '#2d8a4e' },
  { title: 'IRON ORE', element: 'Fe', method: 'XRF / Titration', color: '#8b4513' },
  { title: 'WATER', element: 'As', method: 'AFS / ICP-OES', color: '#1e4d8c' },
  { title: 'SOIL', element: 'Hg', method: 'AFS / AAS', color: '#3d3832' },
];

export default function AnalysisCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  return (
    <section
      id="reports"
      style={{
        background: '#f0ebe3',
        padding: '80px 0',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: 40,
        }}
      >
        <div>
          <span
            className="section-label"
            style={{ color: '#1e4d8c', letterSpacing: '0.1em', fontWeight: 500 }}
          >
            FEATURED REPORTS
          </span>
          <h2
            className="section-headline"
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              color: '#2a2520',
              margin: '8px 0 0',
            }}
          >
            Analysis in Motion
          </h2>
        </div>
        {/* Arrow buttons */}
        <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
          <button
            onClick={() => scroll(-1)}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '1px solid #d6cfc5',
              background: '#f5f1eb',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#1e4d8c';
              e.currentTarget.style.borderColor = '#1e4d8c';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#f5f1eb';
              e.currentTarget.style.borderColor = '#d6cfc5';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5c544a" strokeWidth="2" strokeLinecap="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => scroll(1)}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '1px solid #d6cfc5',
              background: '#f5f1eb',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#1e4d8c';
              e.currentTarget.style.borderColor = '#1e4d8c';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#f5f1eb';
              e.currentTarget.style.borderColor = '#d6cfc5';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5c544a" strokeWidth="2" strokeLinecap="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal scroll container with CSS scroll-snap */}
      <div
        ref={scrollRef}
        style={{
          display: 'flex',
          gap: 20,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollPaddingLeft: 24,
          scrollBehavior: 'smooth',
          padding: '0 24px',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {/* Left spacer for padding */}
        <div style={{ flexShrink: 0, width: 'calc((100vw - 1200px) / 2)', minWidth: 0 }} />

        {reports.map((report, i) => (
          <div
            key={report.title}
            style={{
              flexShrink: 0,
              width: 280,
              scrollSnapAlign: 'start',
              background: '#e6dfd4',
              borderRadius: 10,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: 340,
              border: '1px solid rgba(0,0,0,0.04)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'default',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.04)';
            }}
          >
            {/* Top */}
            <div>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 10,
                  background: `${report.color}12`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 20,
                  fontSize: 20,
                }}
              >
                <ElementIcon index={i} color={report.color} />
              </div>
              <span
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#2a2520',
                  display: 'block',
                }}
              >
                {report.title}
              </span>
              <span
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 11,
                  fontWeight: 400,
                  color: '#8a7e72',
                  marginTop: 6,
                  display: 'block',
                  letterSpacing: '0.03em',
                }}
              >
                {report.method}
              </span>
            </div>

            {/* Bottom */}
            <div>
              <div
                style={{
                  width: 32,
                  height: 2,
                  background: report.color,
                  borderRadius: 1,
                  opacity: 0.5,
                  marginBottom: 14,
                }}
              />
              <span
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 52,
                  fontWeight: 300,
                  color: report.color,
                  display: 'block',
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                }}
              >
                {report.element}
              </span>
              <span
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 10,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#8a7e72',
                  marginTop: 8,
                  display: 'block',
                }}
              >
                Element
              </span>
            </div>
          </div>
        ))}

        {/* Right spacer */}
        <div style={{ flexShrink: 0, width: 24, minWidth: 24 }} />
      </div>

      {/* Hide scrollbar */}
      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}

function ElementIcon({ index, color }: { index: number; color: string }) {
  const icons = [
    // Gold - circle with dot
    <svg key="0" width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke={color} strokeWidth="1.5"/><circle cx="12" cy="12" r="3" fill={color}/></svg>,
    // Silver - triangle
    <svg key="1" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 5L19 19H5L12 5Z" stroke={color} strokeWidth="1.5"/></svg>,
    // Copper - diamond
    <svg key="2" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 4L20 12L12 20L4 12L12 4Z" stroke={color} strokeWidth="1.5"/></svg>,
    // Lead-Zinc - hex
    <svg key="3" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3L20.66 8V16L12 21L3.34 16V8L12 3Z" stroke={color} strokeWidth="1.5"/></svg>,
    // Laterite - star
    <svg key="4" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2L14.5 9.5H22L16 14L18.5 22L12 17L5.5 22L8 14L2 9.5H9.5L12 2Z" stroke={color} strokeWidth="1.5"/></svg>,
    // Iron - square
    <svg key="5" width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" stroke={color} strokeWidth="1.5"/></svg>,
    // Water - drop
    <svg key="6" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 3C12 3 7 10 7 15C7 18.3 9.2 21 12 21C14.8 21 17 18.3 17 15C17 10 12 3 12 3Z" stroke={color} strokeWidth="1.5"/></svg>,
    // Soil - leaf
    <svg key="7" width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 22C12 22 6 18 6 12C6 7 9 4 12 2C15 4 18 7 18 12C18 18 12 22 12 22Z" stroke={color} strokeWidth="1.5"/><path d="M12 8V18" stroke={color} strokeWidth="1"/></svg>,
  ];
  return icons[index] || null;
}
