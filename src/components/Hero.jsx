import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { useMagneticIcon } from '../hooks/useMagneticIcon';

// Trying to import an image if attached to current assets folder
// If it fails, fallback to a placeholder or user can change the path
import heroImage from '../assets/hero.png';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: FiGithub,   href: 'https://github.com/Ashith1234',                label: 'GitHub'   },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/ashith-julian-lr',      label: 'LinkedIn' },
  { icon: FiMail,     href: 'mailto:ashith.juln@gmail.com',                  label: 'Email'    },
  { icon: FiDownload, href: '/resume.pdf',                                    label: 'Resume'   },
];

function MagneticIcon({ icon: Icon, href, label }) {
  const ref = useMagneticIcon(0.40);
  return (
    <div ref={ref} style={{ display: 'inline-block' }}>
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : '_self'}
        rel="noreferrer"
        aria-label={label}
        style={{
          color: 'var(--ghost-faint)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: '40px', height: '40px',
          border: '1px solid rgba(190, 219, 238, 0.18)', // pastel blue border
          borderRadius: '4px',
          transition: 'color 0.25s, border-color 0.25s, box-shadow 0.25s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color = 'var(--pastel-blue)';
          e.currentTarget.style.borderColor = 'rgba(190, 219, 238, 0.6)';
          e.currentTarget.style.boxShadow = '0 0 16px rgba(190, 219, 238, 0.2)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color = 'var(--ghost-faint)';
          e.currentTarget.style.borderColor = 'rgba(190, 219, 238, 0.18)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <Icon size={17} />
      </a>
    </div>
  );
}

export default function Hero() {
  const heroSectionRef = useRef(null);
  const heroBgRef      = useRef(null);
  const nameWrapperRef = useRef(null);
  const nameRef        = useRef(null);
  const servicesPeekRef= useRef(null);
  const badgeRef       = useRef(null);
  const subtextRef     = useRef(null);
  const socialRef      = useRef(null);

  // Track scroll simply for state if we ever need it (optional now without 3D canvas)
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
        const section = heroSectionRef.current;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / window.innerHeight));
        setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── PAGE LOAD: Letter stagger drop-in ──────────────────────────────
      const letters = nameRef.current?.querySelectorAll('span.letter');
      if (letters?.length) {
        gsap.fromTo(letters,
          { y: 80, opacity: 0, rotationX: -90 },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            stagger: 0.048,
            duration: 1.5,
            ease: 'power4.out',
            delay: 0.3,
          }
        );
      }

      gsap.fromTo(badgeRef.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, delay: 0.7, ease: 'power3.out' });
      gsap.fromTo(subtextRef.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, delay: 1.0, ease: 'power3.out' });
      gsap.fromTo(socialRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 1.4, ease: 'power3.out' });

      // ── SCROLL: Cinematic zoom-through-name ────────────────────────────
      const isMobile = window.innerWidth < 768;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 1.8, // Smooth backwards and forwards
          anticipatePin: 1,
          // CRITICAL FIX: Removed invalidateOnRefresh!
          // It forces GSAP to record the current scale as the start scale upon resize.
        },
      });

      // PHASE 1 — 0%→45%: Name scales up to fill screen
      tl.to(nameRef.current, {
        scale: isMobile ? 12 : 26,
        ease: 'power2.in',
        duration: 0.45,
      }, 0)

      // Everything else fades out
      .to(heroBgRef.current, {
        opacity: 0,
        scale: 0.90,
        ease: 'power2.in',
        duration: 0.30,
      }, 0)

      // PHASE 2 — 45%→65%: Letters go hollow (portal opens)
      .to(nameRef.current, {
        // We use the pastel blue color for the zoom outline
        webkitTextFillColor: 'transparent',
        webkitTextStroke: '2px rgba(190, 219, 238, 0.95)',
        filter: 'drop-shadow(0 0 70px rgba(190, 219, 238, 0.75))',
        ease: 'power1.inOut',
        duration: 0.18,
      }, 0.43)

      // Services peek layer glows through the hollow letters
      .to(servicesPeekRef.current, {
        opacity: 1,
        ease: 'power2.inOut',
        duration: 0.20,
      }, 0.45)

      // PHASE 3 — 65%→100%: Letters dissolve completely
      .to(nameRef.current, {
        scale: isMobile ? 22 : 44,
        opacity: 0,
        ease: 'power3.in',
        duration: 0.35,
      }, 0.64)

      .to(servicesPeekRef.current, {
        opacity: 0,
        ease: 'power2.out',
        duration: 0.14,
      }, 0.90);

    }, heroSectionRef);

    return () => ctx.revert();
  }, []);

  // ── RENDER ────────────────────────────────────────────────────────────
  const name = 'ASHITH JULIAN';

  return (
    <section
      id="home"
      ref={heroSectionRef}
      style={{
        position: 'relative',
        height: '100vh',
        overflow: 'hidden',
        background: 'var(--bg-void)',
        padding: '5vw', // ADDED PADDING TO ALL SIDES
      }}
    >

      {/* ── Ambient background glow blobs (UPDATED COLORS) ──────────── */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        overflow: 'hidden',
      }}>
        {/* Top-left wash using pastel purple */}
        <div style={{
          position: 'absolute', top: '-10%', left: '-5%',
          width: '50vw', height: '50vh',
          background: 'radial-gradient(ellipse, rgba(209, 190, 238, 0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }} />
        {/* Bottom-right wash using pastel green */}
        <div style={{
          position: 'absolute', bottom: '-15%', right: '-5%',
          width: '55vw', height: '55vh',
          background: 'radial-gradient(ellipse, rgba(219, 238, 190, 0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }} />
        {/* Center spine glow using pastel blue */}
        <div style={{
          position: 'absolute', top: '20%', left: '43%',
          width: '4px', height: '60%',
          background: 'linear-gradient(to bottom, transparent, rgba(190, 219, 238, 0.25), transparent)',
          filter: 'blur(2px)',
        }} />
      </div>

      {/* ── LAYER 1 — Background content (fades out on scroll) ──────── */}
      <div
        ref={heroBgRef}
        style={{
          position: 'absolute', inset: '5vw', zIndex: 2,
          display: 'flex',
          flexDirection: 'column-reverse', 
          alignItems: 'center',
          justifyContent: 'center',
        }}
        className="md:flex-row md:justify-between"
      >
        {/* Left panel — Text content */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center',
          gap: '1.6rem',
          position: 'relative',
          flex: 1,
          maxWidth: '600px',
        }}>

          {/* Badge */}
          <div ref={badgeRef} style={{
            display: 'inline-block', alignSelf: 'flex-start',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.62rem', letterSpacing: '0.22em',
            padding: '5px 14px',
            border: '1px solid rgba(190, 219, 238, 0.30)',
            background: 'rgba(190, 219, 238, 0.05)',
            color: 'var(--pastel-blue)', // updated to pastel blue
            textTransform: 'uppercase',
            clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
          }}>
            Platform Engineer · DevOps · Builder
          </div>

          {/* Name spacer — the real name lives in LAYER 2 */}
          <div style={{
            height: 'clamp(2.8rem, 6.5vw, 5.8rem)',
            marginTop: '0.2rem', marginBottom: '0.2rem',
          }} />

          {/* Subheading */}
          <div ref={subtextRef}>
            <p style={{
              fontFamily: 'Shippori Mincho, serif',
              fontSize: 'clamp(0.9rem, 1.2vw, 1.08rem)',
              fontStyle: 'italic',
              color: 'var(--ghost-dim)',
              lineHeight: 1.65,
            }}>
              Architect of digital systems.<br />
              Builder of scalable solutions.
            </p>
            <p style={{
              fontFamily: 'Shippori Mincho, serif',
              fontSize: 'clamp(0.78rem, 0.95vw, 0.88rem)',
              color: 'var(--ghost-faint)',
              lineHeight: 1.95,
              maxWidth: '430px',
              marginTop: '0.9rem',
            }}>
              Final-year Computer Science Engineer at Anna University.
              Specializing in end-to-end systems — full-stack development,
              microservices architecture, container orchestration, and
              AI-driven automation.{' '}
              <span style={{ color: 'var(--pastel-orange)', fontStyle: 'normal' }}>
                RHCSA Certified.
              </span>{' '}
              Red Hat Specialist in Containers.
            </p>
          </div>

          {/* Social Icons — Magnetic */}
          <div ref={socialRef} style={{ display: 'flex', gap: '0.75rem' }}>
            {socialLinks.map((s) => (
              <MagneticIcon key={s.label} {...s} />
            ))}
          </div>

        </div>
        
        {/* Right panel — REPLACED 3D CANVAS WITH USER IMAGE */}
        <div style={{
          position: 'relative',
          width: 'clamp(125px, 17vw, 200px)',
          height: 'clamp(175px, 25vh, 300px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Subtle glow behind image */}
          <div style={{
            position: 'absolute', inset: '-10%', 
            background: 'radial-gradient(circle, rgba(190, 219, 238, 0.15) 0%, transparent 60%)',
            filter: 'blur(30px)',
            zIndex: 0
          }} className="pointer-events-none" />
          
          <img 
            // Placed the standard asset file connection back so it loads your image seamlessly
            src={heroImage} 
            alt="Ashith Julian Portrait"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              borderRadius: '20px',
              border: '1px solid rgba(190, 219, 238, 0.2)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
              zIndex: 10,
              filter: 'grayscale(15%) contrast(1.1)', // subtle aesthetic grading
            }}
          />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════ */}
      {/* LAYER 2 — NAME (zooms in and through on scroll)              */}
      {/* ══════════════════════════════════════════════════════════════ */}
      <div
        ref={nameWrapperRef}
        style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          transformOrigin: 'center center',
          zIndex: 10,
          width: '100%',
          textAlign: 'center',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      >
        <h1
          ref={nameRef}
          style={{
            fontFamily: 'Cinzel Decorative, serif',
            fontSize: 'clamp(2.6rem, 6.2vw, 5.8rem)',
            color: 'var(--ghost)',
            letterSpacing: '0.10em',
            lineHeight: 1,
            transformOrigin: 'center center',
            WebkitTextStroke: '1px var(--ghost)',
            willChange: 'transform, opacity',
            backfaceVisibility: 'hidden',
            textShadow: '0 0 60px rgba(190, 219, 238, 0.15)', // pastel glow
          }}
        >
          {name.split('').map((char, i) => (
            <span
              key={i}
              className="letter"
              style={{
                display: 'inline-block',
                whiteSpace: char === ' ' ? 'pre' : 'normal',
              }}
            >
              {char}
            </span>
          ))}
        </h1>
      </div>

      {/* ══════════════════════════════════════════════════════════════ */}
      {/* LAYER 3 — SERVICES PEEK (glows through hollow letters)       */}
      {/* ══════════════════════════════════════════════════════════════ */}
      <div
        ref={servicesPeekRef}
        style={{
          position: 'absolute', inset: 0, zIndex: 5,
          opacity: 0, pointerEvents: 'none', overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          background: 'radial-gradient(ellipse at 50% 50%, rgba(13,16,18,0.95), rgba(8,10,11,0.99))',
        }}
      >
        <p style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.58rem', letterSpacing: '0.6em',
          color: 'rgba(190, 219, 238, 0.45)', // pastel blue
          textTransform: 'uppercase', marginBottom: '1.2rem',
        }}>
          Next Chapter
        </p>
        <h2 style={{
          fontFamily: 'Cinzel Decorative, serif',
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
          letterSpacing: '0.35em',
          color: 'rgba(190, 219, 238, 0.75)', // pastel blue
          textTransform: 'uppercase',
        }}>
          What I Build
        </h2>
        {/* Decorative pastel lines */}
        <div style={{
          display: 'flex', gap: '8px', marginTop: '2rem',
          alignItems: 'center',
        }}>
          {[60, 20, 8].map((w, i) => (
            <div key={i} style={{
              width: `${w}px`, height: '1px',
              background: `rgba(209, 190, 238,${0.5 - i * 0.12})`, // pastel purple
            }} />
          ))}
          <div style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: 'var(--pastel-blue)', opacity: 0.8,
          }} />
          {[8, 20, 60].map((w, i) => (
            <div key={i} style={{
              width: `${w}px`, height: '1px',
              background: `rgba(238, 209, 190,${0.18 + i * 0.12})`, // pastel orange
            }} />
          ))}
        </div>
      </div>

      {/* ── Bottom scroll indicator ─────────────────────────────────── */}
      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 6, display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '8px',
        animation: 'pulse 2.5s ease-in-out infinite',
      }}>
        <span style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.55rem', letterSpacing: '0.4em',
          color: 'var(--ghost-faint)', textTransform: 'uppercase',
        }}>
          Scroll
        </span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, var(--pastel-blue), transparent)',
        }} />
      </div>

      {/* Pulse keyframe */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: translateX(-50%) translateY(0); }
          50%       { opacity: 1;   transform: translateX(-50%) translateY(6px); }
        }
      `}</style>

    </section>
  );
}
