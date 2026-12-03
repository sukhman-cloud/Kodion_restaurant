import type { ReactNode } from 'react';
import SectionBadge from '@/app/components/SectionBadge';

/*
 * Server Component — zero JavaScript.
 *
 * framer-motion removed:
 *  - <FeatureCard> hover state (useState) → CSS `group-hover`.
 *  - <ScoreRing> animated SVG `strokeDashoffset` (a non-composited property) →
 *    rendered at its final value statically.
 *  - the design-stack bars animated `width` (non-composited) → static width.
 *  - the pulsing "active" dot → a GPU-composited CSS opacity keyframe.
 *  - all `whileInView` entrance observers removed.
 */

function Sparkline() {
  const points = '0,60 40,50 80,40 120,28 160,38 200,18 240,28 280,12 320,20 360,8';
  return (
    <svg viewBox="0 0 360 70" className="w-full h-16" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sd-sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" className="[stop-color:theme(colors.primary.500)] [stop-opacity:0.35]" />
          <stop offset="100%" className="[stop-color:theme(colors.primary.500)] [stop-opacity:0]" />
        </linearGradient>
        <linearGradient id="sd-sparkLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" className="[stop-color:theme(colors.primary.500)]" />
          <stop offset="100%" className="[stop-color:theme(colors.secondary.500)]" />
        </linearGradient>
      </defs>
      <polyline fill="none" stroke="url(#sd-sparkLine)" strokeWidth="2" points={points} />
      <polygon fill="url(#sd-sparkFill)" points={`0,70 ${points} 360,70`} />
    </svg>
  );
}

function ScoreRing({ score, label }: { score: number; label: string }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-16">
        <svg viewBox="0 0 72 72" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="36" cy="36" r={r} fill="none" strokeWidth="4" className="stroke-gray-200 dark:stroke-gray-800" />
          <defs>
            <linearGradient id="sd-ringGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" className="[stop-color:theme(colors.primary.500)]" />
              <stop offset="100%" className="[stop-color:theme(colors.secondary.500)]" />
            </linearGradient>
          </defs>
          <circle
            cx="36"
            cy="36"
            r={r}
            fill="none"
            stroke="url(#sd-ringGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ - dash}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-gray-900 dark:text-white">
          {score}
        </span>
      </div>
      <span className="text-xs text-gray-600 dark:text-gray-400">{label}</span>
    </div>
  );
}

function FeatureCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`group relative rounded-2xl bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary-500/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      {children}
    </div>
  );
}

function LearnMore() {
  return (
    <a
      href="#"
      className="group/lm inline-flex items-center gap-1 text-xs font-semibold text-primary-600 dark:text-primary-400 hover:text-secondary-500 transition-colors mt-1"
    >
      Learn more
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        aria-hidden="true"
        className="transition-transform group-hover/lm:translate-x-0.5"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  );
}

function InnerPanel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-700/50 p-4 ${className}`}>
      {children}
    </div>
  );
}

