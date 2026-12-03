import Image from 'next/image';
import { ReactNode } from 'react';

interface Service {
  title: string;
  description: string;
  icon: ReactNode;
  images: string;
  features: string[];
  href: string;
}

interface StackedServiceCardsProps {
  services: Service[];
}

/*
 * Server Component — zero JavaScript.
 *
 * The card stacking is `position: sticky` — already pure CSS. The previous
 * version additionally attached a framer-motion `useScroll`/`useTransform` to
 * EVERY card to scrub scale/opacity as you scrolled; each `useScroll` reads
 * layout (getBoundingClientRect) on every scroll event, which is a classic
 * forced-reflow + main-thread cost. That scroll-scrub is removed — the sticky
 * stack itself (the actual UI) is unchanged.
 */
export default function StackedServiceCards({ services }: StackedServiceCardsProps) {
  return (
    <div className="relative">
      {services.map((service, index) => (
        <div
          key={index}
          // dvh accounts for mobile browser chrome
          className="sticky h-[100dvh] min-h-[600px]"
          style={{
            top: '5vh',
            marginTop: index === 0 ? 0 : '-10vh',
            zIndex: index + 1,
          }}
        >
          <div className="h-full flex items-center justify-center px-3 sm:px-4 py-4 sm:py-6">
            <div className="w-full">
              <div className="max-w-6xl mx-auto">
                <div className="bg-white dark:bg-gray-900 rounded-3xl border-2 border-gray-200 dark:border-gray-700 overflow-hidden shadow-2xl">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    {/* Left Content */}
                    <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
                      <div className="mb-4 sm:mb-6">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
                          <div className="text-white text-2xl sm:text-3xl">{service.icon}</div>
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
                        {service.title}
                      </h3>

                      <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 flex-shrink-0 rounded-full bg-primary-500" aria-hidden="true" />
                            <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative h-48 sm:h-64 lg:h-auto lg:min-h-[400px] bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-800 dark:to-gray-900 order-1 lg:order-2">
                      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
                        <Image
                          src={service.images}
                          alt={`${service.title} services by Kodion Softwares`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 576px"
                          loading="lazy"
                          className="object-cover lg:rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
