'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only on devices with a precise pointer + large screen.
    // mobile / touch devices skip this entirely.
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const apply = () => setEnabled(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    let x = 0;
    let y = 0;
    let raf = 0;
    let pending = false;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!pending) {
        pending = true;
        raf = requestAnimationFrame(() => {
          // Direct DOM writes — no React re-render per pixel.
          outer.style.transform = `translate3d(${x - 12}px, ${y - 12}px, 0)`;
          inner.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
          pending = false;
        });
      }
    };

    const onLeave = () => {
      outer.style.opacity = '0';
      inner.style.opacity = '0';
    };
    const onEnter = () => {
      outer.style.opacity = '1';
      inner.style.opacity = '1';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={outerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 w-6 h-6 border border-orange-500 rounded-full opacity-0 transition-opacity duration-150"
        style={{ zIndex: 9999, willChange: 'transform' }}
      />
      <div
        ref={innerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 w-2 h-2 bg-orange-500 rounded-full opacity-0 transition-opacity duration-150"
        style={{ zIndex: 10000, willChange: 'transform' }}
      />
    </>
  );
}
