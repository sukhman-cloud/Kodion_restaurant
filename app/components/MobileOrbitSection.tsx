import { FaAndroid, FaApple, FaReact, FaMobileAlt } from 'react-icons/fa';
import { SiFlutter, SiKotlin, SiSwift } from 'react-icons/si';
import SectionBadge from './SectionBadge';

/*
 * Server Component — zero JavaScript.
 *
 * The orbiting tech icons previously used framer-motion: 6 icons × 2 nested
 * `motion.div`s each = 12 infinite JS-driven `rotate` animation loops, plus
 * `whileInView` observers on the headers. Those are replaced with a single
 * GPU-composited CSS keyframe (`transform: rotate`) — each orbit gets its
 * duration/direction/start-offset from inline style, so no JS runs at all.
 */

const orbitingTechs = [
  { icon: <FaReact />, label: 'React Native', color: '#61DAFB', darkColor: '#61DAFB' },
  { icon: <SiFlutter />, label: 'Flutter', color: '#02569B', darkColor: '#54C5F8' },
  { icon: <FaAndroid />, label: 'Android', color: '#3DDC84', darkColor: '#3DDC84' },
  { icon: <FaApple />, label: 'iOS', color: '#333333', darkColor: '#ffffff' },
  { icon: <SiKotlin />, label: 'Kotlin', color: '#7F52FF', darkColor: '#B794F6' },
  { icon: <SiSwift />, label: 'Swift', color: '#F05138', darkColor: '#F05138' },
];

const orbitRadii = [80, 130, 180];

export default function MobileOrbitSection() {
  return (
    <section className="py-16 px-4 bg-gray-50 dark:bg-[#0a0a0a] overflow-hidden">
      {/* GPU-composited orbit keyframe — replaces 12 framer-motion loops. */}
      <style>{`@keyframes mobOrbit { to { transform: rotate(360deg); } }`}</style>

      <div>
        <div className="text-center mb-12 md:mb-16">
          <SectionBadge title="EASY INTEGRATION" className="mb-3" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Expert Mobile App Development Ecosystem
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 max-w-7xl mx-auto">
          {/* Left - Orbital Animation */}
          <div className="relative w-full lg:w-1/2 flex items-center justify-center">
            <div className="relative w-[460px] h-[460px] max-w-full aspect-square">
              {/* Card background */}
              <div className="absolute inset-0 bg-white dark:bg-gradient-to-br dark:from-gray-900 dark:via-black dark:to-gray-900 rounded-3xl shadow-xl dark:shadow-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
                  style={{
                    backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
              </div>

              {/* Orbit rings */}
              {orbitRadii.map((radius, i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className="absolute border border-gray-200 dark:border-gray-500/40 rounded-full"
                  style={{
                    width: radius * 2,
                    height: radius * 2,
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              ))}

              {/* Center icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.25)] dark:shadow-[0_0_40px_rgba(249,115,22,0.4)]">
                  <FaMobileAlt className="text-white text-2xl" aria-hidden="true" />
                </div>
              </div>

              {/* Orbiting tech icons — CSS-driven */}
              {orbitingTechs.map((tech, index) => {
                const orbitIndex = index < 2 ? 0 : index < 4 ? 1 : 2;
                const radius = orbitRadii[orbitIndex];
                const posInOrbit = index < 2 ? index : index < 4 ? index - 2 : index - 4;
                const baseAngle = (posInOrbit / 2) * 360;
                const duration = 18 + orbitIndex * 6;
                const cw = orbitIndex % 2 === 0;
                // Negative delay starts the orbit pre-advanced to the base angle.
                const delay = `${-(baseAngle / 360) * duration}s`;
                const orbitAnim = `mobOrbit ${duration}s linear infinite`;

                return (
                  <div key={tech.label} className="absolute z-20" style={{ top: '50%', left: '50%' }}>
                    <div
                      style={{
                        animation: orbitAnim,
                        animationDirection: cw ? 'normal' : 'reverse',
                        animationDelay: delay,
                      }}
                    >
                      <div style={{ transform: `translateX(${radius}px) translateY(-50%)` }}>
                        <div
                          className="group relative flex items-center justify-center"
                          style={{
                            animation: orbitAnim,
                            animationDirection: cw ? 'reverse' : 'normal',
                            animationDelay: delay,
                          }}
                        >
                          <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-md dark:shadow-lg bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-700/50">
                            <span className="text-lg dark:hidden" style={{ color: tech.color }}>
                              {tech.icon}
                            </span>
                            <span className="text-lg hidden dark:inline" style={{ color: tech.darkColor }}>
                              {tech.icon}
                            </span>
                          </div>
                          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] text-gray-600 dark:text-gray-300 font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            {tech.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Ambient glow */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary-500/5 dark:bg-primary-500/10 rounded-full blur-3xl" aria-hidden="true" />
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent-500/5 dark:bg-accent-500/10 rounded-full blur-3xl" aria-hidden="true" />
            </div>
          </div>

          {/* Right - Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="sm:text-left text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                All Major Platforms,
                <br />
                <span className="bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 bg-clip-text text-transparent">
                  One Expert Team
                </span>
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                Our mobile development expertise spans across all major platforms and frameworks. We integrate seamlessly with your existing tools and systems, streamlining your workflow from design to deployment.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-5 pt-2">
              {[
                { label: 'Cross-Platform', desc: 'Build once, deploy everywhere' },
                { label: 'Native Performance', desc: 'Optimized for each platform' },
                { label: 'Fast Delivery', desc: 'Agile development cycles' },
                { label: 'Scalable Architecture', desc: 'Grows with your business' },
              ].map((item) => (
                <div key={item.label} className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-md">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {item.label}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
