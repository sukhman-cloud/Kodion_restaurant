interface Module {
  title: string;
  icon: React.ReactNode;
  description: string;
  features?: string[];
}

interface ERPModulesSectionProps {
  modules: Module[];
}

/*
 * Server Component.
 *
 * framer-motion (`motion.div` + per-card `whileInView`) is removed — it forced
 * this list to be a Client Component and attached an IntersectionObserver per
 * card. The hover treatment is pure CSS (`group-hover` / `hover:scale`), so the
 * grid now renders entirely on the server with no hydration.
 */
export default function ERPModulesSection({ modules }: ERPModulesSectionProps) {
  return (
    <div className="container py-16 md:py-16 mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {modules.map((module) => (
        <div
          key={module.title}
          className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-primary-500/40 via-purple-500/30 to-secondary-500/40 hover:scale-[1.04] transition-transform duration-500"
        >
          <div className="relative h-full rounded-2xl bg-white dark:bg-slate-900 p-8 border border-gray-200 dark:border-white/10 overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-shadow duration-500">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/10 pointer-events-none" />

            <div className="mb-5">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300">
                {module.icon}
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors duration-300">
              {module.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5">
              {module.description}
            </p>

            {(module.features?.length ?? 0) > 0 && (
              <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {module.features!.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary-500 mt-1" aria-hidden="true">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
