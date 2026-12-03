import { ReactNode } from 'react';

interface DatabaseTechCardProps {
  name: string;
  icon?: ReactNode;
  category?: string;
  description?: string;
  index?: number;
}

/*
 * Server Component. framer-motion (`whileInView` + `whileHover`) is removed:
 * the entrance observer is dropped and the hover lift is now a GPU-composited
 * CSS transition (transform/opacity only). No hydration, no JS.
 */
const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
  'SQL': { bg: 'from-blue-500/10 to-blue-600/10', border: 'border-blue-200 dark:border-blue-800', text: 'text-blue-600 dark:text-blue-400' },
  'NoSQL': { bg: 'from-green-500/10 to-emerald-600/10', border: 'border-green-200 dark:border-green-800', text: 'text-green-600 dark:text-green-400' },
  'Caching': { bg: 'from-purple-500/10 to-purple-600/10', border: 'border-purple-200 dark:border-purple-800', text: 'text-purple-600 dark:text-purple-400' },
  'Search': { bg: 'from-orange-500/10 to-red-600/10', border: 'border-orange-200 dark:border-orange-800', text: 'text-orange-600 dark:text-orange-400' },
};

const DatabaseTechCard = ({ name, icon, category, description }: DatabaseTechCardProps) => {
  const colors = category ? categoryColors[category] || categoryColors['SQL'] : categoryColors['SQL'];

  return (
    <div className="group h-full transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02]">
      <div
        className={`relative h-full p-6 rounded-xl border-2 ${colors.border} bg-gradient-to-br ${colors.bg} hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden`}
      >
        {/* animated sheen */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 dark:via-white/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-full group-hover:translate-x-full" />

        {/* content */}
        <div className="relative z-10 flex flex-col items-center text-center gap-3 h-full justify-between">
          {icon && (
            <div className={`text-4xl p-3 rounded-lg bg-white/50 dark:bg-black/30 group-hover:scale-110 transition-transform duration-300 ${colors.text}`}>
              {icon}
            </div>
          )}

          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm md:text-base">
              {name}
            </h3>

            {category && (
              <div className={`text-xs font-semibold mt-2 ${colors.text} uppercase tracking-wider`}>
                {category}
              </div>
            )}
          </div>

          {description && (
            <p className="text-xs text-gray-600 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className={`absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl ${colors.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-bl-xl`} />
      </div>
    </div>
  );
};

export default DatabaseTechCard;
