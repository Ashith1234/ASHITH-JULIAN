import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Container, Brain, Shield } from 'lucide-react';

const SERVICE_ICONS = {
  '01': Layers,
  '02': Container,
  '03': Brain,
  '04': Shield,
};

const services = [
  {
    id: 0,
    num: '01',
    panel: 'Full-Stack Engineering',
    title: 'End-to-End System Design',
    body: 'Architecting high-performance web applications from the database schema to the final UI transition. Robust, type-safe backends and glassy modern frontends that scale under pressure.',
    focusPoints: [
      'Type-Safe Architectures',
      'Glassmorphic UI Systems',
      'Distributed State Management',
      'Database Normalization',
    ],
    coreStack: 'React, Tailwind CSS, Spring Boot, PostgreSQL',
    color: '#BEDBEE',
  },
  {
    id: 1,
    num: '02',
    panel: 'Container Orchestration',
    title: 'Infrastructure as Code',
    body: 'Specialist in containerized environments. Deployment pipelines that ensure "it works on my machine" translates perfectly to production — from Podman to high-availability Kubernetes.',
    focusPoints: [
      'Kubernetes Orchestration',
      'Podman & Container Runtimes',
      'Infrastructure as Code',
      'Zero-Downtime CD',
    ],
    coreStack: 'Docker, Kubernetes, Podman, OpenShift',
    color: '#D1BEEE',
  },
  {
    id: 2,
    num: '03',
    panel: 'AI & Automation',
    title: 'Intelligent Workflows',
    body: 'Integrating ML where it provides real utility. Automated Python scripts and pipelines to detect anomalies, predict system loads, and eliminate manual bottlenecks.',
    focusPoints: [
      'Predictive Modeling',
      'Anomalous Pattern Detection',
      'Automated Scripting',
      'Data Pipeline Engineering',
    ],
    coreStack: 'Python, PyTorch, Scikit-learn, FastAPI',
    color: '#EED1BE',
  },
  {
    id: 3,
    num: '04',
    panel: 'Cloud & Platform Ops',
    title: 'System Reliability',
    body: 'RHCSA-grade Linux administration. Managing cloud infrastructure with a focus on security, networking, and resilience — treating servers as automated, ephemeral, resilient nodes.',
    focusPoints: [
      'RHCSA Grade Administration',
      'Cloud Architecture Strategy',
      'Network Security Hardening',
      'GitHub Actions Automation',
    ],
    coreStack: 'Linux (RHEL), AWS, Terraform, GitHub Actions',
    color: '#DBEEBE',
  },
];

