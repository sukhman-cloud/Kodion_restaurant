import Link from 'next/link';
import { industries } from '../data/industryData';

/*
 * Server Component — ships zero client-side JavaScript.
 *
 * This page is non-interactive (a grid of links + a CTA), so it does not need
 * to be a Client Component. It previously used framer-motion (`motion` +
 * `useInView`) purely for entrance/hover effects, which forced the whole page
 * to hydrate. Those are now pure CSS:
 *   - hover lift / scale / colour  → Tailwind `group-hover:` + `hover:` utils
 *   - the shared <PageHero>/<ContentSection> client components are inlined as
 *     plain server markup so framer-motion is no longer pulled into the route.
 * The react-icons glyphs are rendered to static SVG on the server.
 */

// Local server-rendered badge — keeps the file self-contained and JS-free.
function Badge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 dark:border-white/10 dark:bg-white/[0.03]">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fb923c"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
        <path d="M12 12l9-5M12 12v10M12 12L3 7" />
      </svg>
      <span className="text-primary-700 dark:text-primary-300 font-semibold text-sm uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

export default function IndustriesContent() {
  return (
    <main className="min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative flex items-center justify-center overflow-hidden pt-20 min-h-[500px] md:min-h-[600px]">
        {/* Decorative glows — static (no JS animation), so no main-thread cost. */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-40 -left-40 w-[700px] h-[700px] bg-gradient-radial from-primary-500/25 via-primary-500/10 to-transparent rounded-full blur-2xl opacity-70" />
          <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-gradient-radial from-secondary-500/25 via-secondary-500/10 to-transparent rounded-full blur-2xl opacity-70" />
        </div>

        <div className="relative container mx-auto px-4 lg:px-8 py-12 sm:py-16 md:py-20 text-center">
          <div className="mb-4">
            <Badge label="Industries" />
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Industries We Serve
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-5xl mx-auto mb-8">
            We deliver tailored software solutions across a wide range of
            industries. Explore our expertise and see how we help businesses in
            your sector succeed.
          </p>
        </div>
      </section>

      {/* ── Industry grid ─────────────────────────────────────── */}
      {/* cv-auto skips render/paint work for this below-the-fold section until scrolled near. */}
      <section className="py-16 bg-white dark:bg-[#0a0a0a] cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <div className="text-center mb-4 md:mb-6">
            <div className="mb-3">
              <Badge label="Sectors We Specialize In" />
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
              Our Industry Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="block h-full"
                >
                  <div className="group relative h-full bg-white dark:bg-black rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:-translate-y-2 hover:scale-[1.02]">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="relative z-10">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="text-white text-2xl" />
                      </div>

                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-500 transition-colors duration-300">
                        {industry.name}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                        {industry.shortDescription}
                      </p>

                      <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        {industry.projects.length} Projects
                      </div>

                      <div className="flex items-center text-primary-500 font-semibold group-hover:gap-2 transition-all duration-300">
                        View Projects
                        <span className="ml-2 group-hover:ml-0 transition-all duration-300">
                          &rarr;
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-[#0a0a0a] dark:to-[#111111] cv-auto">
        <div className="mx-auto px-3 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Don&apos;t See Your Industry?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
              We work across many more verticals. Let&apos;s discuss how we can
              build the perfect solution for your business.
            </p>
            <div>
              <Link
                href="/contact"
                className="inline-block px-8 py-4 rounded-lg font-semibold text-white bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 hover:scale-105 transition-transform duration-300"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
