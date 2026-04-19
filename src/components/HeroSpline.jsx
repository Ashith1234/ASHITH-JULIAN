'use client'

import React from 'react';
import { SplineScene } from "./ui/splite";
import { Card } from "./ui/card";
import { Spotlight } from "./ui/spotlight";
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';
import { useMagneticIcon } from '../hooks/useMagneticIcon';
import heroImage from '../assets/hero.png';
import resumePdf from '../assets/Ashith_julian_resume.pdf';

const socialLinks = [
  { icon: FiGithub,   href: 'https://github.com/Ashith1234',           label: 'GitHub'   },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/ashith-julian-lr', label: 'LinkedIn' },
  { icon: FiMail,     href: 'mailto:ashith.juln@gmail.com',             label: 'Email'    },
  { icon: FiDownload, href: resumePdf, label: 'Resume', download: 'Ashith_Julian_Resume.pdf' },
];

const headings = [
  "Platform Engineering",
  "Full Stack Engineering",
  "DevOps Engineering",
  "End to End Architecture Designer"
];

function MagneticIcon({ icon: Icon, href, label, download, isMobile }) {
  const ref = useMagneticIcon(0.40);
  return (
    <div ref={ref} style={{ display: 'inline-block' }}>
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : '_self'}
        rel="noreferrer"
        aria-label={label}
        download={download}
        style={{
          color: 'rgba(255,255,255,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: isMobile ? '44px' : '40px',
          height: isMobile ? '44px' : '40px',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
          transition: 'all 0.2s',
          textDecoration: 'none',
        }}
      >
        <Icon size={isMobile ? 20 : 18} />
      </a>
    </div>
  );
}

export function HeroSpline() {
  const [headingIndex, setHeadingIndex] = React.useState(0);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    const timer = setInterval(() => {
      setHeadingIndex((prev) => (prev + 1) % headings.length);
    }, 3000);
    return () => {
      window.removeEventListener('resize', checkMobile);
      clearInterval(timer);
    };
  }, []);

  /* ─────────────────────── MOBILE ─────────────────────── */
  if (isMobile) {
    return (
      <section
        id="home"
        style={{
          position: 'relative',
          width: '100%',
          height: '100vh',
          background: '#050505',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <Spotlight className="-top-40 left-0" fill="white" />

        {/* ── TOP HALF: all content centered ── */}
        <div style={{
          height: '50vh',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 20px',
          flexShrink: 0,
          gap: '0px',
        }}>

        {/* Profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            position: 'relative',
            width: '110px',
            height: '110px',
            marginBottom: '14px',
            flexShrink: 0,
          }}
        >
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 60%)',
          }} />
          <img
            src={heroImage}
            alt="Ashith Julian Portrait"
            style={{
              position: 'relative', zIndex: 10,
              width: '100%', height: '100%',
              objectFit: 'cover',
              borderRadius: '14px',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.9)',
              filter: 'grayscale(20%) contrast(1.1)',
            }}
          />
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            width: '100%',
            flexShrink: 0,
          }}
        >
          {/* Rotating badge */}
          <div style={{ height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
            <motion.span
              key={headingIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              style={{
                padding: '5px 14px',
                fontSize: '9px',
                fontFamily: 'JetBrains Mono, monospace',
                letterSpacing: '0.25em',
                color: 'rgb(34,211,238)',
                background: 'rgba(34,211,238,0.1)',
                border: '1px solid rgba(34,211,238,0.2)',
                borderRadius: '6px',
                textTransform: 'uppercase',
              }}
            >
              {headings[headingIndex]}
            </motion.span>
          </div>

          {/* Name */}
          <h1 style={{
            fontFamily: 'Cinzel Decorative, serif',
            fontSize: '1.75rem',
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.1,
            marginBottom: '10px',
            textAlign: 'center',
          }}>
            ASHITH{' '}
            <span style={{ color: 'rgba(255,255,255,0.35)' }}>JULIAN</span>
          </h1>

          {/* Tagline */}
          <p style={{
            color: 'rgba(161,161,170,1)',
            fontSize: '0.78rem',
            fontFamily: 'Shippori Mincho, serif',
            lineHeight: 1.5,
            fontStyle: 'italic',
            marginBottom: '6px',
            textAlign: 'center',
          }}>
            "Architecting resilient systems from the kernel to the cloud."
          </p>

          {/* Description */}
          <p style={{
            color: 'rgba(113,113,122,1)',
            fontSize: '0.65rem',
            fontFamily: 'JetBrains Mono, monospace',
            lineHeight: 1.5,
            marginBottom: '14px',
            textAlign: 'center',
          }}>
            Specializing in Cloud-Native Orchestration, Scalable Microservices, and AI-Driven Automation.
          </p>

          {/* Social icons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            {socialLinks.map((link) => (
              <MagneticIcon key={link.label} {...link} isMobile={true} />
            ))}
          </div>
        </motion.div>

        </div>{/* END TOP HALF */}

        {/* ── BOTTOM HALF: 3D Robot — exactly 50vh ── */}
        <div style={{
          height: '50vh',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          flexShrink: 0,
          overflow: 'hidden',
          position: 'relative',
        }}>
          {/* Background Glow */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(circle at center, rgba(34,211,238,0.1) 0%, transparent 70%)',
          }} />
          
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </section>
    );
  }

  /* ─────────────────────── DESKTOP ─────────────────────── */
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center p-10 bg-[#050505]">
      <Card className="w-full max-w-7xl h-[750px] bg-black/[0.96] relative overflow-hidden border-white/5">
        <Spotlight className="-top-40 left-60 md:-top-20" fill="white" />

        <div className="flex flex-row h-full">
          {/* Left content */}
          <div className="flex-1 pl-12 pr-24 py-24 relative z-10 flex flex-col items-start text-left justify-center gap-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative w-48 h-48 mb-20"
            >
              <div className="absolute inset-0 rounded-full z-0" style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 60%)' }} />
              <img
                src={heroImage}
                alt="Ashith Julian Portrait"
                className="relative z-10 w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl grayscale-[20%] contrast-[1.1]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-start w-full max-w-xl"
            >
              <div className="h-12 flex items-center justify-start mb-4">
                <motion.div
                  key={headingIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="inline-block px-5 py-2 text-xs font-mono tracking-[0.3em] text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded-md uppercase"
                >
                  {headings[headingIndex]}
                </motion.div>
              </div>

              <h1 className="text-7xl font-display text-white tracking-tight leading-none mb-14">
                ASHITH <span className="text-white/40">JULIAN</span>
              </h1>

              <p className="text-zinc-400 font-body text-3xl leading-relaxed italic mb-10 text-left w-full">
                "Architecting resilient systems from the kernel to the cloud."
              </p>

              <div className="space-y-4 mb-8 w-full">
                <p className="text-zinc-500 text-lg font-mono leading-relaxed text-left">
                  Specializing in Cloud-Native Orchestration, Scalable Microservices, and AI-Driven Automation.
                </p>
              </div>

              <div className="flex justify-start gap-4">
                {socialLinks.map((link) => (
                  <MagneticIcon key={link.label} {...link} isMobile={false} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Robot */}
          <div className="flex-1 relative h-full border-l border-white/5">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>

      <div className="absolute bottom-10 right-10 pointer-events-none opacity-20">
        <p className="font-mono text-[0.5rem] tracking-[1em] text-white uppercase italic">
          System Status: Connected // Node 0xAF4
        </p>
      </div>
    </section>
  );
}

export default HeroSpline;
