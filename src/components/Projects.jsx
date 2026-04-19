import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

// ── Project data ──────────────────────────────────────────────────────────────
const projects = [
  {
    id: '01',
    chapter: 'THE SENTRY',
    subtitle: 'SAFESIP',
    tag: '01 — IoT Intelligence',
    narrative: 'Before the water flows, the data must be verified. A custom IoT-to-ML pipeline that normalizes erratic signals and predicts contamination levels before they reach the consumer.',
    conflict: 'High-latency sensor data and environmental noise.',
    resolution: 'IoT-to-ML pipeline with real-time anomaly detection, 94% signal accuracy.',
    tech: ['IoT Architecture', 'Python', 'Predictive Modeling', 'Real-time Dashboards'],
    accentColor: '#BEDBEE',
  },
  {
    id: '02',
    chapter: 'THE SWARM',
    subtitle: 'Microservices Ecosystem',
    tag: '02 — Container Orchestration',
    narrative: 'Monoliths are fragile; swarms are resilient. A high-availability cluster using Kubernetes ensuring that if one panel breaks, the story continues.',
    conflict: 'Orchestrating communication across a dozen independent services.',
    resolution: 'Zero-downtime Kubernetes deployment with automated failover and service mesh.',
    tech: ['Docker', 'Kubernetes', 'Spring Boot', 'Message Queues'],
    accentColor: '#D1BEEE',
  },
  {
    id: '03',
    chapter: 'THE BLADE',
    subtitle: 'Fraud Detection Engine',
    tag: '03 — ML Precision',
    narrative: 'Truth is hidden in the patterns. A refined classification pipeline acting as the filter, separating legitimate signals from fraudulent traps.',
    conflict: 'False positives can be as damaging as the fraud itself.',
    resolution: 'Scikit-Learn pipeline with 92% accuracy, processing live data streams in real-time.',
    tech: ['Python', 'ML Inference', 'Data Wrangling', 'FastAPI'],
    accentColor: '#EED1BE',
  },
  {
    id: '04',
    chapter: 'THE FLOW',
    subtitle: 'Traffic Intelligence',
    tag: '04 — Urban Data Engineering',
    narrative: 'Infrastructure is the pulse of the city. Mapping urban mobility through the lens of data engineering and forecasting.',
    conflict: 'Massive datasets with high temporal volatility.',
    resolution: 'Forecasting engine that optimizes signal timing to minimize urban congestion.',
    tech: ['Big Data', 'TensorFlow', 'Time-Series Analysis', 'Matplotlib'],
    accentColor: '#DBEEBE',
  },
];

// ── Single cube face ──────────────────────────────────────────────────────────
const HALF = 160; // half of cube size (cube = 320px)

