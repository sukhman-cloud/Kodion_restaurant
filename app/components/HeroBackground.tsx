/*
 * Decorative 3D-perspective hero background — Server Component, zero JS.
 *
 * Previously a Client Component: it used `useDarkMode()` and wrapped everything
 * in `motion.div`s that had no animation props, and the grid texture animated
 * `background-position` on a 400%×400% element — a non-composited property that
 * forces a full repaint of a huge surface every frame.
 *
 * The dark overlay is now a CSS `dark:` toggle (no hook) and the texture is
 * static. PageHero, layered on top, still provides the hero's motion.
 */
const HeroBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden h-full"
      style={{ perspective: '1200px' }}
    >
      {/* 3D perspective grid texture (static — no per-frame repaint) */}
      <div
        className="absolute z-[1] opacity-80 blur-xs"
        style={{
          width: '400%',
          height: '400%',
          top: '-181%',
          left: '-150%',
          transformStyle: 'preserve-3d',
          transform: 'rotateX(65deg)',
          backgroundImage: `
            radial-gradient(
              circle at 50% 50%,
              rgba(252,252,252,0.6) 0%,
              rgba(252,252,252,0.3) 40%,
              transparent 70%
            ),
            url('/mobile-ui-design-pattern.png')
          `,
          backgroundRepeat: 'no-repeat, repeat',
          backgroundSize: '100% 100%, 450px auto',
        }}
      />

      {/* Dark-mode dimming overlay — CSS toggle, no JS dark-mode hook */}
      <div className="absolute inset-0 bg-black/70 z-[9] hidden dark:block" />
    </div>
  );
};

export default HeroBackground;
