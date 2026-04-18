import { animate, motion, useMotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers, Container, Brain, Shield } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Map service num to lucide icon
const SERVICE_ICONS = {
  '01': Layers,
  '02': Container,
  '03': Brain,
  '04': Shield,
};

// Individual spinning icon orb
function SpinningIconOrb({ service }) {
  const Icon = SERVICE_ICONS[service.num] || Layers;
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ width: 96, height: 96 }}
    >
      {/* Outer spinning ring — stops on hover */}
      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        className="absolute inset-0"
        style={{
          animation: hovered ? 'none' : 'spin360 3s linear infinite',
        }}
      >
        <defs>
          <linearGradient id={`ring-grad-${service.num}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={service.color} stopOpacity="0.9" />
            <stop offset="50%" stopColor={service.color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={service.color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle
          cx="48" cy="48" r="44"
          fill="none"
          stroke={`url(#ring-grad-${service.num})`}
          strokeWidth="1.5"
          strokeDasharray="220 60"
          strokeLinecap="round"
        />
      </svg>

      {/* Inner glow orb */}
      <div
        className="absolute inset-[18px] rounded-full transition-all duration-500"
        style={{
          background: `radial-gradient(circle, ${service.color}22 0%, ${service.color}08 60%, transparent 100%)`,
          border: `1px solid ${service.color}40`,
          transform: hovered ? 'scale(1.2)' : 'scale(1)',
          boxShadow: hovered ? `0 0 30px ${service.color}60, 0 0 60px ${service.color}30` : `0 0 15px ${service.color}30`,
        }}
      />

      {/* Icon */}
      <div
        className="relative z-10 transition-all duration-500"
        style={{
          transform: hovered ? 'scale(1.3)' : 'scale(1)',
          color: service.color,
          filter: hovered ? `drop-shadow(0 0 12px ${service.color})` : 'none',
        }}
      >
        <Icon size={28} strokeWidth={1.5} />
      </div>
    </div>
  );
}

// Individual service card
function ServiceCard({ service }) {
  const Icon = SERVICE_ICONS[service.num] || Layers;
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="min-w-[320px] max-w-[320px] h-[440px]"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={hovered ? { y: -12, scale: 1.03 } : { y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Card shell */}
      <div
        className="relative h-full flex flex-col overflow-hidden rounded-[2rem] transition-all duration-700"
        style={{
          background: hovered
            ? `linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)`
            : `rgba(255,255,255,0.03)`,
          backdropFilter: 'blur(60px)',
          border: `1px solid ${hovered ? service.color + '70' : 'rgba(255,255,255,0.12)'}`,
          boxShadow: hovered
            ? `0 40px 80px rgba(0,0,0,0.6), 0 0 60px ${service.color}20, inset 0 1px 1px rgba(255,255,255,0.1)`
            : `0 20px 40px rgba(0,0,0,0.4), inset 0 1px 1px rgba(255,255,255,0.05)`,
        }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-[1.5px] transition-opacity duration-700"
          style={{
            background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
            opacity: hovered ? 1 : 0.4,
          }}
        />

        {/* Background glow blob */}
        <div
          className="absolute -right-16 -bottom-16 w-56 h-56 rounded-full blur-[80px] transition-opacity duration-700"
          style={{
            backgroundColor: service.color,
            opacity: hovered ? 0.12 : 0.04,
          }}
        />

        {/* Icon section (replaces image) */}
        <div
          className="relative flex flex-col items-center justify-center pt-8 pb-4"
          style={{ minHeight: 160 }}
        >
          {/* Node label top-right */}
          <div className="absolute top-5 right-5">
            <span
              className="font-mono text-[0.6rem] tracking-[0.4em] uppercase px-2 py-1 rounded-full"
              style={{
                color: service.color,
                background: service.color + '18',
                border: `1px solid ${service.color}30`,
              }}
            >
              Node {service.num}
            </span>
          </div>

          {/* Spinning orb */}
          <SpinningIconOrb service={service} />

          {/* Category badge */}
          <div className="mt-4">
            <span
              className="font-mono text-[0.6rem] tracking-[0.3em] uppercase px-3 py-1 rounded-full"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              {service.panel}
            </span>
          </div>
        </div>

        {/* Content section */}
        <div className="flex-1 flex flex-col px-6 pb-6 gap-3 relative z-10">
          {/* Title */}
          <h3
            className="font-display text-lg uppercase tracking-tight leading-tight transition-colors duration-500"
            style={{ color: hovered ? service.color : '#fff' }}
          >
            {service.title}
          </h3>

          {/* Description */}
          <p
            className="font-body text-xs leading-relaxed italic line-clamp-3"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            {service.body}
          </p>

          {/* Focus tags */}
          <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
            {service.focusPoints.slice(0, 3).map((pt, i) => (
              <span
                key={i}
                className="font-mono text-[0.55rem] tracking-widest uppercase px-2.5 py-1 rounded-full"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: 'rgba(255,255,255,0.4)',
                }}
              >
                {pt}
              </span>
            ))}
          </div>

          {/* Stack footer */}
          <div
            className="pt-3 mt-1 border-t transition-colors duration-500"
            style={{ borderColor: hovered ? service.color + '30' : 'rgba(255,255,255,0.06)' }}
          >
            <span className="font-mono text-[0.55rem] tracking-widest text-white/20 uppercase block mb-1">
              Stack Architecture
            </span>
            <p className="font-mono text-[0.65rem] text-white/70 tracking-wide leading-snug">
              {service.coreStack}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Main slider
export function ServicesCardsSlider({ services = [] }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.scrollWidth - containerRef.current.offsetWidth);
    }
  }, [services]);

  const scrollTo = (direction) => {
    const currentX = x.get();
    const containerWidth = containerRef.current?.offsetWidth || 0;
    const scrollAmount = containerWidth * 0.75;
    let newX = direction === 'left' ? currentX + scrollAmount : currentX - scrollAmount;
    newX = Math.max(Math.min(newX, 0), -width);
    animate(x, newX, { type: 'spring', stiffness: 300, damping: 30, mass: 1 });
  };

  return (
    <>
      {/* Global keyframe for spin */}
      <style>{`
        @keyframes spin360 {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

      <div className="w-full max-w-6xl mx-auto px-4 relative group/slider">
        {/* Left fade */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#040404] to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#040404] to-transparent z-10 pointer-events-none" />

        {/* Nav: left */}
        <div className="absolute top-1/2 -translate-y-1/2 left-2 z-20 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => scrollTo('left')}
            className="h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
            }}
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        {/* Nav: right */}
        <div className="absolute top-1/2 -translate-y-1/2 right-2 z-20 opacity-0 group-hover/slider:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => scrollTo('right')}
            className="h-12 w-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
            }}
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Draggable track */}
        <motion.div
          ref={containerRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing py-8"
          whileTap={{ cursor: 'grabbing' }}
        >
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            dragElastic={0.08}
            style={{ x }}
            className="flex gap-6"
          >
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}

export default ServicesCardsSlider;
