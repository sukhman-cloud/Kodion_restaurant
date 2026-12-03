'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import SectionBadge from './SectionBadge';

/*
 * Client Component — genuine interactive carousel (active index, auto-advance,
 * click navigation).
 *
 * framer-motion has been removed. Card positioning is now driven by CSS
 * `transform` + `opacity` transitions (GPU-composited) instead of per-frame JS
 * springs. The previous version also animated `filter: brightness` and the
 * dot `width` — both non-composited; brightness is replaced with opacity and
 * the dots transition a small fixed-range width on click only.
 */

const cards = [
  {
    id: 1,
    img: '/images/service-web-development.webp',
    title: 'Custom Web Development',
    tag: 'DEVELOPMENT',
    desc: 'Scalable, performant web apps built with modern frameworks like Next.js, React & Node.',
  },
  {
    id: 2,
    img: '/images/service-ui-ux-design.webp',
    title: 'UI/UX Design Systems',
    tag: 'DESIGN',
    desc: 'Pixel-perfect interfaces and design systems that create seamless user experiences.',
  },
  {
    id: 3,
    img: '/images/service-api-backend.webp',
    title: 'API & Backend Engineering',
    tag: 'BACKEND',
    desc: 'Robust REST & GraphQL APIs, microservices and cloud-native infrastructure at scale.',
  },
  {
    id: 4,
    img: '/images/service-ecommerce.webp',
    title: 'E-Commerce Solutions',
    tag: 'E-COMMERCE',
    desc: 'End-to-end storefronts with payment integration, analytics, and conversion optimization.',
  },
  {
    id: 5,
    img: '/images/service-ai-interfaces.webp',
    title: 'AI-Powered Interfaces',
    tag: 'AI & ML',
    desc: 'Intelligent dashboards and interfaces powered by machine learning models and LLMs.',
  },
];

/* Card position per state — transform + opacity only (GPU-composited). */
const stateStyles = {
  center: { x: '0%', scale: 1, zIndex: 5, opacity: 1, rotateY: 0 },
  left: { x: '-72%', scale: 0.85, zIndex: 4, opacity: 0.85, rotateY: 25 },
  right: { x: '72%', scale: 0.85, zIndex: 4, opacity: 0.85, rotateY: -25 },
  'far-left': { x: '-130%', scale: 0.7, zIndex: 3, opacity: 0.4, rotateY: 35 },
  'far-right': { x: '130%', scale: 0.7, zIndex: 3, opacity: 0.4, rotateY: -35 },
} as const;

type CardState = keyof typeof stateStyles;

