"use client";

import { useState } from "react";
import { slides, slideVisuals } from "@/app/data/portfolio";

type Node = { x: number; y: number; label: string };

/*
 * Client Component — only for the manual carousel state (current slide).
 *
 * Rewritten for performance + accessibility:
 *  - framer-motion removed entirely. Slide changes use a GPU-composited CSS
 *    fade (opacity + transform) keyed on the slide id.
 *  - the two setInterval loops are gone (auto-advance + the panel "tick").
 *    Auto-advancing content is also a WCAG concern, so the carousel is now
 *    manual — prev / next / dots.
 *  - the decorative dashboard panel is fully static. Previously it animated
 *    SVG strokeDashoffset, bar `width`, and a scanning-line `top` — all
 *    non-composited properties that forced paint/layout every frame.
 *  - all controls have accessible names; dot hit areas are padded for touch.
 */

// ─── Static progress ring ─────────────────────────────────────────────────────
function RingMeter({ value, label, size = 80 }: { value: number; label: string; size?: number }) {
  const r = size * 0.38;
  const circ = 2 * Math.PI * r;
  const fill = (value / 100) * circ;
  const cx = size / 2;
  const cy = size / 2;
  // Sanitise the gradient id — labels like "On Track" contain spaces, which
  // would break the url(#...) reference.
  const gradId = `rg-${label.replace(/\s+/g, '-')}`;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
          <circle cx={cx} cy={cy} r={r} fill="none" strokeWidth={size * 0.06} className="stroke-gray-200 dark:stroke-gray-800" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" className="[stop-color:theme(colors.primary.500)]" />
              <stop offset="100%" className="[stop-color:theme(colors.secondary.500)]" />
            </linearGradient>
          </defs>
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={size * 0.07}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ - fill}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-base font-black text-gray-900 dark:text-white leading-none">{value}</span>
          <span className="text-[8px] text-gray-400 uppercase tracking-wider mt-0.5">{label}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Static network graph ─────────────────────────────────────────────────────
