export default function Footer() {
  const columns = [
    {
      title: '',
      isBrand: true,
      description:
        'National Geological Laboratory of Cambodia. ISO 17025 certified mineral analysis and geochemistry services.',
    },
    {
      title: 'Services',
      links: ['Precious Metals', 'Base Metals', 'Water Analysis', 'Soil Testing', 'Environmental'],
    },
    {
      title: 'Methods',
      links: ['XRF Analysis', 'AAS', 'ICP-OES', 'Classical Methods', 'Fire Assay'],
    },
    {
      title: 'Company',
      links: ['About', 'Accreditation', 'Careers', 'Contact'],
    },
  ];

  return (
    <footer
      style={{
        background: '#1a2b4a',
        padding: '80px 24px 48px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        className="footer-grid"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: 48,
        }}
      >
        {/* Column 1 - Brand */}
        <div>
          <span
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 22,
              fontWeight: 400,
              color: '#e8a317',
              letterSpacing: '0.04em',
            }}
          >
            TERRACORE
          </span>
          <p
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 13,
              fontWeight: 300,
              color: 'rgba(240, 235, 227, 0.5)',
              marginTop: 12,
              maxWidth: 280,
              lineHeight: 1.6,
            }}
          >
            {columns[0].description}
          </p>
          <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
            <span
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 10,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#1e4d8c',
                background: 'rgba(59, 125, 216, 0.15)',
                padding: '4px 10px',
                borderRadius: 3,
              }}
            >
              ISO 17025
            </span>
            <span
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 10,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#2d8a4e',
                background: 'rgba(45, 138, 78, 0.15)',
                padding: '4px 10px',
                borderRadius: 3,
              }}
            >
              ISO 9001
            </span>
          </div>
        </div>

        {/* Columns 2-4 - Links */}
        {columns.slice(1).map((col) => (
          <div key={col.title}>
            <h4
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#e8a317',
                marginBottom: 16,
              }}
            >
              {col.title}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {col.links?.map((link) => (
                <li key={link} style={{ lineHeight: 2.2 }}>
                  <a
                    href="#"
                    style={{
                      fontFamily: '"Geologica", sans-serif',
                      fontSize: 12,
                      fontWeight: 300,
                      color: 'rgba(240, 235, 227, 0.5)',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#f0ebe3')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240, 235, 227, 0.5)')}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div
        style={{
          maxWidth: 1200,
          margin: '48px auto 0',
          borderTop: '1px solid rgba(59, 125, 216, 0.15)',
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <span
          style={{
            fontFamily: '"Geologica", sans-serif',
            fontSize: 11,
            color: 'rgba(240, 235, 227, 0.35)',
          }}
        >
          2025 TerraCore Analytics. All rights reserved.
        </span>
        <span
          style={{
            fontFamily: '"Geologica", sans-serif',
            fontSize: 11,
            color: 'rgba(240, 235, 227, 0.35)',
          }}
        >
          Ministry of Mines and Energy Cambodia
        </span>
      </div>
    </footer>
  );
}
