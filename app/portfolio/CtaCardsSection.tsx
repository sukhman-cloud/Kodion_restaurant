"use client";

import { useState } from "react";
import Link from "next/link";
import SectionBadge from "@/app/components/SectionBadge";

/*
 * Client Component — only for the click-to-cycle card stack (real UI state).
 *
 * framer-motion has been removed entirely:
 *  - the stack reposition is now a GPU-composited CSS transition (transform +
 *    opacity only) that animates whenever a card's computed stack index
 *    changes — no layout animations, no springs, no per-frame work.
 *  - the infinite ✦ rotations and looping arrow animation are gone.
 *  - auto-rotation (a setInterval moving content on its own) is removed; the
 *    deck now advances only on user action, which also removes the WCAG
 *    "auto-updating content" concern.
 */

// ─── Service cards data ───────────────────────────────────────────────────────
const cards = [
  {
    id: 1,
    title: "Stand out from competitors",
    body: "We build a strong online presence that sets you apart, sharpens your positioning, and makes your brand impossible to ignore.",
    bg: "bg-gray-100 dark:bg-gray-800",
    border: "border-gray-200/60 dark:border-gray-700/60",
  },
  {
    id: 2,
    title: "Attract new clients to your site",
    body: "We craft captivating web experiences that draw in the right audience and compel them to reach out for your services.",
    bg: "bg-primary-500/10 dark:bg-primary-500/20",
    border: "border-primary-500/20 dark:border-primary-500/30",
  },
  {
    id: 3,
    title: "Convert visitors into customers",
    body: "Strategic UX and persuasive design that guides every visitor through a seamless journey — from first click to signed contract.",
    bg: "bg-secondary-500/10 dark:bg-secondary-500/20",
    border: "border-secondary-500/20 dark:border-secondary-500/30",
  },
  {
    id: 4,
    title: "Launch fast, iterate smarter",
    body: "From wireframe to live site in weeks. We ship lean, test early, and refine based on real user feedback — no endless revisions.",
    bg: "bg-gray-100 dark:bg-gray-800",
    border: "border-gray-200/60 dark:border-gray-700/60",
  },
];

// ─── Single stacked card ──────────────────────────────────────────────────────
function ServiceCard({
  card,
  stackIndex,
  total,
}: {
  card: typeof cards[0];
  stackIndex: number;
  total: number;
}) {
  const isTop = stackIndex === 0;
  const scale = 1 - stackIndex * 0.04;
  const yOffset = stackIndex * 14;
  const xOffset = stackIndex * 6;
  const rotation =
    stackIndex === 0 ? 0 : stackIndex % 2 === 0 ? stackIndex * 3 : -(stackIndex * 2);

  return (
    <div
      aria-hidden={stackIndex > 2 || undefined}
      className={`absolute inset-0 rounded-2xl border ${card.bg} ${card.border} backdrop-blur-sm overflow-hidden transition-[transform,opacity] duration-500 ease-out`}
      style={{
        transform: `translate3d(${xOffset}px, ${yOffset}px, 0) scale(${scale}) rotate(${rotation}deg)`,
        transformOrigin: "50% 100%",
        zIndex: total - stackIndex,
        opacity: stackIndex > 2 ? 0 : 1,
      }}
    >
      {/* asterisk / sparkle top */}
      <div className="absolute top-5 left-5">
        <span className="text-xl font-black text-primary-500 select-none block">✦</span>
      </div>

      {/* content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        {!isTop && stackIndex === 1 && (
          <span className="text-5xl font-black text-primary-500/30 leading-none select-none">&quot;</span>
        )}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug">
          {card.title}
        </h3>
        {isTop && (
          <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
            {card.body}
          </p>
        )}
        {isTop && (
          <div className="mt-3 flex items-center gap-1.5">
            <div className="flex gap-1">
              {cards.map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full ${
                    i === 0
                      ? "w-4 h-1.5 bg-gradient-to-r from-primary-500 to-secondary-500"
                      : "w-1.5 h-1.5 bg-gray-300 dark:bg-gray-700"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────
export default function CtaCardsSection() {
  const [stack, setStack] = useState(cards);

  // Cycle the top card to the bottom of the deck.
  const cycleNext = () => {
    setStack((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-950 relative overflow-hidden">
      {/* ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-primary-500/8 dark:bg-primary-500/10 blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary-500/8 dark:bg-secondary-500/10 blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6">
        {/* ── Eyebrow ── */}
        <div className="flex items-center justify-center mb-14">
          <SectionBadge title="Work with us" />
        </div>

        {/* ── Dark CTA card + stacked cards ── */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          {/* LEFT — dark CTA card */}
          <div className="relative flex-1 rounded-3xl bg-gray-900 dark:bg-black border border-gray-700/60 dark:border-gray-800 p-10 flex flex-col justify-between overflow-hidden min-h-[380px]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-secondary-500/5 pointer-events-none" />

            <span className="text-3xl font-black text-white/60 select-none block mb-auto" aria-hidden="true">
              ✦
            </span>

            <div className="mt-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                Need a{" "}
                <span className="italic inline pr-5 text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">
                  solution?
                </span>
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed max-w-sm mb-8">
                Every project is unique and deserves real attention. Let&apos;s take the time to talk,
                identify your needs, and turn your vision into software that drives results.
              </p>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold tracking-wide backdrop-blur-sm transition-[transform,background-color] duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                Tell us about your project
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT — stacked cycling cards */}
          <div className="relative w-full lg:w-[380px] min-h-[380px]">
            <div className="relative w-full h-[380px]">
              {stack.map((card, stackIndex) => (
                <ServiceCard
                  key={card.id}
                  card={card}
                  stackIndex={stackIndex}
                  total={stack.length}
                />
              ))}
              {/* Single accessible control layered over the deck. */}
              <button
                type="button"
                onClick={cycleNext}
                aria-label="Show the next service card"
                className="absolute inset-0 z-50 rounded-2xl cursor-pointer focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              />
            </div>

            <p className="text-center text-xs text-gray-600 dark:text-gray-400 mt-10 tracking-wide">
              Click the card to cycle · {stack.length} services
            </p>
          </div>
        </div>

        {/* ── Bottom strip ── */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200/50 dark:border-gray-800 pt-8">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Ready to build something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500 font-semibold">
              extraordinary?
            </span>
          </p>
          <div className="flex items-center gap-5 text-gray-600 dark:text-gray-400 uppercase tracking-widest">
            {["UI Design", "Branding", "Development", "Motion"].map((tag) => (
              <span key={tag} className="text-[11px] sm:text-[13px]">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
