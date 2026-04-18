"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers, Container, Brain, Shield } from "lucide-react";

// ── Icon map ────────────────────────────────────────────────────────────────
const SERVICE_ICONS = {
  "01": Layers,
  "02": Container,
  "03": Brain,
  "04": Shield,
};

// ── Physics ──────────────────────────────────────────────────────────────────
const BASE_SPRING = { type: "spring", stiffness: 300, damping: 30, mass: 1 };
const TAP_SPRING  = { type: "spring", stiffness: 450, damping: 18, mass: 1 };

// ── Utility ───────────────────────────────────────────────────────────────────
function wrap(min, max, v) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

// ── Service Card (replaces image) ─────────────────────────────────────────────
function ServiceFaceCard({ service }) {
  const Icon = SERVICE_ICONS[service.num] || Layers;
  return (
    <div
      className="w-full h-full rounded-2xl flex flex-col items-center justify-center gap-6 relative overflow-hidden select-none px-8"
      style={{
        background: `linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)`,
        border: `1px solid ${service.color}40`,
      }}
    >
      {/* Top colour accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
      />

      {/* Background glow */}
      <div
        className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: service.color }}
      />

      {/* Node label */}
      <span
        className="font-mono text-[0.6rem] tracking-[0.5em] uppercase"
        style={{ color: `${service.color}80` }}
      >
        Node {service.num}
      </span>

      {/* Icon orb */}
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center"
        style={{
          background: `${service.color}18`,
          border: `1px solid ${service.color}35`,
          boxShadow: `0 0 40px ${service.color}30`,
        }}
      >
        <Icon size={34} strokeWidth={1.2} style={{ color: service.color }} />
      </div>

      {/* Service name — the primary readable element */}
      <div className="text-center space-y-1.5">
        <h3
          className="font-display text-xl uppercase tracking-tight leading-snug text-white"
          style={{ textShadow: `0 0 24px ${service.color}60` }}
        >
          {service.panel}
        </h3>
      </div>

      {/* Focus points as pills */}
      <div className="flex flex-col gap-2 w-full">
        {service.focusPoints.slice(0, 3).map((pt, i) => (
          <span
            key={i}
            className="font-mono text-[0.58rem] tracking-widest uppercase text-center py-1.5 px-3 rounded-full"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.09)",
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {pt}
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Main FocusRail ────────────────────────────────────────────────────────────
export function FocusRail({
  items = [],
  initialIndex = 0,
  loop = true,
  autoPlay = false,
  interval = 4000,
}) {
  const [active, setActive] = React.useState(initialIndex);
  const [isHovering, setIsHovering] = React.useState(false);
  const lastWheelTime = React.useRef(0);

  const count = items.length;
  const activeIndex = wrap(0, count, active);
  const activeItem = items[activeIndex];

  const handlePrev = React.useCallback(() => {
    if (!loop && active === 0) return;
    setActive((p) => p - 1);
  }, [loop, active]);

  const handleNext = React.useCallback(() => {
    if (!loop && active === count - 1) return;
    setActive((p) => p + 1);
  }, [loop, active, count]);

  // Wheel navigation
  const onWheel = React.useCallback(
    (e) => {
      const now = Date.now();
      if (now - lastWheelTime.current < 400) return;
      const isHoriz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = isHoriz ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 20) {
        delta > 0 ? handleNext() : handlePrev();
        lastWheelTime.current = now;
      }
    },
    [handleNext, handlePrev]
  );

  // Autoplay
  React.useEffect(() => {
    if (!autoPlay || isHovering) return;
    const timer = setInterval(handleNext, interval);
    return () => clearInterval(timer);
  }, [autoPlay, isHovering, handleNext, interval]);

  // Keyboard
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") handlePrev();
    if (e.key === "ArrowRight") handleNext();
  };

  // Drag-to-swipe
  const swipePower = (offset, velocity) => Math.abs(offset) * velocity;
  const onDragEnd = (e, { offset, velocity }) => {
    const swipe = swipePower(offset.x, velocity.x);
    if (swipe < -10000) handleNext();
    else if (swipe > 10000) handlePrev();
  };

  const visibleOffsets = [-2, -1, 0, 1, 2];

  return (
    <div
      className="group relative flex w-full flex-col overflow-hidden outline-none select-none"
      style={{ background: "transparent" }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onWheel={onWheel}
    >
      {/* ── 3-D DRAGGABLE RAIL ───────────────────────────────────────────── */}
      <motion.div
        className="relative mx-auto flex w-full max-w-6xl items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ height: 460, perspective: 1400 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={onDragEnd}
      >
        {visibleOffsets.map((offset) => {
          const absIndex = active + offset;
          const index = wrap(0, count, absIndex);
          const item = items[index];

          if (!loop && (absIndex < 0 || absIndex >= count)) return null;

          const isCenter = offset === 0;
          const dist = Math.abs(offset);

          const xOffset = offset * 340;
          const zOffset = -dist * 160;
          const scale = isCenter ? 1 : 0.82;
          const rotateY = offset * -22;
          const opacity = isCenter ? 1 : Math.max(0.1, 1 - dist * 0.5);
          const blur = isCenter ? 0 : dist * 5;
          const brightness = isCenter ? 1 : 0.45;

          return (
            <motion.div
              key={absIndex}
              className="absolute rounded-2xl"
              style={{
                width: 300,
                height: 420,
                transformStyle: "preserve-3d",
                zIndex: isCenter ? 20 : 10,
              }}
              initial={false}
              animate={{
                x: xOffset,
                z: zOffset,
                scale,
                rotateY,
                opacity,
                filter: `blur(${blur}px) brightness(${brightness})`,
              }}
              transition={(val) => (val === "scale" ? TAP_SPRING : BASE_SPRING)}
              onClick={() => {
                if (offset !== 0) setActive((p) => p + offset);
              }}
            >
              {/* Card top-edge shimmer */}
              <div className="absolute top-0 left-0 right-0 h-[1px] rounded-t-2xl bg-white/20 z-10 pointer-events-none" />

              <ServiceFaceCard service={item} />

              {/* Center card highlight ring */}
              {isCenter && (
                <motion.div
                  layoutId="active-ring"
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{ boxShadow: `0 0 0 1.5px ${item.color}80, 0 20px 60px ${item.color}30` }}
                  transition={BASE_SPRING}
                />
              )}
            </motion.div>
          );
        })}
      </motion.div>

      {/* ── INFO PANEL ───────────────────────────────────────────────────── */}
      <div className="mx-auto mt-10 flex w-full max-w-4xl flex-col items-center justify-between gap-6 md:flex-row px-4">
        {/* Text */}
        <div className="flex-1 flex flex-col items-center text-center md:items-start md:text-left" style={{ minHeight: 120 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.3 }}
              className="space-y-2"
            >
              <span
                className="font-mono text-[0.6rem] tracking-[0.5em] uppercase"
                style={{ color: activeItem.color }}
              >
                {activeItem.panel}
              </span>
              <h2
                className="font-display text-3xl md:text-4xl uppercase tracking-tight text-white"
                style={{ textShadow: `0 0 30px ${activeItem.color}50` }}
              >
                {activeItem.title}
              </h2>
              <p className="max-w-lg font-body text-base italic leading-loose text-white/55">
                {activeItem.body}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-1 rounded-full p-1"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(12px)",
            }}
          >
            <button
              onClick={handlePrev}
              className="rounded-full p-3 text-white/40 transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-95"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-[40px] text-center font-mono text-xs text-white/30">
              {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
            <button
              onClick={handleNext}
              className="rounded-full p-3 text-white/40 transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-95"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Stack chip */}
          <div
            className="px-5 py-3 rounded-full font-mono text-[0.6rem] tracking-widest uppercase text-white/60 hidden md:block"
            style={{
              background: `${activeItem.color}12`,
              border: `1px solid ${activeItem.color}30`,
            }}
          >
            {activeItem.coreStack.split(",")[0].trim()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FocusRail;
