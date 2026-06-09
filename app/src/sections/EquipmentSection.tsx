export default function EquipmentSection() {
  const equipment = [
    {
      name: 'XRF Spectrometer',
      image: '/images/img-1.jpg',
      specs: [
        { label: 'Elements', value: '25 major + trace' },
        { label: 'Detection', value: '0.001%' },
        { label: 'Standard', value: 'GB/T 14506' },
      ],
    },
    {
      name: 'Flame AAS',
      image: '/images/img-2.jpg',
      specs: [
        { label: 'Elements', value: 'Au, Ag, Cu, Pb, Zn' },
        { label: 'Detection', value: '0.01-0.1 ppm' },
        { label: 'Method', value: 'GXDK 3111-2018' },
      ],
    },
    {
      name: 'ICP-OES',
      image: '/images/img-3.jpg',
      specs: [
        { label: 'Elements', value: '15+ simultaneous' },
        { label: 'Detection', value: '0.1 ppb' },
        { label: 'Standard', value: 'DZG 20.01' },
      ],
    },
    {
      name: 'Atomic Fluorescence',
      image: '/images/img-4.jpg',
      specs: [
        { label: 'Elements', value: 'As, Sb, Bi, Hg, Se' },
        { label: 'Detection', value: '0.01 ppb' },
        { label: 'Method', value: 'GB/T 22105' },
      ],
    },
    {
      name: 'UV-Vis Spectrophotometer',
      image: '/images/img-3.jpg',
      specs: [
        { label: 'Range', value: '190-1100 nm' },
        { label: 'Bandwidth', value: '1.8 nm' },
        { label: 'Applications', value: 'P, SiO2, CN-' },
      ],
    },
    {
      name: 'Auto-Titration System',
      image: '/images/img-1.jpg',
      specs: [
        { label: 'Types', value: 'Potentiometric + Vol' },
        { label: 'Precision', value: '+/- 0.1%' },
        { label: 'Standards', value: 'ISO 8655' },
      ],
    },
  ];

  return (
    <section
      id="expertise"
      className="section-padding"
      style={{
        background: '#e6dfd4',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      {/* Top slab header */}
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 0 48px',
          marginBottom: 48,
        }}
        className="slab-chamfer"
      >
        <span
          className="section-label"
          style={{ color: '#1e4d8c', letterSpacing: '0.1em' }}
        >
          LABORATORY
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
          Instrumentation
        </h2>
        <p
          style={{
            fontFamily: '"Geologica", sans-serif',
            fontSize: 16,
            fontWeight: 300,
            color: '#5c544a',
            marginTop: 12,
            maxWidth: 500,
          }}
        >
          State-of-the-art analytical instruments for precise mineral and geochemical analysis.
        </p>
      </div>

      {/* Video showcase */}
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto 48px',
          borderRadius: 6,
          overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0, 0, 0, 0.1)',
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            width: '100%',
            height: 320,
            objectFit: 'cover',
            display: 'block',
          }}
        >
          <source src="/videos/vid-1.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Equipment grid */}
      <div
        className="equipment-grid"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 24,
        }}
      >
        {equipment.map((item) => (
          <div
            key={item.name}
            style={{
              background: '#e6dfd4',
              borderRadius: 6,
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(30, 77, 140, 0.05)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(30, 77, 140, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(30, 77, 140, 0.05)';
            }}
          >
            {/* Equipment image */}
            <div style={{ position: 'relative', height: 160, overflow: 'hidden' }}>
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 60,
                  background: 'linear-gradient(transparent, rgba(230, 223, 212, 1))',
                }}
              />
            </div>

            {/* Content */}
            <div style={{ padding: '0 24px 24px' }}>
              <h3
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 20,
                  fontWeight: 400,
                  lineHeight: 1.3,
                  color: '#2a2520',
                  marginBottom: 12,
                }}
              >
                {item.name}
              </h3>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                {item.specs.map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1.2fr',
                      gap: 8,
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: '"Geologica", sans-serif',
                        fontSize: 12,
                        fontWeight: 400,
                        fontVariantNumeric: 'tabular-nums',
                        letterSpacing: '0.02em',
                        color: '#8a7e72',
                      }}
                    >
                      {spec.label}
                    </span>
                    <span
                      style={{
                        fontFamily: '"Geologica", sans-serif',
                        fontSize: 12,
                        fontWeight: 500,
                        fontVariantNumeric: 'tabular-nums',
                        letterSpacing: '0.02em',
                        color: '#1e4d8c',
                        textAlign: 'right',
                      }}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
