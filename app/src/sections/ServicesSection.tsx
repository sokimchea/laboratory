export default function ServicesSection() {
  const services = [
    {
      number: '01',
      title: 'Precious Metals Analysis',
      description:
        'Gold and silver determination in ores, concentrates, and geological samples. Fire assay, AAS, and ICP-OES methods with detection limits down to ppb levels.',
      tags: ['AAS', 'ICP-OES', 'FIRE ASSAY'],
    },
    {
      number: '02',
      title: 'Base Metal Ores',
      description:
        'Copper, lead, zinc, nickel, and cobalt analysis by XRF, AAS, and titration. Full compositional reporting for exploration and grade control.',
      tags: ['XRF', 'AAS', 'TITRATION'],
    },
    {
      number: '03',
      title: 'Water & Environmental Geochemistry',
      description:
        'Groundwater, surface water, and soil analysis for environmental compliance and baseline studies. pH, conductivity, turbidity, COD, and trace elements.',
      tags: ['ICP-OES', 'AFS', 'SPECTROPHOTOMETRY'],
    },
  ];

  return (
    <section
      id="services"
      style={{
        background: '#f5f1eb',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div
        className="services-grid"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: 80,
        }}
      >
        {/* Left column - sticky */}
        <div
          className="services-sticky"
          style={{
            position: 'sticky',
            top: 120,
            alignSelf: 'start',
          }}
        >
          <span
            className="section-label"
            style={{ color: '#1e4d8c', letterSpacing: '0.1em', fontWeight: 500 }}
          >
            ANALYSIS SERVICES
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
              marginTop: 8,
            }}
          >
            Comprehensive Mineral Testing
          </h2>
          <p
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 16,
              fontWeight: 300,
              lineHeight: 1.65,
              color: '#3d3832',
              marginTop: 16,
              maxWidth: 340,
            }}
          >
            From precious metals to base metal ores, our geochemistry laboratory delivers accurate, internationally recognized results using XRF, AAS, ICP-OES, and classical wet chemistry methods.
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 12,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#f5f1eb',
              background: 'linear-gradient(90deg, #1e4d8c, #2d8a4e)',
              border: 'none',
              padding: '14px 32px',
              borderRadius: 3,
              cursor: 'pointer',
              marginTop: 24,
              display: 'inline-block',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 16px rgba(30, 77, 140, 0.25)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(30, 77, 140, 0.35)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(30, 77, 140, 0.25)';
            }}
          >
            REQUEST ANALYSIS
          </button>
        </div>

        {/* Right column - service cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {services.map((service) => (
            <div
              key={service.number}
              style={{
                background: '#ebe6dd',
                borderLeft: '3px solid #1e4d8c',
                padding: 32,
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: 24,
                borderRadius: '0 4px 4px 0',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(4px)';
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(30, 77, 140, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = 'none';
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
                {service.number}
              </span>
              <div>
                <h3
                  style={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: 24,
                    fontWeight: 400,
                    lineHeight: 1.3,
                    letterSpacing: '-0.01em',
                    color: '#2a2520',
                  }}
                >
                  {service.title}
                </h3>
                <p
                  style={{
                    fontFamily: '"Geologica", sans-serif',
                    fontSize: 14,
                    fontWeight: 300,
                    lineHeight: 1.6,
                    color: '#3d3832',
                    marginTop: 8,
                  }}
                >
                  {service.description}
                </p>
                <div style={{ marginTop: 10 }}>
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: 'rgba(30, 77, 140, 0.08)',
                        color: '#1e4d8c',
                        fontFamily: '"Geologica", sans-serif',
                        fontSize: 10,
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        padding: '4px 12px',
                        borderRadius: 3,
                        display: 'inline-block',
                        marginRight: 6,
                        marginTop: 4,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
