import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SmoothScroll from './components/SmoothScroll';
import Nav  from './components/Nav';
import HeroSpline from './components/HeroSpline';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Contact from './components/Contact';
import CustomCursor from './components/ui/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

const GrainOverlay = () => (
  <div style={{
    position: 'fixed', inset: 0, zIndex: 9999,
    pointerEvents: 'none', opacity: 0.042,
    mixBlendMode: 'overlay',
  }}>
    <svg width="100%" height="100%">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.68"
          numOctaves="4" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)"/>
    </svg>
  </div>
);

const GsapSectionTransition = ({ children }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    
    // Smooth scrubbed entry using GSAP
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'top 15%', 
      scrub: 1.5,
      animation: gsap.fromTo(el,
        { 
          opacity: 0, 
          y: 200, 
          scale: 0.92, 
          filter: 'blur(8px)',
          rotateX: 6 
        },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          filter: 'blur(0px)',
          rotateX: 0, 
          ease: 'power2.out',
          transformOrigin: 'top center'
        }
      )
    });

    return () => st.kill();
  }, []);

  return (
    <div ref={containerRef} style={{ perspective: '1200px', width: '100vw', overflow: 'hidden' }}>
      {children}
    </div>
  );
};

export default function App() {
  return (
    <SmoothScroll>
      {/* Hide native cursor globally */}
      <style>{`* { cursor: none !important; }`}</style>
      <CustomCursor />
      <GrainOverlay />
      <Nav />
      <main>
        <HeroSpline />
        <GsapSectionTransition><Services /></GsapSectionTransition>
        <GsapSectionTransition><Skills /></GsapSectionTransition>
        <Projects />
        <GsapSectionTransition><Certifications /></GsapSectionTransition>
        <GsapSectionTransition><Experience /></GsapSectionTransition>
        <GsapSectionTransition><Contact /></GsapSectionTransition>
      </main>
    </SmoothScroll>
  );
}

