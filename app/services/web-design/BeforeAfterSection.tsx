import { afterItems, beforeItems, scatteredTools } from '@/app/data/services';
import SectionBadge from '@/app/components/SectionBadge';

/*
 * Server Component — zero JavaScript.
 *
 * All framer-motion was entrance/hover effect only: `whileInView` observers on
 * every list item and card, plus `whileHover` springs on the scattered tools.
 * The entrances are dropped and the tool hover is a GPU-composited CSS
 * transform transition. The layout and content are unchanged.
 */

function ListItem({ text, type }: { text: string; type: 'before' | 'after' }) {
  const isBefore = type === 'before';
  const [first, ...rest] = text.split(' ');

  return (
    <li className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300">
      <span
        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
          isBefore
            ? 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
            : 'bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400'
        }`}
        aria-hidden="true"
      >
        {isBefore ? '✕' : '✓'}
      </span>
      <span>
        <span
          className={`font-semibold underline underline-offset-2 decoration-dotted ${
            isBefore
              ? 'decoration-red-400 text-gray-900 dark:text-white'
              : 'decoration-primary-500 text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500'
          }`}
        >
          {first}
        </span>{' '}
        {rest.join(' ')}
      </span>
    </li>
  );
}

export default function BeforeAfterSection() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-950 relative overflow-hidden cv-auto">
      {/* ambient glows */}
      <div aria-hidden="true" className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-red-500/5 dark:bg-red-500/8 blur-[120px] pointer-events-none" />
      <div aria-hidden="true" className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-primary-500/8 dark:bg-primary-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex justify-center mb-4">
            <SectionBadge title="Why choose us" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Quit the design chaos
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-base max-w-5xl mx-auto">
            Managing a web design project shouldn&apos;t be this painful — let&apos;s fix that together.
          </p>
        </div>

        {/* Visual cards row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
          {/* Before card — scattered tools */}
          <div className="rounded-2xl bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 p-8 flex items-center justify-center min-h-[160px] relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 bg-red-500/3 dark:bg-red-500/5 pointer-events-none" />
            <div className="flex items-center gap-3 flex-wrap justify-center">
              {scatteredTools.map((t, i) => (
                <div
                  key={t.label}
                  className={`w-12 h-12 rounded-xl ${t.bg} border border-gray-200/60 dark:border-gray-700/60 shadow-sm flex items-center justify-center text-xl cursor-default select-none transition-transform duration-300 hover:scale-110 hover:rotate-0 ${
                    i % 2 === 0 ? 'rotate-[-3deg]' : 'rotate-[3deg]'
                  }`}
                >
                  {t.text}
                </div>
              ))}
              <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-800 border border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-500 dark:text-gray-400 text-lg font-light">
                +
              </div>
            </div>
          </div>

          {/* After card — single clean studio icon */}
          <div className="rounded-2xl bg-white/70 dark:bg-black/40 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 p-8 flex items-center justify-center min-h-[160px] relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 pointer-events-none" />
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg flex items-center justify-center transition-transform duration-300 hover:scale-105 hover:rotate-2">
              <span className="text-4xl text-white" aria-hidden="true">✦</span>
            </div>
          </div>
        </div>

        {/* Before / After divider labels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {['Before', 'After'].map((label, i) => (
            <div key={label} className="flex items-center gap-4">
              <span className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
              <span
                className={`px-5 py-1.5 rounded-full text-sm font-bold text-white ${
                  i === 0 ? 'bg-gray-700 dark:bg-gray-600' : 'bg-gradient-to-r from-primary-500 to-secondary-500'
                }`}
              >
                {label}
              </span>
              <span className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
            </div>
          ))}
        </div>

        {/* Two-column list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
          <ul className="flex flex-col gap-3.5">
            {beforeItems.map((item) => (
              <ListItem key={item} text={item} type="before" />
            ))}
          </ul>
          <ul className="flex flex-col gap-3.5 mt-6 md:mt-0">
            {afterItems.map((item) => (
              <ListItem key={item} text={item} type="after" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
