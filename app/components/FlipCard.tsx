import { ReactNode } from 'react';

/*
 * Server Component. The flip / rotating-border effects are pure CSS (the
 * `flip-container`, `flipper`, `spin-border`, `delay-*` classes in globals.css);
 * the component had no state, effects or handlers, so `'use client'` only added
 * needless hydration. It now ships zero JavaScript.
 */

interface Stat {
  label: string;
  value: string;
}

interface ServiceItem {
  title: string;
  description: string;
  icon: ReactNode;
  features?: string[];
  stats?: Stat[];
}

interface FlipCardProps {
  service: ServiceItem;
  index: number;
}

const FlipCard = ({ service, index }: FlipCardProps) => {
  const delayIdx = index % 10;
  const delayClass = `delay-${delayIdx}`;

  return (
    <div className={`relative flip-container min-h-80 ${delayClass}`}>
      {/* rotating conic-gradient border wrapper */}
      <div className="absolute -inset-1 rounded-3xl spin-border opacity-70" />
      
      {/* inner container with padding for border visibility */}
      <div className="relative p-1 h-full">
        <div className="flipper w-full h-full">
          {/* front face */}
          <div className="flip-front w-full h-full p-8 flex flex-col justify-start bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-transparent">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-6 flex-shrink-0">
              {service.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
              {service.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed line-clamp-3">
              {service.description}
            </p>
            {service.features && service.features.length > 0 && (
              <ul className="space-y-1 text-xs">
                {service.features.slice(0, 3).map((f, i) => (
                  <li key={i} className="flex items-start text-gray-600 dark:text-gray-400">
                    <span className="text-primary-500 mr-2 flex-shrink-0">✓</span>
                    <span className="line-clamp-1">{f}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* back face */}
          <div className="flip-back w-full h-full p-8 flex flex-col justify-center items-center bg-gradient-to-br from-gray-900 to-slate-900 dark:from-slate-950 dark:to-black text-white rounded-2xl shadow-xl border border-transparent">
            {service.stats && service.stats.length > 0 ? (
              <div className="space-y-6 text-center">
                {service.stats.map((s, i) => (
                  <div key={i}>
                    <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">
                      {s.value}
                    </div>
                    <div className="text-xs opacity-75 mt-1 uppercase tracking-wide">{s.label}</div>
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-opacity-60">Stats Coming</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
