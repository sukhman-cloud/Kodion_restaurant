import type { ReactNode } from 'react';

/*
 * Decorative hero background — Server Component, zero JavaScript.
 *
 * This was previously a <canvas> particle system: a requestAnimationFrame loop
 * with an O(n²) particle-connection pass (a sqrt distance check for every pair
 * of particles) running on every frame. On a 60vh hero that is hundreds of
 * particles → tens of thousands of operations per frame — a dominant source of
 * "very high main-thread work" and "long tasks", and it competed directly with
 * hydration and LCP.
 *
 * It is replaced with a pure-CSS dot texture plus blurred gradient glows. The
 * hero keeps a rich, layered look with no canvas, no rAF loop and no hydration.
 */
export default function ParticleBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Dot texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 opacity-70 dark:opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(rgba(232,88,42,0.40) 1.1px, transparent 1.3px)',
          backgroundSize: '34px 34px',
        }}
      />
      {/* Blurred ambient glows */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-primary-500/15 blur-[120px] z-10"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-1/4 w-[360px] h-[360px] rounded-full bg-secondary-500/15 blur-[110px] z-10"
      />

      <div className="relative z-20">{children}</div>
    </div>
  );
}
