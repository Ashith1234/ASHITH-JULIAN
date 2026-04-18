import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  // Positions
  const mouse  = useRef({ x: -200, y: -200 });
  const ring   = useRef({ x: -200, y: -200 });
  const raf    = useRef(null);

  // State for reactive styling
  const [hovered, setHovered]   = useState(false);
  const [color,   setColor]     = useState('rgba(190,219,238,1)');
  const [hidden,  setHidden]    = useState(false);

  useEffect(() => {
    // ── Mouse tracking ────────────────────────────────────────────
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const onEnter = () => setHidden(false);
    const onLeave = () => setHidden(true);

    window.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);

    // ── Interactive element detection ─────────────────────────────
    const SELECTORS = 'a, button, [data-cursor], input, textarea, select, label';

    const onHoverIn = (e) => {
      setHovered(true);
      // Detect accent color from data-attr or derive from CSS var
      const el    = e.currentTarget;
      const clr   = el.dataset.cursorColor
        || getComputedStyle(el).getPropertyValue('--cursor-color').trim()
        || 'rgba(255,255,255,1)';
      setColor(clr !== '' ? clr : 'rgba(255,255,255,1)');
    };
    const onHoverOut = () => {
      setHovered(false);
      setColor('rgba(190,219,238,1)');
    };

    const interactives = document.querySelectorAll(SELECTORS);
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onHoverIn);
      el.addEventListener('mouseleave', onHoverOut);
    });

    // ── Spring animation loop ─────────────────────────────────────
    const SPRING = 0.12; // 0 = no follow, 1 = instant

    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * SPRING;
      ring.current.y += (mouse.current.y - ring.current.y) * SPRING;

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
      }

      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onHoverIn);
        el.removeEventListener('mouseleave', onHoverOut);
      });
      cancelAnimationFrame(raf.current);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  const dotSize   = hovered ? 6  : 8;
  const ringSize  = hovered ? 44 : 32;
  const ringOpacity = hovered ? 0.9 : 0.55;

  return (
    <>
      {/* ── Inner dot ── */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width:  `${dotSize}px`,
          height: `${dotSize}px`,
          borderRadius: '50%',
          backgroundColor: color,
          pointerEvents: 'none',
          zIndex: 99999,
          mixBlendMode: 'difference',
          opacity: hidden ? 0 : 1,
          transition:
            'width 0.2s ease, height 0.2s ease, background-color 0.3s ease, opacity 0.3s ease',
          willChange: 'transform',
          boxShadow: `0 0 10px ${color}, 0 0 20px ${color}55`,
        }}
      />

      {/* ── Trailing ring ── */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width:  `${ringSize}px`,
          height: `${ringSize}px`,
          borderRadius: '50%',
          border: `1.5px solid ${color}`,
          pointerEvents: 'none',
          zIndex: 99998,
          opacity: hidden ? 0 : ringOpacity,
          transition:
            'width 0.3s cubic-bezier(0.34,1.56,0.64,1), height 0.3s cubic-bezier(0.34,1.56,0.64,1), border-color 0.3s ease, opacity 0.3s ease',
          willChange: 'transform',
          backdropFilter: hovered ? 'blur(2px)' : 'none',
          boxShadow: hovered ? `0 0 24px ${color}33` : 'none',
        }}
      />
    </>
  );
}
