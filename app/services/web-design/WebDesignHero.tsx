import type { ReactNode } from 'react';
import SectionBadge from '@/app/components/SectionBadge';

/*
 * Server Component — zero JavaScript.
 *
 * Previously a heavy Client Component:
 *  - <MagneticCard> ran framer-motion springs and read getBoundingClientRect on
 *    every mousemove (forced reflow). It is now a plain card with a CSS hover
 *    lift — transform-only, GPU-composited.
 *  - <GlowButton>'s hover state (useState) is now pure CSS `group-hover`.
 *  - the floating badge, cascading dots and bottom ticker were infinite
 *    framer-motion loops; they are now GPU-composited CSS keyframes.
 *  - the staggered headline reveal (per-line observers) is removed.
 */

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative transition-transform duration-300 hover:scale-[1.03] ${className}`}>
      {children}
    </div>
  );
}

function GlowButton({ children, primary = false }: { children: ReactNode; primary?: boolean }) {
  return (
    <button
      type="button"
      className={`group relative overflow-hidden px-6 py-3 rounded-full font-semibold text-sm tracking-wide transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97] ${
        primary
          ? 'bg-primary-500 text-white'
          : 'bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-primary-500/50'
      }`}
    >
      {primary && (
        <span className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

function FloatingBadge({ label }: { label: string }) {
  return (
    <span className="wd-float inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
      {label}
    </span>
  );
}

export default function WebDesignHero() {
  return (
    <section className="relative min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white overflow-hidden flex items-center px-6 lg:px-16 py-16 cv-auto">
      <style>{`
        @keyframes wdFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        .wd-float { animation: wdFloat 2.6s ease-in-out infinite; }
        @keyframes wdDotPulse { 0%,100% { transform: scale(1); opacity: 0.4; } 50% { transform: scale(1.7); opacity: 1; } }
        .wd-dot-pulse { animation: wdDotPulse 1.4s ease-in-out infinite; }
        @keyframes wdTicker { to { transform: translateX(-50%); } }
        .wd-ticker { animation: wdTicker 20s linear infinite; will-change: transform; }
      `}</style>

      {/* Subtle dot-grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Radial glows */}
      <div aria-hidden="true" className="absolute top-[-15%] left-[-8%] w-[520px] h-[520px] rounded-full bg-primary-500/10 dark:bg-primary-500/15 blur-[130px] pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-[-10%] right-[-5%] w-[380px] h-[380px] rounded-full bg-secondary-500/10 dark:bg-secondary-500/15 blur-[110px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* ── LEFT COPY ── */}
        <div className="space-y-8">
          <div>
            <SectionBadge title="Web Design Studio" />
          </div>

          <div className="space-y-1">
            {['Craft websites', 'that actually', 'convert & inspire.'].map((line, i) => (
              <span
                key={i}
                className="block text-5xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
              >
                {i === 2 ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
                    {line}
                  </span>
                ) : (
                  line
                )}
              </span>
            ))}
          </div>

          <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed max-w-md">
            Push pixels beyond convention. Build bespoke digital experiences that captivate visitors,
            reinforce your brand, and drive measurable results — no templates, no compromises.
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <GlowButton primary>
              Start your project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </GlowButton>
            <GlowButton>View case studies ↓</GlowButton>
          </div>

          <div className="flex items-center gap-8 pt-2">
            {[
              ['120+', 'Projects'],
              ['98%', 'Satisfaction'],
              ['5★', 'Reviews'],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
                  {num}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-widest">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT CARDS ── */}
        <div className="relative grid grid-cols-2 gap-4 h-[560px]">
          {/* Card 1 */}
          <TiltCard className="col-span-2 rounded-2xl bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden cursor-pointer group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/8 via-transparent to-secondary-500/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            <div className="p-6 h-full flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <FloatingBadge label="Featured Work" />
                <span className="text-gray-500 dark:text-gray-400 text-xs font-mono">01 / DESIGN</span>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1 group-hover:text-primary-500 transition-colors duration-300">
                  Pixel-perfect UI Systems
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-sm">
                  Component libraries built for scale
                </div>
              </div>
              <div className="mt-4 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
                <div className="flex items-center gap-1.5 px-4 py-2 border-b border-gray-200/50 dark:border-gray-700/50">
                  {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
                    <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                  ))}
                  <span className="ml-2 flex-1 bg-gray-200 dark:bg-gray-800 rounded-full px-3 py-0.5 text-[10px] text-gray-500 dark:text-gray-400">
                    https://yourstudio.design
                  </span>
                </div>
                <div className="h-14 bg-gradient-to-r from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-950 flex items-center justify-center gap-6">
                  {['Home', 'Work', 'Studio', 'Contact'].map((t) => (
                    <span key={t} className="text-[10px] text-gray-500 dark:text-gray-400">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Card 2 */}
          <TiltCard className="rounded-2xl bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden cursor-pointer group">
            <div className="absolute inset-0 bg-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            <div className="p-5 h-full flex flex-col justify-between">
              <FloatingBadge label="Motion" />
              <div>
                <div className="text-xl font-bold mb-1 group-hover:text-secondary-500 transition-colors duration-300">
                  Micro-interaction Design
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-xs">
                  Animations that feel alive
                </div>
              </div>
              <div className="flex gap-2 mt-2">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="wd-dot-pulse w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"
                    style={{ animationDelay: `${i * 0.18}s` }}
                  />
                ))}
              </div>
            </div>
          </TiltCard>

          {/* Card 3 */}
          <TiltCard className="rounded-2xl overflow-hidden cursor-pointer group bg-gradient-to-br from-primary-500 to-secondary-500">
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-500 rounded-2xl" />
            <div className="p-5 h-full flex flex-col justify-between">
              <span className="text-white/80 text-xs font-bold uppercase tracking-widest">#1215</span>
              <div>
                <div className="text-3xl font-bold leading-tight text-white group-hover:scale-105 transition-transform duration-300 origin-left">
                  Brand<br />Identity
                </div>
                <div className="text-white/80 text-xs mt-1">Visual systems that last</div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white text-xs font-semibold">From $1,200</span>
                <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      {/* ── Scrolling bottom ticker ── */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200/50 dark:border-gray-700/50 overflow-hidden h-10 flex items-center" aria-hidden="true">
        <div className="wd-ticker flex gap-12 whitespace-nowrap text-xs uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
          {Array(6)
            .fill(['Web Design', 'UI Systems', 'Motion', 'Branding', 'Development', 'Strategy'])
            .flat()
            .map((t, i) => (
              <span key={i}>{t} &nbsp;·&nbsp;</span>
            ))}
        </div>
      </div>
    </section>
  );
}
