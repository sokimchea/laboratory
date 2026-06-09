import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gsap from 'gsap';

import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import ClientLogos from './sections/ClientLogos';
import ServicesSection from './sections/ServicesSection';
import AnalysisCarousel from './sections/AnalysisCarousel';
import EquipmentSection from './sections/EquipmentSection';
import MineralMap from './sections/MineralMap';
import ProcessSection from './sections/ProcessSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08 });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      <Navigation onNavClick={handleNavClick} />
      <HeroSection />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <ClientLogos />
        <ServicesSection />
        <AnalysisCarousel />
        <EquipmentSection />
        <MineralMap />
        <ProcessSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}
