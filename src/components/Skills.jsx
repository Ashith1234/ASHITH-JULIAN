import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pipelineStages = [
  {
    id: '01',
    title: 'THE KERNEL',
    subtitle: 'Foundation',
    concept: 'This is where the system starts.',
    tags: ['Linux Administration (RHCSA)', 'Kernel Logic', 'Networking Protocols (TCP/IP)'],
    themeColor: '#333333',
    accentColor: '#ffffff',
    mangaStyle: {
      background: '#080808',
      border: '3px solid #333',
    },
    detail: (
      <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', opacity: 0.15, pointerEvents: 'none' }}>
        <div style={{ fontFamily: 'JetBrains Mono', fontSize: '10rem', lineHeight: 0.8, letterSpacing: '-0.1em' }}>[AJ-01]</div>
        <div style={{ border: '2px solid white', height: '40px', width: '200px', marginTop: '10px', display: 'flex', gap: '5px', padding: '5px' }}>
          <div style={{ flex: 1, background: 'white' }} /><div style={{ flex: 1, border: '1px solid white' }} /><div style={{ flex: 1, background: 'white' }} />
        </div>
      </div>
    )
  },
  {
    id: '02',
    title: 'THE ORCHESTRATOR',
    subtitle: 'Containment',
    concept: 'How you manage the chaos.',
    tags: ['Kubernetes', 'Red Hat Container Spec.', 'Docker/Podman', 'OpenShift'],
    themeColor: 'var(--pastel-blue)', // #BEDBEE
    accentColor: 'var(--pastel-blue)',
    mangaStyle: {
      background: 'rgba(0,0,0,0.6)',
      border: '2px solid var(--pastel-blue)',
      boxShadow: '0 0 40px rgba(190, 219, 238, 0.1)',
    },
    detail: (
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.08, pointerEvents: 'none',
        background: 'repeating-linear-gradient(-45deg, transparent, transparent 10px, var(--pastel-blue) 10px, var(--pastel-blue) 12px)'
      }} />
    )
  },
  {
    id: '03',
    title: 'THE ENGINE',
    subtitle: 'Logic',
    concept: 'The code that drives the machine.',
    tags: ['Java Spring Boot', 'Python Automation', 'Microservices', 'DSA'],
    themeColor: 'var(--pastel-purple)', // #D1BEEE
    accentColor: 'var(--pastel-purple)',
    mangaStyle: {
      background: 'rgba(209, 190, 238, 0.05)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      border: '1px solid rgba(209, 190, 238, 0.4)',
    },
    detail: (
      <>
        {/* Violet Watercolor Wash */}
        <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle, rgba(209, 190, 238, 0.08) 0%, transparent 50%)', filter: 'blur(40px)', zIndex: -1, pointerEvents: 'none' }} />
        {/* Floating Code Symbols */}
        <div style={{ position: 'absolute', top: '10px', right: '20px', fontFamily: 'JetBrains Mono', fontSize: '6rem', color: 'var(--pastel-purple)', opacity: 0.1, pointerEvents: 'none' }}>
          {`{ }`}
        </div>
        <div style={{ position: 'absolute', bottom: '10px', left: '20px', fontFamily: 'JetBrains Mono', fontSize: '4rem', color: 'var(--pastel-sky)', opacity: 0.1, pointerEvents: 'none', fontStyle: 'italic' }}>
          {`f(x)`}
        </div>
      </>
    )
  },
  {
    id: '04',
    title: 'THE INTERFACE',
    subtitle: 'Experience',
    concept: 'Where the user meets the system.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Modern UI/UX'],
    themeColor: 'var(--pastel-green)', // #DBEEBE
    accentColor: 'var(--ghost)',
    mangaStyle: {
      background: 'rgba(255,255,255,0.02)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.15)',
      boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
    },
    detail: (
      <div style={{
        position: 'absolute', inset: '-10%', opacity: 0.12, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(var(--pastel-green) 1.5px, transparent 1.5px)',
        backgroundSize: '12px 12px',
        maskImage: 'linear-gradient(to bottom right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
        WebkitMaskImage: 'linear-gradient(to bottom right, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)'
      }} />
    )
  }
];

