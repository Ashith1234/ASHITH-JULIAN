import React, { useState } from 'react';

export default function Experience() {
  // Manage the open/close state via hover or click
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="experience" style={{
      background: '#040404', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '6rem 2rem',
      overflow: 'hidden'
    }}>
      
      {/* ── Section Header ── */}
      <div style={{ textAlign: 'center', marginBottom: '5rem', position: 'relative', zIndex: 10 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'1rem', marginBottom:'1rem' }}>
            <div style={{ width:'36px', height:'1px', background:'var(--pastel-purple)' }} />
            <p style={{ fontFamily:'JetBrains Mono, monospace', fontSize:'0.58rem', letterSpacing:'0.45em', color:'var(--pastel-purple)', textTransform:'uppercase' }}>
              Operational Chronicles
            </p>
            <div style={{ width:'36px', height:'1px', background:'var(--pastel-purple)' }} />
          </div>
          <h2 style={{ fontFamily:'Cinzel Decorative, serif', fontSize:'clamp(2.5rem, 5vw, 4rem)', color:'var(--ghost)', lineHeight:1.05 }}>
            Industry <span style={{ color:'var(--pastel-blue)' }}>Deployments</span>
          </h2>
      </div>

      {/* ── CSS for 3D Book Layout ── */}
      <style>{`
        .book-scene {
          perspective: 3000px;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .book-wrapper {
          position: relative;
          width: 90vw;
          max-width: 1000px;
          height: clamp(500px, 65vh, 700px);
          transform-style: preserve-3d;
          /* Small tilt to show off 3D depth */
          transform: rotateX(8deg) rotateY(-5deg);
          transition: transform 1s ease;
          cursor: pointer; /* Indication it can be clicked */
        }

        .book-wrapper:hover {
          transform: rotateX(2deg) rotateY(0deg);
        }

        /* ── Base Dark Page Geometry ── */
        .page-base {
          position: absolute;
          top: 0;
          height: 100%;
          width: 50%; /* Default fallback */
          background: linear-gradient(to right, #0a0d14, #121822);
          box-shadow: inset 0 0 50px rgba(0,0,0,0.8),
                      0 30px 60px rgba(0,0,0,0.6);
          overflow: hidden;
          background-image: repeating-linear-gradient(rgba(190, 219, 238, 0.03) 0px, rgba(190, 219, 238, 0.03) 1px, transparent 1px, transparent 28px);
          background-position: 0 40px;
          backface-visibility: hidden;
          
          border-top: 1px solid var(--pastel-blue);
          border-bottom: 1px solid var(--pastel-blue);
        }

        /* ── Left Page (SIH) ── */
        .page-left {
          left: 0;
          width: 50%;
          border-radius: 12px 0 0 12px;
          border-left: 2px solid var(--pastel-blue);
          border-right: 1px solid rgba(190, 219, 238, 0.4);
        }

        /* ── Right Page Assembly ── */
        .page-right-assembly {
          position: absolute;
          left: 50%;
          top: 0;
          width: 50%;
          height: 100%;
          transform-style: preserve-3d;
          transform-origin: left center;
          transform: rotateY(-175deg);
          /* Slow 2-second turn */
          transition: transform 2s cubic-bezier(0.22, 0.8, 0.2, 1);
        }

        .is-open .page-right-assembly {
          transform: rotateY(0deg);
          /* No delay needed for hover/click interactions so it feels responsive */
        }

        /* The actual interior right page */
        .page-right {
          left: 0;
          width: 100%;
          border-radius: 0 12px 12px 0;
          backface-visibility: hidden;
          border-right: 2px solid var(--pastel-blue);
          border-left: 1px solid rgba(190, 219, 238, 0.4);
        }

        /* ── The Dark Front Cover (Visible when closed) ── */
        .book-cover-front {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #0d1219, #151b24);
          border-radius: 12px 0 0 12px;
          border: 1px solid var(--pastel-blue);
          border-left: 2px solid var(--pastel-blue);
          box-shadow: inset 20px 0 50px rgba(0,0,0,0.5);
          
          transform: rotateY(180deg) translateZ(1px);
          backface-visibility: hidden;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 3rem;
          color: var(--ghost);
        }

        /* Binder Shadow Effect */
        .binder-shadow {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 60px;
          transform: translateX(-50%);
          background: linear-gradient(90deg, 
            transparent 0%, 
            rgba(0,0,0,0.5) 40%, 
            rgba(0,0,0,0.8) 50%, 
            rgba(0,0,0,0.5) 60%, 
            transparent 100%);
          z-index: 10;
          pointer-events: none;
        }

        /* ── Dark-Mode Typography & Content ── */
        .page-content {
          position: absolute;
          inset: 3.5rem 3.5rem 2.5rem 3.5rem;
          display: flex;
          flex-direction: column;
        }

        .chapter-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--pastel-purple);
          margin-bottom: 0.8rem;
        }

        .book-title {
          font-family: 'Cinzel Decorative', serif;
          font-size: clamp(2rem, 3.2vw, 3.5rem);
          color: var(--ghost);
          line-height: 0.95;
          margin-bottom: 0.5rem;
        }

        .book-subtitle {
          font-family: 'Shippori Mincho', serif;
          font-size: 0.95rem;
          font-style: italic;
          color: rgba(255,255,255,0.6);
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(190, 219, 238, 0.15);
        }

        .book-p {
          font-family: 'Shippori Mincho', serif;
          font-size: 0.95rem;
          line-height: 1.8;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.5rem;
        }

        .highlight-box {
          background: rgba(190, 219, 238, 0.04);
          padding: 1rem 1.2rem;
          border-left: 2px solid var(--pastel-blue);
          margin-bottom: 1.5rem;
        }
        
        .highlight-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.25em;
          color: var(--pastel-blue);
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }

        .highlight-text {
          font-family: 'Shippori Mincho', serif;
          font-size: 0.88rem;
          line-height: 1.6;
          color: rgba(255,255,255,0.9);
          font-weight: 600;
        }

        /* Quotes for the Right Page */
        .quote-block {
          margin-top: auto;
          margin-bottom: 1rem;
        }
        .quote-text {
          font-family: 'Georgia', serif;
          font-size: 1.1rem;
          font-style: italic;
          line-height: 1.6;
          color: var(--pastel-blue);
          margin-bottom: 0.8rem;
          position: relative;
        }
        .quote-text::before {
          content: '"';
          position: absolute;
          left: -35px;
          top: -20px;
          font-size: 3.5rem;
          color: rgba(190, 219, 238, 0.15);
        }
        .quote-author {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.55rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
        }
        
        .tech-tag {
          font-family: 'JetBrains Mono';
          font-size: 0.55rem; 
          padding: 4px 10px; 
          border: 1px solid rgba(190, 219, 238, 0.3); 
          border-radius: 4px; 
          text-transform: uppercase;
          color: rgba(255,255,255,0.7);
        }

        /* Mobile Breakpoint */
        @media (max-width: 900px) {
          .book-wrapper {
            width: 98vw;
            height: 70vh;
            transform: rotateX(4deg) rotateY(0deg) scale(0.98);
            margin: 0 auto;
          }
          .page-content {
            inset: 1.5rem 1rem !important;
            overflow-y: auto;
            scrollbar-width: none;
          }
          .page-content::-webkit-scrollbar { display: none; }
          
          .book-title {
            font-size: 1.2rem !important;
            line-height: 1.1;
          }
          .book-subtitle {
            font-size: 0.7rem !important;
            margin-bottom: 0.8rem;
          }
          .book-p {
            font-size: 0.7rem !important;
            line-height: 1.4;
            margin-bottom: 1rem;
          }
          .highlight-box {
            padding: 0.6rem 0.8rem;
            margin-bottom: 0.8rem;
          }
          .highlight-text {
            font-size: 0.65rem;
          }
          .quote-text {
            font-size: 0.75rem !important;
          }
          .quote-text::before {
            font-size: 1.5rem;
            left: -10px;
            top: -5px;
          }
          .book-cover-front h3 {
            font-size: 1.25rem !important;
            line-height: 1.1 !important;
          }
          .book-cover-front {
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="book-scene">
        {/* Interaction handlers applied to the book wrapper directly */}
        <div 
          className={`book-wrapper ${isOpen ? 'is-open' : ''}`}
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onClick={() => setIsOpen(!isOpen)}
        >

          {/* Spine Inner Shadow */}
          <div className="binder-shadow" />

          {/* ──────────────────────────────────────────────────────────
              PAGE 01 (LEFT SIDE)
          ────────────────────────────────────────────────────────── */}
          <div className="page-base page-left">
            <div className="page-content">
              <p className="chapter-tag">PAGE 01 // COMPETITION</p>
              <h3 className="book-title">THE CRUCIBLE</h3>
              <p className="book-subtitle">Smart India Hackathon</p>
              
              <p className="book-p">
                Navigating the 36-hour "pressure cooker" of India's largest national hackathon. A relentless stress test for technical foundation and decision-making speed under extreme national-level constraints.
              </p>

              <div className="highlight-box">
                <p className="highlight-label">The Conflict</p>
                <p className="highlight-text">
                  Identified a critical bottleneck in the initial RDBMS data ingestion layer causing 400ms+ latency during high-load simulation.
                </p>
              </div>

              <div className="highlight-box" style={{ background: 'transparent', borderLeftColor: 'rgba(190, 219, 238, 0.4)' }}>
                <p className="highlight-label">The Resolution</p>
                <p className="highlight-text" style={{ fontStyle: 'italic' }}>
                  Led the mission to refactor the entire stack into a Redis-cached NoSQL architecture mid-competition, producing a production-ready demo for the National Finals.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto' }}>
                 {['Redis', 'Node.js', 'System Design'].map(t => (
                   <span key={t} className="tech-tag">{t}</span>
                 ))}
              </div>
            </div>
          </div>

          {/* ──────────────────────────────────────────────────────────
              PAGE 02 ASSEMBLY (RIGHT SIDE that swings open)
          ────────────────────────────────────────────────────────── */}
          <div className="page-right-assembly">
            
            {/* The actual right paper page (Visible when open) */}
            <div className="page-base page-right">
              <div className="page-content">
                <p className="chapter-tag">PAGE 02 // LAB NOTES</p>
                <h3 className="book-title">THE KERNEL</h3>
                <p className="book-subtitle">Independent Research & Failures</p>

                <p className="book-p" style={{ marginBottom: '2.5rem' }}>
                  Developing deep expertise intuitively through the continuous "Build Failed" messages of a high-scale home-lab. Breaking backend systems intentionally to understand the anatomy of enterprise-grade production recovery.
                </p>

                {/* Engineering Quotes */}
                <div className="quote-block">
                  <p className="quote-text">
                    "The only way to truly understand a system is to break it — deliberately, methodically, and without fear."
                  </p>
                  <p className="quote-author">— Linus Torvalds</p>
                </div>

                <div className="quote-block">
                  <p className="quote-text">
                    "Programs must be written for people to read, and only incidentally for machines to execute."
                  </p>
                  <p className="quote-author">— Harold Abelson</p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto' }}>
                 {['Podman', 'Docker', 'CI/CD Pipelines'].map(t => (
                   <span key={t} className="tech-tag">{t}</span>
                 ))}
              </div>
              </div>
            </div>

            {/* The Dark Front Cover (Visible when closed) */}
            <div className="book-cover-front">
               {/* Cover graphic details */}
               <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '40px', background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.6))' }} />
               <div style={{ position: 'absolute', left: '2rem', top: '2rem', width: '2px', height: '40px', background: 'var(--pastel-blue)' }} />

               <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', letterSpacing: '0.5em', color: 'var(--pastel-blue)', marginBottom: '1.5rem' }}>
                 ASHITH JULIAN
               </p>
               <h3 style={{ fontFamily: 'Cinzel Decorative', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', lineHeight: 1.1, marginBottom: '2rem', color: 'var(--ghost)', textShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
                 OPERATIONAL DEPLOYMENTS
               </h3>
               <p style={{ fontFamily: 'Shippori Mincho', fontSize: '0.9rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>
                 [ Authorized Access Only ]
               </p>

               <div style={{ position: 'absolute', bottom: '3rem', display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.8 }}>
                 <div className="animate-spin" style={{ width: '12px', height: '12px', border: '1px solid white', borderTopColor: 'transparent', borderRadius: '50%' }} />
                 {/* Text explicitly instructs to Click or Hover */}
                 <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--pastel-blue)', fontWeight: 'bold' }}>
                   CLICK OR HOVER TO OPEN
                 </span>
               </div>
            </div>

          </div>

        </div>
      </div>
      
    </section>
  );
}