export default function ScaleSection() {
  const projectStats = [
    { label: 'Active Projects', val: '24', dot: true },
    { label: 'Components Built', val: '340+' },
    { label: 'Pages Delivered', val: '1.2K' },
  ];

  const tools = [
    { name: 'Figma', icon: '✦', value: 'Primary', width: '90%' },
    { name: 'Framer', icon: '◈', value: 'Prototyping', width: '70%' },
    { name: 'Tailwind CSS', icon: 'T', value: 'Styling', width: '85%' },
    { name: 'Next.js', icon: 'N', value: 'Frontend', width: '80%' },
    { name: 'Webflow', icon: 'W', value: 'CMS', width: '55%' },
  ];

  const pages = ['Homepage', 'About Us', 'Services', 'Portfolio', 'Contact'];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-950 relative overflow-hidden cv-auto">
      <style>{`
        @keyframes sdPulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
        .sd-pulse { animation: sdPulse 1.5s ease-in-out infinite; }
      `}</style>

      {/* Ambient glows */}
      <div aria-hidden="true" className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-primary-500/10 blur-[130px] pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-secondary-500/10 blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="mb-14 text-center">
          <div className="mb-4">
            <SectionBadge title="Everything you need" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            Design smarter,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
              Deliver faster.
            </span>
          </h2>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1 : Project Insights */}
          <FeatureCard>
            <div className="p-6 flex flex-col gap-4">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-sm mb-1">Project insights</p>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Track active projects, delivered pages,<br />and component usage in real time.
                </p>
                <LearnMore />
              </div>

              <InnerPanel>
                <p className="text-sm font-bold text-gray-900 dark:text-white mb-3">Overview</p>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {projectStats.map((s) => (
                    <div key={s.label}>
                      <p className="text-[10px] text-gray-600 dark:text-gray-400 flex items-center gap-1 mb-0.5">
                        {s.dot && (
                          <span className="sd-pulse w-1.5 h-1.5 rounded-full bg-green-500 inline-block shrink-0" />
                        )}
                        {s.label}
                      </p>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{s.val}</p>
                    </div>
                  ))}
                </div>
                <Sparkline />
                <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">Designs shipped · Feb 2026</p>
                <div className="flex gap-6 mt-2">
                  {[
                    { cls: 'bg-primary-500', label: 'UI Screens', val: '184' },
                    { cls: 'bg-secondary-500', label: 'Revisions', val: '42' },
                  ].map((m) => (
                    <div key={m.label} className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${m.cls}`} />
                      <span className="text-[10px] text-gray-600 dark:text-gray-400">{m.label}</span>
                      <span className="text-[10px] font-bold text-gray-900 dark:text-white">{m.val}</span>
                    </div>
                  ))}
                </div>
              </InnerPanel>

              <InnerPanel>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Design Stack</span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 flex items-center gap-0.5">
                    Usage
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {tools.map((t) => (
                    <div key={t.name} className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-600 dark:text-gray-400 w-4 text-center shrink-0">
                        {t.icon}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[10px] text-gray-600 dark:text-gray-400">{t.name}</span>
                          <span className="text-[10px] font-semibold text-gray-700 dark:text-gray-300">{t.value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 shadow-sm"
                            style={{ width: t.width }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </InnerPanel>
            </div>
          </FeatureCard>

          {/* Right column */}
          <div className="flex flex-col gap-5">
            {/* Card 2 : Design Workflow */}
            <FeatureCard>
              <div className="p-6">
                <p className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                  Design workflow & prototyping
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Wireframe to high-fidelity prototype<br />with seamless handoff to developers.
                </p>
                <LearnMore />
              </div>

              <div className="mx-6 mb-6 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200/50 dark:border-gray-700/50 overflow-hidden">
                <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200/50 dark:border-gray-700/50">
                  <div className="flex gap-1">
                    {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
                      <span key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
                    ))}
                  </div>
                  {['Pages', 'Components', 'Assets'].map((t, i) => (
                    <span
                      key={t}
                      className={`text-[10px] px-2 py-0.5 rounded ${
                        i === 0 ? 'bg-primary-500/20 text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex">
                  <div className="w-28 border-r border-gray-200/50 dark:border-gray-700/50 p-2">
                    {['Layers', 'Pages'].map((h) => (
                      <div key={h} className="flex items-center justify-between mb-2">
                        <span className="text-[10px] text-gray-600 dark:text-gray-400">{h}</span>
                        <span className="text-[10px] text-gray-500 dark:text-gray-500" aria-hidden="true">+</span>
                      </div>
                    ))}
                    {pages.map((p, i) => (
                      <div
                        key={p}
                        className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] mb-0.5 ${
                          i === 2
                            ? 'bg-primary-500/20 text-primary-600 dark:text-primary-400 font-semibold'
                            : 'text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        <span aria-hidden="true">{i === 0 ? '🏠' : i === 2 ? '●' : '○'}</span>
                        <span className="truncate">{p}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex-1 p-3 bg-gray-200 dark:bg-gray-950 flex items-center justify-center min-h-[110px]">
                    <div className="text-center w-full px-2">
                      <div className="inline-flex items-center gap-1.5 bg-primary-500/20 border border-primary-500/30 rounded-full px-2 py-0.5 mb-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                        <span className="text-[9px] text-primary-600 dark:text-primary-400">Services · 1440px</span>
                      </div>
                      <div className="bg-white/60 dark:bg-white/5 rounded-lg p-2 mb-2 border border-gray-200/50 dark:border-white/5">
                        <div className="h-1.5 w-16 rounded bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-1.5" />
                        <div className="h-1 w-24 rounded bg-gray-300 dark:bg-white/20 mx-auto mb-1" />
                        <div className="h-1 w-20 rounded bg-gray-200 dark:bg-white/10 mx-auto" />
                      </div>
                      <div className="flex gap-1.5 justify-center flex-wrap">
                        {['UI', 'UX', 'Brand', 'Dev'].map((label) => (
                          <div key={label} className="bg-primary-500/20 border border-primary-500/30 rounded px-1.5 py-1">
                            <span className="text-[8px] text-primary-600 dark:text-primary-400 font-semibold">{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FeatureCard>

            {/* Card 3 : Quality Audit */}
            <FeatureCard>
              <div className="p-6">
                <p className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                  Quality & performance audit
                </p>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  Every site we ship scores top marks on<br />usability, speed, and accessibility.
                </p>
                <LearnMore />
              </div>

              <div className="mx-6 mb-6">
                <InnerPanel>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-4 h-4 rounded bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-[8px] font-black shrink-0">
                      ✦
                    </span>
                    <span className="text-xs font-bold text-gray-900 dark:text-white">Studio Design Audit</span>
                  </div>
                  <div className="flex items-center justify-around">
                    <ScoreRing score={98} label="Usability" />
                    <ScoreRing score={100} label="Speed" />
                    <ScoreRing score={97} label="Accessibility" />
                  </div>
                </InnerPanel>
              </div>
            </FeatureCard>
          </div>
        </div>
      </div>
    </section>
  );
}