function ServiceCard({ service, isActive, onHover, onLeave }) {
  const Icon = SERVICE_ICONS[service.num] || Layers;

  // Stagger config for children of the expanded panel
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.07, delayChildren: 0.1 },
    },
    exit: {
      transition: { staggerChildren: 0.04, staggerDirection: -1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit:    { opacity: 0, y: -8,  transition: { duration: 0.2,  ease: 'easeIn' } },
  };

  const collapsedVariants = {
    hidden:  { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
    exit:    { opacity: 0, scale: 0.88, transition: { duration: 0.22, ease: 'easeIn' } },
  };

  return (
    <motion.div
      className="relative flex flex-col overflow-hidden rounded-[2rem] cursor-pointer h-full"
      // Smooth, gentle flex expansion — lower stiffness = more fluid
      animate={{ flex: isActive ? 3.5 : 1 }}
      transition={{ type: 'spring', stiffness: 180, damping: 26, mass: 1.1 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* ── Card shell — all visual states animated by Framer Motion ── */}
      <motion.div
        className="absolute inset-0 rounded-[2rem]"
        animate={{
          background: isActive
            ? 'linear-gradient(160deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.022) 100%)'
            : 'rgba(255,255,255,0.025)',
          boxShadow: isActive
            ? `0 40px 80px rgba(0,0,0,0.55), 0 0 80px ${service.color}18, inset 0 1px 0 rgba(255,255,255,0.08)`
            : `0 8px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)`,
        }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          border: isActive
            ? `1px solid ${service.color}60`
            : '1px solid rgba(255,255,255,0.08)',
          transition: 'border-color 0.6s ease',
        }}
      />

      {/* ── Top colour rule ── */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] z-10 rounded-t-[2rem]"
        animate={{ opacity: isActive ? 1 : 0.25, scaleX: isActive ? 1 : 0.7 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
          transformOrigin: 'center',
        }}
      />

      {/* ── Background colour bloom ── */}
      <motion.div
        className="absolute -bottom-16 -right-16 pointer-events-none"
        animate={{
          width:   isActive ? 320 : 100,
          height:  isActive ? 320 : 100,
          opacity: isActive ? 0.35 : 0.08,
        }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: `radial-gradient(circle, ${service.color} 0%, transparent 70%)` }}
      />

      {/* ── Collapsed state ── */}
      <AnimatePresence mode="wait">
        {!isActive && (
          <motion.div
            key="collapsed"
            className="absolute inset-0 flex flex-col items-center justify-center gap-5 pointer-events-none z-10"
            variants={collapsedVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <motion.div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{
                background: `${service.color}15`,
                border: `1px solid ${service.color}30`,
              }}
              whileHover={{ scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <Icon size={26} strokeWidth={1.3} style={{ color: service.color }} />
            </motion.div>

            <div
              className="flex flex-col items-center gap-2"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              <span
                className="font-mono text-[0.65rem] tracking-[0.4em] uppercase"
                style={{ color: `${service.color}70` }}
              >
                {service.num}
              </span>
              <span className="font-display text-sm uppercase tracking-widest text-white/60">
                {service.panel}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Expanded state ── */}
      <AnimatePresence mode="wait">
        {isActive && (
          <motion.div
            key="expanded"
            className="relative z-10 flex flex-col h-full p-10 gap-6 justify-center items-center text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Icon + Node label */}
            <motion.div className="flex flex-col items-center gap-3" variants={itemVariants}>
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${service.color}18`,
                  border: `1px solid ${service.color}35`,
                  boxShadow: `0 0 40px ${service.color}35`,
                }}
              >
                <Icon size={32} strokeWidth={1.2} style={{ color: service.color }} />
              </div>
              <span
                className="font-mono text-[0.6rem] tracking-[0.5em] uppercase"
                style={{ color: `${service.color}80` }}
              >
                Node {service.num}
              </span>
            </motion.div>

            {/* Title */}
            <motion.div className="space-y-1" variants={itemVariants}>
              <p
                className="font-mono text-[0.7rem] tracking-[0.4em] uppercase"
                style={{ color: service.color }}
              >
                {service.panel}
              </p>
              <h3
                className="font-display text-3xl lg:text-4xl uppercase tracking-tight leading-tight text-white"
                style={{ textShadow: `0 0 24px ${service.color}50` }}
              >
                {service.title}
              </h3>
            </motion.div>

            {/* Body */}
            <motion.p
              className="font-body text-base italic leading-relaxed max-w-sm"
              style={{ color: 'rgba(255,255,255,0.6)' }}
              variants={itemVariants}
            >
              {service.body}
            </motion.p>

            {/* Focus pills */}
            <motion.div className="flex flex-wrap gap-2 justify-center" variants={itemVariants}>
              {service.focusPoints.map((pt, i) => (
                <motion.span
                  key={i}
                  className="font-mono text-[0.65rem] tracking-widest uppercase px-4 py-2 rounded-full"
                  style={{
                    background: `${service.color}14`,
                    border: `1px solid ${service.color}30`,
                    color: `${service.color}dd`,
                  }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.28 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {pt}
                </motion.span>
              ))}
            </motion.div>

            {/* Stack footer */}
            <motion.div
              className="pt-4 border-t w-full"
              style={{ borderColor: `${service.color}20` }}
              variants={itemVariants}
            >
              <span
                className="font-mono text-[0.6rem] tracking-widest uppercase block mb-1.5"
                style={{ color: 'rgba(255,255,255,0.25)' }}
              >
                Stack Architecture
              </span>
              <p
                className="font-mono text-[0.8rem] tracking-wide"
                style={{ color: 'rgba(255,255,255,0.75)' }}
              >
                {service.coreStack}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Services() {
  const [activeId, setActiveId] = useState(0);

  return (
    <section
      id="services"
      className="relative min-h-screen w-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: '#040404' }}
    >
      {/* ── Background ambience ──────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(255,255,255,0.03) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1.5px 1.5px, rgba(255,255,255,0.07) 1.5px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* ── Content wrapper ──────────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col items-center lg:items-start gap-8 md:gap-12 px-6 md:px-8 py-20">

        {/* Section header */}
        <div className="space-y-3 flex flex-col items-center text-center lg:items-start lg:text-left justify-center w-full">
          <p
            className="font-mono text-[0.6rem] tracking-[1.2em] uppercase"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          >
            Core Competencies
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white text-center lg:text-left">
            Technical Ecosystem
          </h2>
          <p
            className="font-body text-sm italic text-center lg:text-left"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            Hover a card to explore the service in detail.
          </p>
        </div>

        {/* ── Flex row of cards ────────────────────────────────────────────── */}
        <div className="flex flex-row gap-4 w-full" style={{ minHeight: '520px' }}>
          <style>{`
             .services-container { height: 65vh; min-height: 520px; }
             @media (max-width: 1024px) {
               .services-container { height: 75vh; gap: 0.5rem !important; flex-direction: row !important; }
               /* Reduce padding and font sizes for mobile cards */
               .services-container > div > div:nth-child(4) { 
                 padding: 1.5rem !important; 
                 gap: 0.75rem !important;
               }
               .services-container h3 { font-size: 1.5rem !important; }
               .services-container p { font-size: 0.75rem !important; }
               .services-container span { font-size: 0.6rem !important; }
             }
          `}</style>
          <div className="services-container flex flex-row gap-4 w-full">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                isActive={activeId === service.id}
                onHover={() => setActiveId(service.id)}
                onLeave={() => {}}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