function NodeGraph({ nodes, edges }: { nodes: Node[]; edges: number[][] }) {
  return (
    <div className="relative w-full h-full" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" className="[stop-color:theme(colors.primary.500)] [stop-opacity:0.4]" />
            <stop offset="100%" className="[stop-color:theme(colors.secondary.500)] [stop-opacity:0.4]" />
          </linearGradient>
        </defs>
        {edges.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#edgeGrad)"
            strokeWidth="0.8"
          />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <div
          key={i}
          className="absolute flex flex-col items-center"
          style={{ left: `${n.x}%`, top: `${n.y}%`, transform: "translate(-50%,-50%)" }}
        >
          <div
            className={`w-3 h-3 rounded-full border-2 ${
              i === 0
                ? "bg-gradient-to-br from-primary-500 to-secondary-500 border-primary-500/50 shadow-lg"
                : "bg-white dark:bg-gray-900 border-primary-500/40"
            }`}
          />
          <span className="text-[7px] text-gray-400 mt-0.5 whitespace-nowrap font-medium tracking-wide">
            {n.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Static futuristic panel ──────────────────────────────────────────────────
function FuturisticPanel({ slideIdx }: { slideIdx: number }) {
  const vis = slideVisuals[slideIdx];

  return (
    <div key={slideIdx} className="carousel-slide-in relative w-full h-[480px] select-none" aria-hidden="true">
      <div className="absolute inset-0 rounded-3xl bg-gray-900 dark:bg-black border border-gray-700/60 dark:border-gray-800 overflow-hidden shadow-2xl">
        {/* static grid lines */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/60 to-transparent" />
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary-500/15 blur-[60px]" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-secondary-500/15 blur-[50px]" />

        {/* header bar */}
        <div className="relative flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                <span key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400 font-mono ml-2 tracking-widest uppercase">
              {vis.badge}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-[10px] text-gray-400 font-mono">{vis.tag}</span>
          </div>
        </div>

        {/* content */}
        <div className="relative p-5 flex flex-col gap-4 h-[calc(100%-52px)]">
          <div className="flex items-start gap-4">
            <RingMeter value={vis.ringValue} label={vis.ringLabel} size={72} />
            <div className="flex-1 pt-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[9px] text-primary-400 uppercase tracking-widest font-bold border border-primary-500/30 rounded-full px-2 py-0.5">
                  Active
                </span>
              </div>
              <h3 className="text-white font-bold text-base leading-tight">{vis.title}</h3>
              <p className="text-gray-400 text-[10px] mt-0.5 font-mono">studio.design/projects</p>
            </div>
          </div>

          {/* metric bars (static fill) */}
          <div className="space-y-2.5">
            {vis.metrics.map((m) => (
              <div key={m.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest">{m.label}</span>
                  <span className="text-[10px] font-bold text-gray-200 font-mono">
                    {m.value}
                    {m.unit}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"
                    style={{ width: `${(m.value / m.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* node graph */}
          <div className="flex-1 relative rounded-xl border border-gray-800 bg-gray-900/60 overflow-hidden min-h-[120px]">
            <div className="absolute top-2 left-3 text-[9px] text-gray-400 uppercase tracking-widest font-mono">
              Workflow Map
            </div>
            <div className="absolute inset-0 pt-6 pb-2 px-3">
              <NodeGraph nodes={vis.nodes} edges={vis.edges} />
            </div>
          </div>

          {/* bottom pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {["Figma", "Next.js", "Tailwind", "Framer"].map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-semibold text-gray-300 border border-gray-700/60 rounded-full px-2.5 py-0.5"
              >
                {tag}
              </span>
            ))}
            <span className="ml-auto text-[9px] font-mono text-primary-400">● LIVE</span>
          </div>
        </div>
      </div>

      {/* floating mini cards */}
      <div className="absolute -top-5 -right-5 z-20 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl px-4 py-3 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-sm font-black">
            ✦
          </div>
          <div>
            <p className="text-xs font-bold text-gray-900 dark:text-white leading-none">Studio Score</p>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 leading-none">
                {vis.ringValue}
              </span>
              <span className="text-[9px] text-gray-500 dark:text-gray-400">/100</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-5 z-20 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl px-4 py-3 shadow-xl">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {["from-primary-500 to-secondary-500", "from-secondary-500 to-primary-500", "from-gray-400 to-gray-600"].map(
              (g, i) => (
                <div key={i} className={`w-6 h-6 rounded-full bg-gradient-to-br ${g} border-2 border-white dark:border-gray-900`} />
              ),
            )}
          </div>
          <div>
            <p className="text-[9px] text-gray-600 dark:text-gray-300">Team active now</p>
            <p className="text-xs font-bold text-gray-900 dark:text-white">3 designers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function HeroCarouselSection() {
  const [current, setCurrent] = useState(0);
  const total = slides.length;

  const goTo = (idx: number) => setCurrent((idx + total) % total);
  const slide = slides[current];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-950 overflow-hidden relative cv-auto">
      <style>{`
        @keyframes carouselSlideIn {
          from { opacity: 0; transform: translate3d(0, 16px, 0); }
          to   { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .carousel-slide-in {
          animation: carouselSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* ambient glows */}
      <div className="absolute top-0 right-1/3 w-[500px] h-[500px] rounded-full bg-primary-500/8 dark:bg-primary-500/10 blur-[140px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-secondary-500/8 dark:bg-secondary-500/10 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="How we work — showcase"
          className="flex flex-col lg:flex-row gap-16 items-center min-h-[480px]"
        >
          {/* LEFT — text */}
          <div className="flex-1 flex flex-col justify-center">
            <div key={slide.id} className="carousel-slide-in">
              <div className="overflow-hidden mb-6">
                <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-[1.05] tracking-tight">
                  {slide.headline[0]}
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
                    {slide.headline[1]}
                  </span>
                </h2>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed max-w-sm mb-10">
                {slide.sub}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a
                href="#projects"
                className="px-6 py-3 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold tracking-wide hover:opacity-90 transition-opacity"
              >
                View work
              </a>
              <a
                href="/contact"
                className="px-6 py-3 rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 text-sm font-semibold hover:border-primary-500/50 transition-colors"
              >
                Get a quote
              </a>
            </div>

            {/* slide nav */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                aria-label="Previous slide"
                className="w-11 h-11 rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary-500 hover:border-primary-500/40 transition-colors text-sm"
              >
                <span aria-hidden="true">←</span>
              </button>

              {/* dots — padded hit areas for touch targets */}
              <div className="flex gap-1">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1} of ${total}`}
                    aria-current={i === current ? "true" : undefined}
                    className="p-2.5 flex items-center justify-center"
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        i === current
                          ? "w-6 h-2 bg-gradient-to-r from-primary-500 to-secondary-500"
                          : "w-2 h-2 bg-gray-400 dark:bg-gray-600"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => goTo(current + 1)}
                aria-label="Next slide"
                className="w-11 h-11 rounded-full bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary-500 hover:border-primary-500/40 transition-colors text-sm"
              >
                <span aria-hidden="true">→</span>
              </button>

              <span className="text-xs text-gray-600 dark:text-gray-400 tabular-nums ml-1">
                {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* RIGHT — futuristic dashboard panel */}
          <div className="flex-1 w-full max-w-[480px] pt-8 pb-8">
            <FuturisticPanel slideIdx={current} />
          </div>
        </div>
      </div>
    </section>
  );
}
