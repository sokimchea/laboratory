export default function MineralMap() {
  const stats = [
    { number: '15+', label: 'Mineral Types' },
    { number: '2012', label: 'Established' },
    { number: 'ISO 17025', label: 'Certified' },
    { number: '48h', label: 'Turnaround' },
  ];

  return (
    <section
      className="section-padding"
      style={{
        background: '#f5f1eb',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        className="mineral-map-grid"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 60,
          alignItems: 'start',
        }}
      >
        {/* Left column - Real mineral resources map */}
        <div>
          <div
            style={{
              borderRadius: 8,
              overflow: 'hidden',
              boxShadow: '0 8px 40px rgba(0, 0, 0, 0.08)',
              border: '1px solid rgba(30, 77, 140, 0.08)',
              background: '#fff',
            }}
          >
            <img
              src="/images/1_Mineral_Resources_Map_Ministry_of.png"
              alt="Mineral Resources Map of Cambodia - Official Ministry of Mines and Energy"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </div>
          <p
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 11,
              fontWeight: 400,
              color: '#8a7e72',
              marginTop: 12,
              fontStyle: 'italic',
            }}
          >
            Source: Ministry of Mines and Energy Cambodia
          </p>
        </div>

        {/* Right column */}
        <div>
          <span
            className="section-label"
            style={{ color: '#1e4d8c', letterSpacing: '0.1em', fontWeight: 500 }}
          >
            EXPLORATION DATA
          </span>
          <h2
            className="section-headline"
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              color: '#2a2520',
              marginTop: 8,
            }}
          >
            Cambodia&apos;s Mineral Wealth
          </h2>
          <p
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 15,
              fontWeight: 300,
              lineHeight: 1.65,
              color: '#3d3832',
              marginTop: 16,
            }}
          >
            From gold and base metals in the north to industrial minerals in the
            central plains, Cambodia&apos;s geological diversity demands precise,
            localized analytical capability.
          </p>

          {/* Stats grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              marginTop: 32,
            }}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: 20,
                  background: '#ebe6dd',
                  borderRadius: 8,
                  borderLeft: '3px solid #1e4d8c',
                }}
              >
                <span
                  style={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: 'clamp(24px, 3vw, 32px)',
                    color: '#1e4d8c',
                    display: 'block',
                    lineHeight: 1.2,
                  }}
                >
                  {stat.number}
                </span>
                <span
                  style={{
                    fontFamily: '"Geologica", sans-serif',
                    fontSize: 11,
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#5c544a',
                    marginTop: 6,
                    display: 'block',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Key mineral types */}
          <div style={{ marginTop: 32 }}>
            <span
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 11,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#8a7e72',
                display: 'block',
                marginBottom: 12,
              }}
            >
              Key Deposits
            </span>
            {[
              { name: 'Gold & Silver', loc: 'Mondulkiri, Kratie, Ratanakiri' },
              { name: 'Base Metals (Cu, Pb, Zn)', loc: 'Kampong Thom, Preah Vihear' },
              { name: 'Iron Ore & Bauxite', loc: 'Kampong Speu, Kampot' },
              { name: 'Industrial Minerals', loc: 'Central Plains, Siem Reap' },
            ].map((item) => (
              <div
                key={item.name}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid #d6cfc5',
                }}
              >
                <span
                  style={{
                    fontFamily: '"Geologica", sans-serif',
                    fontSize: 13,
                    fontWeight: 500,
                    color: '#2a2520',
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    fontFamily: '"Geologica", sans-serif',
                    fontSize: 12,
                    fontWeight: 300,
                    color: '#8a7e72',
                  }}
                >
                  {item.loc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
