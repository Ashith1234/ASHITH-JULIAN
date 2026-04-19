import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { GlassyCertCard } from './ui/GlassyCertCard';
import rhcsaImg from '../assets/cert_rhcsa.png';
import containersImg from '../assets/cert_containers.png';

const certsList = [
  {
    num: '01',
    badge: 'RHCSA',
    title: 'Red Hat Certified System Administrator',
    issuer: 'Red Hat',
    year: '2025',
    description: 'Mastery in RHEL administration, security hardening, and automated system recovery. Proof of absolute control over the Linux ecosystem.',
    tags: ['RHEL', 'Security', 'Automation', 'Bash', 'Linux'],
    certImage: rhcsaImg,
    color: 'var(--pastel-blue)',
  },
  {
    num: '02',
    badge: 'CONTAINERS',
    title: 'Red Hat Certified Specialist in Containers',
    issuer: 'Red Hat',
    year: '2026',
    description: 'Expertise in building and managing containerized applications using Podman and OpenShift. Architecture at the speed of cloud.',
    tags: ['Docker', 'Podman', 'OpenShift', 'Kubernetes', 'OCI'],
    certImage: containersImg,
    color: 'var(--pastel-purple)',
  },
];

export default function Certifications() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection]     = useState(1); // 1 = forward, -1 = backward

  const activeCert = certsList[activeIndex];

  const goNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % certsList.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + certsList.length) % certsList.length);
  };

  const slideVariants = {
    enter:  (d) => ({ opacity: 0, x: d > 0 ? 60 : -60, scale: 0.97 }),
    center: { opacity: 1, x: 0, scale: 1,
              transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
    exit:   (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, scale: 0.97,
              transition: { duration: 0.3, ease: 'easeIn' } }),
  };

  const infoVariants = {
    enter:  { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 } },
    exit:   { opacity: 0, y: -14, transition: { duration: 0.25 } },
  };

  return (
    <section
      id="certifications"
      className="relative min-h-screen w-screen bg-[#040404] flex flex-col items-center justify-start lg:justify-center pt-[120px] lg:pt-20 pb-24 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh]" style={{ background: 'radial-gradient(ellipse, rgba(209,190,238,0.03) 0%, transparent 60%)' }} />
      </div>

      <div className="relative z-10 w-full max-w-6xl px-10 md:px-14 lg:px-6 flex flex-col items-center gap-14">

        {/* ── Section Header ── */}
        <div className="text-center flex flex-col gap-5 items-center justify-center">
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-[1px] bg-white/10" />
            <p className="font-mono text-[0.65rem] tracking-[1em] text-white/30 uppercase">Credentials</p>
            <div className="w-12 h-[1px] bg-white/10" />
          </div>

          <h2 className="font-display text-4xl md:text-6xl text-white uppercase tracking-tighter text-center">
            Master <span className="text-white/40 italic font-body lowercase tracking-normal px-2">Seals</span>
          </h2>

          <p className="font-body text-sm italic text-white/30 max-w-sm text-center">
            Industry-verified certifications proving real-world system engineering expertise.
          </p>
        </div>

        {/* ── Main Content: Image Left + Info Right ── */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT — Pure image card + switch buttons below */}
          <div className="flex flex-col gap-6 items-center w-full px-6 md:px-16 lg:px-0">

            {/* Certificate image card */}
            <div className="w-full max-w-[280px] sm:max-w-[400px] lg:max-w-none h-[220px] sm:h-[300px] lg:h-[380px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full h-full"
                >
                  <GlassyCertCard data={activeCert} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ── Switch buttons BELOW the card ── */}
            <div className="flex items-center gap-5">
              {/* Prev button */}
              <button
                onClick={goPrev}
                aria-label="Previous certificate"
                className="group w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-white/30 active:scale-95"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                <FaArrowLeft size={14} className="text-white/50 group-hover:text-white transition-colors duration-200" />
              </button>

              {/* Dot indicators */}
              <div className="flex gap-2.5 items-center">
                {certsList.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDirection(i > activeIndex ? 1 : -1); setActiveIndex(i); }}
                    aria-label={`Certificate ${i + 1}`}
                    className="transition-all duration-500 rounded-full"
                    style={{
                      width:  activeIndex === i ? '28px' : '8px',
                      height: '8px',
                      background: activeIndex === i
                        ? activeCert.color
                        : 'rgba(255,255,255,0.2)',
                    }}
                  />
                ))}
              </div>

              {/* Next button */}
              <button
                onClick={goNext}
                aria-label="Next certificate"
                className="group w-12 h-12 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-white/30 active:scale-95"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                <FaArrowRight size={14} className="text-white/50 group-hover:text-white transition-colors duration-200" />
              </button>
            </div>
          </div>

          {/* RIGHT — Certificate info with spaced tags */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={infoVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-8 items-center lg:items-start text-center lg:text-left justify-center h-full py-4 px-6 md:px-16 lg:px-0"
            >
              {/* Label + title */}
              <div className="flex flex-col gap-3 items-center lg:items-start">
                <span
                  className="font-mono text-[0.6rem] tracking-[0.5em] uppercase"
                  style={{ color: activeCert.color }}
                >
                  Certification Record · Seal {activeCert.num}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-white uppercase tracking-tight leading-tight">
                  {activeCert.title}
                </h3>
                <p className="font-mono text-[0.65rem] text-white/30 uppercase tracking-widest">
                  Issued by {activeCert.issuer} · {activeCert.year}
                </p>
              </div>

              {/* Description */}
              <p className="font-body text-base italic leading-relaxed text-white/55 max-w-md">
                "{activeCert.description}"
              </p>

              {/* ── Tags with generous spacing ── */}
              <div className="flex flex-col gap-3 items-center lg:items-start w-full">
                <span className="font-mono text-[0.55rem] tracking-[0.4em] text-white/20 uppercase">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  {activeCert.tags.map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.07, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="font-mono text-[0.65rem] px-4 py-2 uppercase tracking-[0.2em] rounded-full"
                      style={{
                        background: `color-mix(in srgb, ${activeCert.color} 10%, transparent)`,
                        border: `1px solid color-mix(in srgb, ${activeCert.color} 25%, transparent)`,
                        color: activeCert.color,
                      }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