function CubeFace({ project, transform }) {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      transform,
      backfaceVisibility: 'hidden',
      WebkitBackfaceVisibility: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(6,6,8,0.92)',
      border: 'none',
      borderTop: `2px solid ${project.accentColor}ff`,
      borderRight: `2px solid ${project.accentColor}ff`,
      boxShadow: `inset -20px 20px 40px -10px ${project.accentColor}40, 0 0 40px ${project.accentColor}25`,
      overflow: 'hidden',
    }}>
      {/* Accent grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(${project.accentColor}07 1px, transparent 1px),
          linear-gradient(90deg, ${project.accentColor}07 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
      }} />

      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
        background: `linear-gradient(90deg, transparent, ${project.accentColor}90, transparent)`,
      }} />

      {/* Chapter number */}
      <p style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.58rem',
        letterSpacing: '0.45em',
        color: project.accentColor,
        textTransform: 'uppercase',
        marginBottom: '1.4rem',
        opacity: 0.85,
      }}>
        CHAPTER {project.id}
      </p>

      {/* Giant title */}
      <h2 style={{
        fontFamily: 'Cinzel Decorative, serif',
        fontSize: 'clamp(2.2rem, 5vw, 4rem)',
        color: 'rgba(255,255,255,0.93)',
        letterSpacing: '0.06em',
        lineHeight: 1,
        textAlign: 'center',
        padding: '0 2rem',
        textShadow: `0 0 50px ${project.accentColor}35`,
      }}>
        {project.chapter}
      </h2>

      {/* Subtitle */}
      <p style={{
        fontFamily: 'Shippori Mincho, serif',
        fontSize: '0.9rem',
        color: 'rgba(255,255,255,0.28)',
        marginTop: '1rem',
        fontStyle: 'italic',
        letterSpacing: '0.1em',
      }}>
        {project.subtitle}
      </p>

      {/* Corner glow */}
      <div style={{
        position: 'absolute',
        bottom: '-30%', left: '50%', transform: 'translateX(-50%)',
        width: '70%', height: '70%',
        background: `radial-gradient(circle, ${project.accentColor}30 0%, transparent 60%)`,
        pointerEvents: 'none',
      }} />
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Projects() {
  const wrapperRef = useRef(null); // pinned by GSAP
  const cubeRef    = useRef(null); // rotated by GSAP
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Determine the index from scroll progress
      const onUpdate = (self) => {
        const idx = Math.min(
          projects.length - 1,
          Math.floor(self.progress * projects.length)
        );
        setActiveIdx(idx);
      };

      // Timeline: cube spins −270° over the full scroll distance
      const isMobile = window.innerWidth < 1024;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          // Scroll through (N-1) extra viewports
          end: `+=${(projects.length - 1) * 100}%`,
          pin: true,           // pins wrapperRef while scrolling
          scrub: isMobile ? 0.4 : 1.2, // Much snappier on mobile
          anticipatePin: 1,
          onUpdate,
        },
      });

      tl.fromTo(
        cubeRef.current,
        { rotateY: 0 },
        { 
          rotateY: -(projects.length - 1) * 90, 
          ease: 'none',
          force3D: true // Force GPU
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const active = projects[activeIdx];

  return (
    <section
      id="projects"
      ref={wrapperRef}
      style={{
        position: 'relative',
        background: '#040404',
        color: 'var(--ghost)',
        width: '100%',
      }}
    >
      <style>{`
        @media (max-width: 1024px) {
          .mobile-projects-layout {
            gap: 1.5rem !important;
          }
          .mobile-cube-scale {
            transform: scale(0.55) !important;
            margin-top: -5rem;
            margin-bottom: -4rem;
          }
          .mobile-info-scale {
            transform: scale(0.85);
            transform-origin: top center;
            text-align: center !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .mobile-info-scale > div > div {
            align-items: center !important;
            text-align: center !important;
          }
          .mobile-hide-narrative {
            display: none !important;
          }
        }
      `}</style>
      {/* ── Sticky viewport — GSAP will pin this ── */}
      <div style={{
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}>

        {/* Ambient glow */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
          background: `radial-gradient(ellipse at 40% 60%, ${active.accentColor}07 0%, transparent 65%)`,
          transition: 'background 0.9s ease',
        }} />

        {/* ── Top section label ── */}
        <div style={{
          position: 'absolute', top: '5.2rem',
          left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', zIndex: 20, pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', marginBottom: '0.4rem' }}>
            <div style={{ width: '30px', height: '1px', background: 'var(--pastel-blue)' }} />
            <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.58rem', letterSpacing: '0.3em', color: 'var(--pastel-blue)', textTransform: 'uppercase' }}>
              Featured Architecture
            </p>
            <div style={{ width: '30px', height: '1px', background: 'var(--pastel-blue)' }} />
          </div>
          <h2 style={{
            fontFamily: 'Cinzel Decorative, serif',
            fontSize: 'clamp(1.6rem, 2.5vw, 2.4rem)',
            color: 'var(--ghost)', lineHeight: 1,
          }}>
            Selected <span style={{ color: 'var(--pastel-purple)' }}>Works</span>
          </h2>
        </div>

        {/* ── Main layout: Cube left + Info right ── */}
        <div className="mobile-projects-layout flex flex-col lg:flex-row items-center justify-center lg:gap-[clamp(5rem,8vw,10rem)] gap-20 px-6 lg:px-[6vw] w-full max-w-[1300px] relative z-10 mx-auto">

          {/* 3D Cube */}
          <div className="mobile-cube-scale transform scale-75 lg:scale-100 flex-none origin-center">
            <div
              style={{
                width: `${HALF * 2}px`,
                height: `${HALF * 2}px`,
                perspective: '1100px',
              }}
            >
              <div
                ref={cubeRef}
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                transformStyle: 'preserve-3d',
                // GSAP controls this — NO CSS transition here
                transform: 'rotateY(0deg)',
                willChange: 'transform',
              }}
            >
              {/* FRONT face — project 0 */}
              <CubeFace project={projects[0]} transform={`translateZ(${HALF}px)`} />
              {/* RIGHT face — project 1 */}
              <CubeFace project={projects[1]} transform={`rotateY(90deg) translateZ(${HALF}px)`} />
              {/* BACK face — project 2 */}
              <CubeFace project={projects[2]} transform={`rotateY(180deg) translateZ(${HALF}px)`} />
              {/* LEFT face — project 3 */}
              <CubeFace project={projects[3]} transform={`rotateY(-90deg) translateZ(${HALF}px)`} />
              {/* Top cap */}
              <div style={{
                position: 'absolute', inset: 0,
                transform: `rotateX(90deg) translateZ(${HALF}px)`,
                backfaceVisibility: 'hidden',
                background: 'rgba(4,4,4,0.7)',
                border: 'none',
                borderTop: '2px solid rgba(255,255,255,0.6)',
                borderRight: '2px solid rgba(255,255,255,0.6)',
                boxShadow: 'inset -20px 20px 40px -10px rgba(255,255,255,0.1)',
              }} />
              {/* Bottom cap */}
              <div style={{
                position: 'absolute', inset: 0,
                transform: `rotateX(-90deg) translateZ(${HALF}px)`,
                backfaceVisibility: 'hidden',
                background: 'rgba(4,4,4,0.7)',
                border: 'none',
                borderTop: '2px solid rgba(255,255,255,0.6)',
                borderRight: '2px solid rgba(255,255,255,0.6)',
                boxShadow: 'inset -20px 20px 40px -10px rgba(255,255,255,0.1)',
              }} />
            </div>
          </div>
          </div>

          {/* ── Info panel ── */}
          <div className="mobile-info-scale" style={{ flex: 1, minWidth: 0 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Tag */}
                <p style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.58rem', letterSpacing: '0.35em',
                  color: active.accentColor, textTransform: 'uppercase',
                  marginBottom: '1rem',
                }}>
                  {active.tag}
                </p>

                {/* Title + subtitle */}
                <h3 style={{
                  fontFamily: 'Cinzel Decorative, serif',
                  fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                  color: 'var(--ghost)', lineHeight: 0.95,
                  marginBottom: '0.5rem',
                  textShadow: `0 0 40px ${active.accentColor}25`,
                }}>
                  {active.chapter}
                </h3>
                <p style={{
                  fontFamily: 'Shippori Mincho, serif',
                  fontSize: '0.95rem', fontStyle: 'italic',
                  color: 'rgba(255,255,255,0.3)', marginBottom: '1.8rem',
                }}>
                  {active.subtitle}
                </p>

                {/* Narrative */}
                <p className="mobile-hide-narrative" style={{
                  fontFamily: 'Shippori Mincho, serif',
                  fontSize: '1rem', lineHeight: 1.8,
                  color: 'rgba(255,255,255,0.55)',
                  maxWidth: '480px', marginBottom: '1.8rem',
                }}>
                  "{active.narrative}"
                </p>

                {/* Divider */}
                <div style={{
                  maxWidth: '480px', height: '1px',
                  background: `linear-gradient(to right, ${active.accentColor}45, transparent)`,
                  marginBottom: '1.8rem',
                }} />

                {/* Conflict / Resolution */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.8rem' }}>
                  {[
                    { label: 'Conflict',   text: active.conflict },
                    { label: 'Resolution', text: active.resolution },
                  ].map(({ label, text }) => (
                    <div key={label}>
                      <p style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.55rem', letterSpacing: '0.28em',
                        color: active.accentColor, textTransform: 'uppercase',
                        marginBottom: '0.35rem',
                      }}>
                        {label}
                      </p>
                      <p style={{
                        fontFamily: 'Shippori Mincho, serif',
                        fontSize: '0.92rem', lineHeight: 1.65,
                        color: 'rgba(255,255,255,0.48)',
                      }}>
                        {text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {active.tech.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.06, duration: 0.35 }}
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.62rem', letterSpacing: '0.14em',
                        padding: '5px 13px',
                        background: `${active.accentColor}0f`,
                        border: `1px solid ${active.accentColor}30`,
                        color: active.accentColor,
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                      }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Progress dots ── */}
        <div style={{
          position: 'absolute', bottom: '2.2rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', gap: '0.55rem', alignItems: 'center', zIndex: 20,
        }}>
          {projects.map((_, i) => (
            <div key={i} style={{
              height: '5px', borderRadius: '3px',
              width: activeIdx === i ? '22px' : '5px',
              background: activeIdx === i ? active.accentColor : 'rgba(255,255,255,0.15)',
              transition: 'all 0.35s ease',
            }} />
          ))}
        </div>

        {/* ── Scroll hint ── */}
        <div style={{
          position: 'absolute', bottom: '3.5rem', right: '4rem',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
          opacity: activeIdx === 0 ? 0.4 : 0,
          transition: 'opacity 0.5s ease',
          pointerEvents: 'none', zIndex: 20,
        }}>
          <span style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.5rem', letterSpacing: '0.4em',
            color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase',
          }}>
            Scroll to rotate
          </span>
          <div style={{
            width: '1px', height: '28px',
            background: `linear-gradient(to bottom, ${active.accentColor}, transparent)`,
          }} />
        </div>

      </div>
    </section>
  );
}