export default function CenterCardCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const count = cards.length;
  const activeCard = cards[activeIndex];

  const getCardState = (i: number): CardState => {
    const diff = (((i - activeIndex) % count) + count) % count;
    if (diff === 0) return 'center';
    if (diff === 1) return 'right';
    if (diff === count - 1) return 'left';
    if (diff === 2) return 'far-right';
    return 'far-left';
  };

  const startAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
    // Respect reduced-motion: no auto-advancing content for those users.
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    autoRef.current = setInterval(() => {
      setActiveIndex((p) => (p + 1) % count);
    }, 4000);
  }, [count]);

  const stopAuto = useCallback(() => {
    if (autoRef.current) clearInterval(autoRef.current);
  }, []);

  useEffect(() => {
    startAuto();
    return stopAuto;
  }, [startAuto, stopAuto]);

  const goTo = (idx: number) => {
    setActiveIndex(((idx % count) + count) % count);
    startAuto();
  };

  return (
    <section
      onMouseEnter={stopAuto}
      onMouseLeave={startAuto}
      className="sm:min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center font-sans overflow-hidden relative py-16"
    >
      <style>{`
        @keyframes ccDescFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .cc-desc-fade { animation: ccDescFade 0.4s ease-out both; }
        .cc-card { transition: transform 0.55s cubic-bezier(0.34, 1.1, 0.64, 1), opacity 0.45s ease; }
      `}</style>

      {/* Static ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_45%_at_50%_65%,#ef444418_0%,#f9731610_40%,transparent_70%)]"
      />

      {/* Header */}
      <div className="text-center mb-[52px] relative z-[5] max-w-6xl px-6">
        <div className="flex justify-center mb-4">
          <SectionBadge title="What We Offer" />
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold tracking-[-0.035em] leading-[1.1] mb-[18px]">
          Web Development{' '}
          <span className="bg-[linear-gradient(135deg,#f97316_0%,#ef4444_100%)] bg-clip-text text-transparent">
            Services
          </span>
        </h2>

        <p key={activeIndex} className="cc-desc-fade text-gray-600 dark:text-gray-300 text-base leading-[1.75] mx-auto">
          {activeCard.desc}
        </p>
      </div>

      {/* Carousel Track */}
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label="Web development services"
        className="relative w-full flex items-center justify-center h-[clamp(280px,24vw,490px)] [perspective:1400px]"
      >
        {cards.map((card, i) => {
          const state = getCardState(i);
          const s = stateStyles[state];
          const isCenter = state === 'center';
          const transform = `translateX(${s.x}) scale(${s.scale}) rotateY(${s.rotateY}deg)`;

          const inner = (
            <div
              className={`rounded-[20px] overflow-hidden bg-white border border-black/[0.08] ${
                isCenter
                  ? 'shadow-[0_40px_80px_rgba(0,0,0,0.12)]'
                  : 'shadow-[0_8px_24px_rgba(0,0,0,0.07)]'
              }`}
            >
              <div className="relative overflow-hidden h-[clamp(150px,21vw,290px)]">
                <Image
                  src={card.img}
                  alt={`${card.title} — ${card.desc}`}
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 34vw, 490px"
                  quality={75}
                  loading="lazy"
                  draggable={false}
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 h-[60%] pointer-events-none bg-gradient-to-t from-black/45 to-transparent" />
                <div className="absolute top-3 left-3 bg-[linear-gradient(135deg,#f97316_0%,#ef4444_100%)] text-white text-[8.5px] font-extrabold tracking-[0.22em] py-[5px] px-[11px] rounded-full">
                  {card.tag}
                </div>
              </div>

              <div className="flex items-center justify-between gap-[10px] py-[15px] px-[18px] bg-white">
                <h3 className="text-[clamp(0.82rem,1.3vw,1rem)] font-bold tracking-[-0.02em] whitespace-nowrap overflow-hidden text-ellipsis flex-1 min-w-0 text-[#111111]">
                  {card.title}
                </h3>
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-[linear-gradient(135deg,#f97316_0%,#ef4444_100%)]">
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M7 2l5 5-5 5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
          );

          const baseClass =
            'cc-card absolute w-[clamp(230px,34vw,490px)] [transform-style:preserve-3d] select-none';

          if (isCenter) {
            return (
              <div key={card.id} style={{ transform, zIndex: s.zIndex, opacity: s.opacity }} className={baseClass}>
                {inner}
              </div>
            );
          }

          const goPrev = state === 'left' || state === 'far-left';
          return (
            <button
              key={card.id}
              type="button"
              aria-label={`Show ${card.title}`}
              onClick={() => goTo(activeIndex + (goPrev ? -1 : 1))}
              style={{ transform, zIndex: s.zIndex, opacity: s.opacity }}
              className={`${baseClass} cursor-pointer appearance-none border-0 bg-transparent p-0 text-left`}
            >
              {inner}
            </button>
          );
        })}
      </div>

      {/* Bottom controls */}
      <div className="flex items-center gap-5 mt-[34px] relative z-[5]">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => goTo(activeIndex - 1)}
          className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer text-base text-[#111111] border border-black/[0.08] bg-[#ebebeb] transition-transform hover:scale-110 active:scale-95"
        >
          <span aria-hidden="true">←</span>
        </button>

        {/* Dots — padded hit areas for touch targets */}
        <div className="flex items-center">
          {cards.map((card, i) => (
            <button
              key={card.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${card.title}`}
              aria-current={i === activeIndex ? 'true' : undefined}
              className="p-2.5 flex items-center justify-center"
            >
              <span
                className={`block h-[7px] rounded-[4px] transition-[width,background-color] duration-300 ${
                  i === activeIndex ? 'w-[26px] bg-secondary-500' : 'w-[7px] bg-gray-400 dark:bg-gray-500'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() => goTo(activeIndex + 1)}
          className="w-11 h-11 rounded-full flex items-center justify-center cursor-pointer text-base text-[#111111] border border-black/[0.08] bg-[#ebebeb] transition-transform hover:scale-110 active:scale-95"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Counter */}
      <p className="mt-[14px] text-[11px] tracking-[0.18em] font-semibold relative z-[5] text-gray-500 dark:text-white/70">
        {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
      </p>
    </section>
  );
}
