interface AnimatedDotBackgroundProps {
  className?: string;
}

/*
 * Decorative dot grid — Server Component, zero JavaScript.
 *
 * This was a <canvas> requestAnimationFrame loop that rebuilt ~700
 * `createRadialGradient` objects and drew ~700 arcs every single frame — an
 * extremely expensive per-frame cost for a purely decorative texture.
 *
 * Replaced with a static CSS dot texture (two layers toggled by the `dark`
 * class so the dots stay visible on both themes). No canvas, no rAF, no
 * hydration — and it renders identically.
 */
export default function AnimatedDotBackground({ className = '' }: AnimatedDotBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    >
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.12) 1.4px, transparent 1.6px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1.4px, transparent 1.6px)',
          backgroundSize: '40px 40px',
        }}
      />
    </div>
  );
}
