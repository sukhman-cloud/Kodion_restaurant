import Image from 'next/image';
import { PortfilioProjects } from '@/app/data/portfolio';

/*
 * Server Component — ships zero JavaScript.
 *
 * The previous version ran a framer-motion `useAnimationFrame` loop (~60×/s)
 * that read/wrote a motion value and pushed React state every time the dot
 * index changed. That continuous work was the single biggest source of long
 * main-thread tasks and forced reflow on the portfolio page.
 *
 * It is now a pure CSS marquee: the track is duplicated once and translated
 * -50% with a GPU-composited `transform` keyframe. It pauses on hover, and the
 * global `prefers-reduced-motion` rule in globals.css stops it for users who
 * ask for reduced motion. No JS, no hydration, no per-frame work.
 */

// One extra copy is enough for a seamless -50% loop.
const marqueeCards = [...PortfilioProjects, ...PortfilioProjects];

export default function PlaygroundSection() {
  return (
    <section className="pt-16 pb-16 bg-gray-50 dark:bg-gray-950 overflow-hidden cv-auto">
      <style>{`
        @keyframes kodionMarquee { to { transform: translateX(-50%); } }
        .kodion-marquee-track {
          animation: kodionMarquee 42s linear infinite;
          will-change: transform;
        }
        .kodion-marquee:hover .kodion-marquee-track { animation-play-state: paused; }
      `}</style>

      {/* ── Heading ── */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            We craft unique experiences and push creative boundaries.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500">
              Here&apos;s a glimpse of our work.
            </span>
          </h2>
        </div>
      </div>

      {/* ── CSS marquee ── */}
      <div className="kodion-marquee relative select-none">
        <div className="kodion-marquee-track flex gap-5 w-max">
          {marqueeCards.map((p, i) => {
            const isClone = i >= PortfilioProjects.length;
            return (
              <div
                key={`${p.id}-${i}`}
                aria-hidden={isClone || undefined}
                className="group/card relative shrink-0 rounded-2xl overflow-hidden"
                style={{ width: 280, height: 340 }}
              >
                <Image
                  src={p.image}
                  alt={isClone ? '' : `${p.title} — ${p.subtitle}`}
                  fill
                  sizes="280px"
                  quality={75}
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                  draggable={false}
                />

                {/* gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${p.gradient} via-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300`}
                />

                {/* subtle always-present bottom vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                {/* border */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-200/60 dark:ring-gray-700/60 group-hover/card:ring-primary-500/40 transition-all duration-300" />

                {/* top meta */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-white/85 dark:bg-black/65 backdrop-blur-sm text-[11px] font-semibold text-gray-700 dark:text-gray-100 border border-gray-200/50 dark:border-gray-700/50">
                    {p.category}
                  </span>
                </div>

                {/* bottom info — slides up on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-300">
                  <p className="text-white font-bold text-lg leading-tight drop-shadow-lg">{p.title}</p>
                  <p className="text-white/85 text-xs">{p.subtitle}</p>
                </div>

                {/* always-visible title (hidden on hover) */}
                <div className="absolute bottom-4 left-5 right-5 opacity-100 group-hover/card:opacity-0 transition-opacity duration-300">
                  <p className="text-sm font-bold text-white drop-shadow">{p.title}</p>
                  <p className="text-xs text-white/85 drop-shadow">{p.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* left/right fade vignettes */}
        <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 dark:from-gray-950 to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 dark:from-gray-950 to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}
