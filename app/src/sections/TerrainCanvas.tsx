import { useEffect, useRef } from 'react';
import {
  initTerrain,
  destroyTerrain,
  resize,
  handleCanvasClick,
  setDensity,
  setVeinScale,
  setGrowthSpeed,
  setPaletteByIndex,
} from '../terrainEngine';

export default function TerrainCanvas() {
  const canvasARef = useRef<HTMLCanvasElement>(null);
  const canvasBRef = useRef<HTMLCanvasElement>(null);
  const densityRef = useRef<HTMLSpanElement>(null);
  const veinRef = useRef<HTMLSpanElement>(null);
  const speedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ca = canvasARef.current;
    const cb = canvasBRef.current;
    if (!ca || !cb) return;

    initTerrain(ca, cb);

    const handleResize = () => resize();
    window.addEventListener('resize', handleResize);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '4') {
        setPaletteByIndex(parseInt(e.key) - 1);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      destroyTerrain();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleCanvasPointer = (e: React.MouseEvent<HTMLCanvasElement>) => {
    handleCanvasClick(e.clientX, e.clientY);
  };

  const updateDensity = (val: number) => {
    setDensity(val);
    if (densityRef.current) densityRef.current.textContent = String(val);
  };

  const updateVein = (val: number) => {
    setVeinScale(val);
    if (veinRef.current) veinRef.current.textContent = String(val);
  };

  const updateSpeed = (val: number) => {
    setGrowthSpeed(val);
    if (speedRef.current) speedRef.current.textContent = String(val);
  };

  const sliderRowStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: '"Geologica", sans-serif',
    fontSize: 11,
    fontWeight: 400,
    color: 'rgba(240, 235, 227, 0.6)',
    letterSpacing: '0.04em',
  };

  const valueStyle: React.CSSProperties = {
    fontFamily: '"Geologica", sans-serif',
    fontSize: 12,
    fontWeight: 500,
    color: '#e8a317',
    fontVariantNumeric: 'tabular-nums',
    letterSpacing: '0.02em',
  };

  const textShadowHeavy = '0 2px 20px rgba(0, 0, 0, 0.9), 0 0 60px rgba(0, 0, 0, 0.6), 0 0 120px rgba(0, 0, 0, 0.4)';

  return (
    <>
      {/* Growth state canvas (invisible) */}
      <canvas
        ref={canvasARef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0,
          zIndex: 0,
        }}
      />
      {/* Display canvas (visible) */}
      <canvas
        ref={canvasBRef}
        onClick={handleCanvasPointer}
        role="img"
        aria-label="Interactive mineral terrain visualization. Click to seed growth. Use sliders to adjust parameters."
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {/* Hero content overlay */}
      <section
        id="hero"
        className="hero-grid"
        style={{
          position: 'relative',
          zIndex: 1,
          height: '100vh',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          maxWidth: 1200,
          margin: '0 auto',
          alignContent: 'end',
          padding: '0 24px 80px',
          pointerEvents: 'none',
        }}
      >
        {/* Left column - text */}
        <div style={{ pointerEvents: 'auto' }}>
          <span
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 12,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#e8a317',
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.8)',
              display: 'block',
              marginBottom: 12,
            }}
          >
            GEOCHEMISTRY LABORATORY
          </span>
          <h1
            className="hero-headline"
            style={{
              fontFamily: '"DM Serif Display", serif',
              fontSize: 'clamp(36px, 6vw, 68px)',
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#ffffff',
              textShadow: textShadowHeavy,
              margin: 0,
            }}
          >
            Where Minerals
            <br />
            Tell Their Story
          </h1>
          <p
            className="hero-body"
            style={{
              fontFamily: '"Geologica", sans-serif',
              fontSize: 'clamp(14px, 2vw, 17px)',
              fontWeight: 400,
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.85)',
              maxWidth: 460,
              marginTop: 20,
              textShadow: '0 2px 16px rgba(0, 0, 0, 0.9), 0 0 40px rgba(0, 0, 0, 0.6)',
            }}
          >
            ISO-certified mineral analysis and geochemical testing services serving Cambodia&apos;s mining and exploration industry since 2012.
          </p>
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
              letterSpacing: '0.12em',
              color: '#ffffff',
              background: 'linear-gradient(90deg, #1e4d8c, #2d8a4e)',
              border: 'none',
              padding: '14px 36px',
              borderRadius: 3,
              cursor: 'pointer',
              marginTop: 32,
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 20px rgba(30, 77, 140, 0.4)',
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.3)',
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
            VIEW SERVICES
          </button>
        </div>

        {/* Right column - control panel */}
        <div
          className="hero-control-panel"
          style={{
            pointerEvents: 'auto',
            alignSelf: 'end',
            justifySelf: 'end',
          }}
        >
          <div
            style={{
              background: 'rgba(26, 43, 74, 0.75)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(59, 125, 216, 0.2)',
              borderRadius: 6,
              padding: 28,
              maxWidth: 280,
              boxShadow: '0 8px 40px rgba(0, 0, 0, 0.3)',
            }}
          >
            <span
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 11,
                fontWeight: 500,
                textTransform: 'uppercase',
                color: '#e8a317',
                letterSpacing: '0.1em',
                display: 'block',
                marginBottom: 20,
              }}
            >
              Terrain Parameters
            </span>

            {/* Slider 1 - Density */}
            <div style={sliderRowStyle}>
              <span style={labelStyle}>Deposition Density</span>
              <span ref={densityRef} style={valueStyle}>75</span>
            </div>
            <input
              type="range"
              className="terrain-slider"
              min={0}
              max={100}
              defaultValue={75}
              onInput={(e) => updateDensity(parseInt((e.target as HTMLInputElement).value))}
            />

            {/* Slider 2 - Vein Scale */}
            <div style={sliderRowStyle}>
              <span style={labelStyle}>Vein Scale</span>
              <span ref={veinRef} style={valueStyle}>150</span>
            </div>
            <input
              type="range"
              className="terrain-slider"
              min={10}
              max={300}
              defaultValue={150}
              onInput={(e) => updateVein(parseInt((e.target as HTMLInputElement).value))}
            />

            {/* Slider 3 - Growth Speed */}
            <div style={sliderRowStyle}>
              <span style={labelStyle}>Formation Speed</span>
              <span ref={speedRef} style={valueStyle}>20</span>
            </div>
            <input
              type="range"
              className="terrain-slider"
              min={1}
              max={50}
              defaultValue={20}
              onInput={(e) => updateSpeed(parseInt((e.target as HTMLInputElement).value))}
            />

            <p
              style={{
                fontFamily: '"Geologica", sans-serif',
                fontSize: 10,
                fontWeight: 400,
                color: 'rgba(240, 235, 227, 0.35)',
                marginTop: 16,
                lineHeight: 1.5,
              }}
            >
              Click anywhere to seed mineral growth
              <br />
              Press 1:Blue 2:Gold 3:Green 4:Neutral
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