export default function Skills() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    const ctx = gsap.context(() => {
      // Master scroll timeline for the central "Ink Stroke"
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: isMobile ? 0.3 : 1.5,
        animation: gsap.fromTo(lineRef.current, 
          { scaleY: 0 }, 
          { 
            scaleY: 1, 
            ease: 'none', 
            transformOrigin: 'top center',
            force3D: true 
          }
        )
      });

      // Node popping animations with MatchMedia for Mobile tracking
      const nodes = gsap.utils.toArray('.pipeline-node');
      const mm = gsap.matchMedia();

      // Desktop Animation (Alternating Sides)
      mm.add("(min-width: 901px)", () => {
        nodes.forEach((node, i) => {
          const isLeft = i % 2 === 0;
          gsap.fromTo(node,
            { opacity: 0, x: isLeft ? -50 : 50, y: 30 },
            { 
              opacity: 1, x: 0, y: 0, ease: 'power2.out',
              scrollTrigger: {
                trigger: node,
                start: 'top 85%',
                end: 'top 55%',
                scrub: 1,
              }
            }
          );
        });
      });

      // Mobile Animation (Uniform subtle drift)
      mm.add("(max-width: 900px)", () => {
        nodes.forEach((node) => {
          gsap.fromTo(node,
            { opacity: 0, x: -20, y: 30 },
            { 
              opacity: 1, x: 0, y: 0, ease: 'power2.out',
              scrollTrigger: {
                trigger: node,
                start: 'top 90%',
                end: 'top 65%',
                scrub: 0.2, // Ultra snappy
              },
              force3D: true
            }
          );
        });
      });
    }, containerRef); // Scope correctly to the container

    // Clean up
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" style={{
      position: 'relative',
      padding: '8rem 0',
      background: 'var(--bg-void)',
      color: 'var(--ghost)',
      overflow: 'hidden'
    }}>
      
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', width: '100%', position: 'relative' }}>
        
        {/* Left Vertical fixed Text (ARSENAL) */}
        <div style={{
          width: '120px', flexShrink: 0,
          display: 'none', // Hidden on narrow mobile
          '@media(minWidth: 768px)': { display: 'block' }
        }} className="md:block hidden">
          <div style={{
            position: 'sticky',
            top: '50%', transform: 'translateY(-50%)',
            height: 'fit-content',
            display: 'flex', justifyContent: 'center'
          }}>
            <h2 style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
              fontFamily: 'Cinzel Decorative, serif',
              fontSize: 'clamp(5rem, 8vw, 7.5rem)',
              color: 'rgba(255,255,255,0.02)',
              WebkitTextStroke: '1px rgba(255,255,255,0.1)',
              letterSpacing: '0.1em',
              lineHeight: 1,
              margin: 0
            }}>
              THE ARSENAL
            </h2>
          </div>
        </div>

        {/* The Pipeline Container */}
        <div ref={containerRef} style={{
          flexGrow: 1, position: 'relative',
          paddingTop: '6rem', paddingBottom: '12rem',
          display: 'flex', flexDirection: 'column', gap: '8rem'
        }}>
          
          {/* Main Arsenal Center Header */}
          <div style={{ textAlign: 'center', marginBottom: '-2rem', position: 'relative', zIndex: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
              <div style={{ width: '40px', height: '1px', background: 'var(--pastel-blue)' }} />
              <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--pastel-blue)', textTransform: 'uppercase' }}>
                Technical Matrix
              </p>
              <div style={{ width: '40px', height: '1px', background: 'var(--pastel-blue)' }} />
            </div>
            <h2 style={{
              fontFamily: 'Cinzel Decorative, serif',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              color: 'var(--ghost)',
              lineHeight: 1.1,
              textShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}>
              The <span style={{ color: 'var(--pastel-blue)' }}>Arsenal</span>
            </h2>
          </div>

          {/* Base inactive core line */}
          <div style={{
            position: 'absolute', top: 0, bottom: 0, left: '50%',
            width: '4px', background: 'rgba(255,255,255,0.03)',
            transform: 'translateX(-50%)', zIndex: 0
          }} />

          {/* Animated active core line (The Ink Drop) */}
          <div ref={lineRef} style={{
            position: 'absolute', top: 0, bottom: 0, left: '50%',
            width: '4px', background: 'var(--ghost)',
            transform: 'translateX(-50%) scaleY(0)',
            transformOrigin: 'top center',
            boxShadow: '0 0 20px rgba(255,255,255,0.8)',
            zIndex: 5
          }} />

          {pipelineStages.map((stage, i) => {
            const isLeft = i % 2 === 0;

            return (
              <div key={stage.id} className="pipeline-node" style={{
                display: 'flex', width: '100%', alignItems: 'center', position: 'relative', zIndex: 10
              }}>
                
                {/* Connector point sitting on the very middle stroke */}
                <div className="connector-point" style={{
                  position: 'absolute', left: '50%', top: '50%',
                  width: '16px', height: '16px', background: '#080808',
                  border: `4px solid ${stage.accentColor || stage.themeColor}`,
                  borderRadius: '50%', transform: 'translate(-50%, -50%)',
                  boxShadow: `0 0 20px ${stage.accentColor || stage.themeColor}`,
                  zIndex: 20
                }} />

                {/* LEFT SIDE BLOCK */}
                <div className={!isLeft ? "mobile-hidden" : ""} style={{ width: '50%', paddingRight: isLeft ? 'clamp(2rem, 5vw, 4rem)' : 0, display: 'flex', justifyContent: 'flex-end', opacity: isLeft ? 1 : 0, pointerEvents: isLeft ? 'auto' : 'none' }}>
                  {isLeft && (
                    <div style={{
                      ...stage.mangaStyle,
                      padding: '3rem', borderRadius: '16px', width: '100%', maxWidth: '500px',
                      position: 'relative', overflow: 'hidden', textAlign: 'right'
                    }}>
                      {stage.detail}
                      <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: stage.themeColor, letterSpacing: '0.2em', marginBottom: '0.5rem' }}>
                        STAGE {stage.id} // {stage.subtitle}
                      </p>
                      <h3 style={{ fontFamily: 'Cinzel Decorative, serif', fontSize: '2.5rem', color: 'var(--ghost)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                        {stage.title}
                      </h3>
                      <p style={{ fontFamily: 'Shippori Mincho, serif', fontSize: '1rem', color: 'var(--ghost-dim)', marginBottom: '2rem', fontStyle: 'italic' }}>
                        {stage.concept}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'flex-end' }}>
                        {stage.tags.map(t => (
                          <span key={t} style={{
                            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem',
                            padding: '6px 12px', background: 'rgba(255,255,255,0.05)',
                            border: `1px solid rgba(255,255,255,0.1)`, borderRadius: '4px',
                            color: 'var(--ghost)'
                          }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT SIDE BLOCK */}
                <div className={isLeft ? "mobile-hidden" : ""} style={{ width: '50%', paddingLeft: !isLeft ? 'clamp(2rem, 5vw, 4rem)' : 0, display: 'flex', justifyContent: 'flex-start', opacity: !isLeft ? 1 : 0, pointerEvents: !isLeft ? 'auto' : 'none' }}>
                  {!isLeft && (
                    <div style={{
                      ...stage.mangaStyle,
                      padding: '3rem', borderRadius: '16px', width: '100%', maxWidth: '500px',
                      position: 'relative', overflow: 'hidden', textAlign: 'left'
                    }}>
                      {stage.detail}
                      <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem', color: stage.themeColor, letterSpacing: '0.2em', marginBottom: '0.5rem' }}>
                        STAGE {stage.id} // {stage.subtitle}
                      </p>
                      <h3 style={{ fontFamily: 'Cinzel Decorative, serif', fontSize: '2.5rem', color: 'var(--ghost)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                        {stage.title}
                      </h3>
                      <p style={{ fontFamily: 'Shippori Mincho, serif', fontSize: '1rem', color: 'var(--ghost-dim)', marginBottom: '2rem', fontStyle: 'italic' }}>
                        {stage.concept}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'flex-start' }}>
                        {stage.tags.map(t => (
                          <span key={t} style={{
                            fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem',
                            padding: '6px 12px', background: 'rgba(255,255,255,0.05)',
                            border: `1px solid rgba(255,255,255,0.1)`, borderRadius: '4px',
                            color: 'var(--ghost)'
                          }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            );
          })}

        </div>
      </div>
      
      {/* Mobile Override: Reset the layout bounds to stack vertically cleanly */}
      <style>{`
        @media (max-width: 900px) {
          .mobile-hidden { display: none !important; }
          .pipeline-node { 
            flex-direction: column !important; 
            gap: 2rem !important;
            padding-top: 3rem !important;
          }
          .pipeline-node > div:not(.mobile-hidden):not(.connector-point) { 
            width: 100% !important; 
            padding: 0 5vw !important; 
            text-align: center !important; 
            justify-content: center !important; 
          }
          .pipeline-node > div:not(.mobile-hidden):not(.connector-point) > div { 
            text-align: center !important; 
            justify-content: center !important; 
            margin: 0 auto !important;
          }
          /* Centered connector points */
          .pipeline-node > .connector-point {
            left: 50% !important; 
            top: 0 !important;
            transform: translate(-50%, -50%) !important;
          }
          /* Adjust inner tag wrappers to center align */
          .pipeline-node > div:not(.mobile-hidden):not(.connector-point) > div > div {
             justify-content: center !important;
          }
          /* Reduce card padding and title sizes for mobile */
          .pipeline-node > div:not(.mobile-hidden):not(.connector-point) > div {
             padding: 1.5rem !important;
             max-width: 90vw !important;
          }
          .pipeline-node h3 {
             font-size: 1.5rem !important;
             margin-bottom: 1rem !important;
          }
          .pipeline-node p {
             font-size: 0.85rem !important;
             margin-bottom: 1.5rem !important;
          }
          .pipeline-node .chapter-tag {
             font-size: 0.7rem !important;
          }
        }
      `}</style>
    </section>
  );
}
