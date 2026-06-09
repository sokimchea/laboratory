import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      number: '01',
      title: 'Sample Receipt',
      description: 'Secure chain-of-custody from field to laboratory. Barcode tracking from arrival.',
      icon: 'receipt',
      gradient: 'linear-gradient(135deg, #1e4d8c, #2d6bc4)',
    },
    {
      number: '02',
      title: 'Preparation',
      description: 'Crushing, grinding, splitting per DZ/T 0130. Homogenization and subsampling.',
      icon: 'prep',
      gradient: 'linear-gradient(135deg, #2d8a4e, #3cb371)',
    },
    {
      number: '03',
      title: 'Analysis',
      description: 'Multi-method instrumental determination. XRF, AAS, ICP-OES, AFS, and titration.',
      icon: 'analysis',
      gradient: 'linear-gradient(135deg, #c46a30, #e8a317)',
    },
    {
      number: '04',
      title: 'Reporting',
      description: 'Digital report with QC charts, statistical analysis, and ISO certification.',
      icon: 'report',
      gradient: 'linear-gradient(135deg, #8b4513, #c46a30)',
    },
  ];

  useEffect(() => {
    if (!sectionRef.current || !stepsRef.current) return;

    const stepCards = stepsRef.current.querySelectorAll('.process-card');
    const connectingLine = stepsRef.current.querySelector('.connecting-line') as HTMLElement;

    // Animate steps on scroll
    stepCards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: i * 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // Animate connecting line
    if (connectingLine) {
      gsap.fromTo(
        connectingLine,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding"
      style={{
        background: 'linear-gradient(180deg, #f0ebe3 0%, #e8e2d8 100%)',
        padding: '120px 24px',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      {/* Decorative background elements */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(30, 77, 140, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -80,
          left: -80,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(232, 163, 23, 0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span
            className="section-label"
            style={{ color: '#1e4d8c', letterSpacing: '0.1em', fontWeight: 500 }}
          >
            ANALYSIS WORKFLOW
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
            From Sample to Report
          </h2>
          <p
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 15,
              fontWeight: 300,
              color: '#5c544a',
              marginTop: 12,
              maxWidth: 500,
              marginInline: 'auto',
            }}
          >
            A rigorous four-stage process ensuring accuracy, traceability, and international compliance at every step.
          </p>
        </div>

        {/* Process steps with animated connecting line */}
        <div
          ref={stepsRef}
          className="process-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24,
            position: 'relative',
          }}
        >
          {/* Animated connecting line */}
          <div
            className="connecting-line"
            style={{
              position: 'absolute',
              top: 48,
              left: '12.5%',
              right: '12.5%',
              height: 3,
              background: 'linear-gradient(90deg, #1e4d8c, #2d8a4e, #e8a317, #c46a30)',
              borderRadius: 2,
              zIndex: 0,
              transformOrigin: 'left center',
            }}
          />

          {steps.map((step) => (
            <div
              key={step.number}
              className="process-card"
              style={{
                textAlign: 'center',
                padding: '24px 16px',
                position: 'relative',
                zIndex: 1,
                opacity: 0,
              }}
            >
              {/* Icon circle */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: step.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  boxShadow: '0 6px 24px rgba(0, 0, 0, 0.15)',
                  position: 'relative',
                }}
              >
                <StepIcon type={step.icon} />
                {/* Step number badge */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: -4,
                    right: -4,
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: '#2a2520',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: '"Geologica", sans-serif',
                    fontSize: 10,
                    fontWeight: 600,
                    color: '#f0ebe3',
                    border: '2px solid #f0ebe3',
                  }}
                >
                  {step.number}
                </div>
              </div>

              <h3
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 17,
                  fontWeight: 600,
                  color: '#2a2520',
                  marginTop: 20,
                  letterSpacing: '0.01em',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: '"Geologica", sans-serif',
                  fontSize: 13,
                  fontWeight: 300,
                  color: '#5c544a',
                  marginTop: 10,
                  lineHeight: 1.6,
                }}
              >
                {step.description}
              </p>

              {/* Bottom accent line */}
              <div
                style={{
                  width: 32,
                  height: 2,
                  background: step.gradient,
                  margin: '16px auto 0',
                  borderRadius: 1,
                }}
              />
            </div>
          ))}
        </div>

        {/* Second video showcase */}
        <div
          style={{
            marginTop: 80,
            borderRadius: 8,
            overflow: 'hidden',
            boxShadow: '0 12px 48px rgba(0, 0, 0, 0.1)',
            position: 'relative',
          }}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              height: 280,
              objectFit: 'cover',
              display: 'block',
            }}
          >
            <source src="/videos/vid-2.mp4" type="video/mp4" />
          </video>
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '40px 32px 24px',
              background: 'linear-gradient(transparent, rgba(26, 43, 74, 0.85))',
            }}
          >
            <span
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 11,
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#e8a317',
              }}
            >
              PRECISION AT WORK
            </span>
            <p
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 14,
                fontWeight: 300,
                color: 'rgba(240, 235, 227, 0.8)',
                marginTop: 8,
                maxWidth: 400,
              }}
            >
              Crystalline precipitation reactions observed under controlled laboratory conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepIcon({ type }: { type: string }) {
  const color = '#ffffff';
  const size = 28;

  switch (type) {
    case 'receipt':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M9 12h6M9 16h4" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'prep':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 3L4 9v12h16V9L12 3z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 8v5M9 11h6" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'analysis':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
          <path d="M12 7v5l3 3" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2" fill={color} />
        </svg>
      );
    case 'report':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 2v6h6" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 15h6M9 11h3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
