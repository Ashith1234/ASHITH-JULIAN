import { useRef, useEffect } from 'react';

export function useMagneticIcon(strength = 0.35) {
  const ref = useRef(null);
  const posX = useRef(0);
  const posY = useRef(0);
  const rafId = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const lerp = (a, b, t) => a + (b - a) * t;
    let curX = 0, curY = 0;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      posX.current = (e.clientX - rect.left - rect.width / 2) * strength;
      posY.current = (e.clientY - rect.top - rect.height / 2) * strength;
    };
    const onLeave = () => { posX.current = 0; posY.current = 0; };

    const tick = () => {
      curX = lerp(curX, posX.current, 0.10);
      curY = lerp(curY, posY.current, 0.10);
      if (el) el.style.transform = `translate(${curX}px, ${curY}px)`;
      rafId.current = requestAnimationFrame(tick);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    rafId.current = requestAnimationFrame(tick);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId.current);
    };
  }, [strength]);

  return ref;
}
