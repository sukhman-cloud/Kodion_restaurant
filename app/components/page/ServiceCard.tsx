'use client';

import { ReactNode } from 'react';
import Link from 'next/link';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  href?: string;
  features?: string[];
  /** Accepted for API compatibility; the card no longer staggers its entrance. */
  index?: number;
  video?: string | null;
}

/*
 * framer-motion removed. The card previously ran an INFINITE `y: [0,-6,0]`
 * float animation on every instance (a permanent JS animation loop per card,
 * via `repeat: Infinity`), plus a `whileInView` IntersectionObserver and a
 * `whileHover` spring. Those are replaced with a plain CSS hover transition
 * (transform/opacity only — GPU-composited). The component stays a Client
 * Component solely for `handleAnchorClick` (same-page anchor handling).
 */
const ServiceCard = ({ title, description, icon, href, features, video }: ServiceCardProps) => {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!href) return;

    const isAnchor = href.includes('#');
    const [path, hash] = href.split('#');

    if (isAnchor) {
      const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
      const targetPath = path || currentPath;
      const isCurrentPage = currentPath === targetPath || (!path && currentPath === '/services');

      if (isCurrentPage) {
        e.preventDefault();
        if (hash) {
          const element = document.getElementById(hash);
          if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth',
            });
          }
        }
      }
    }
  };

  const CardContent = (
    <div className="group relative h-full bg-white dark:bg-black rounded-2xl p-4 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 border border-gray-100 dark:border-gray-800">
      {/* Video Background (only if video exists) */}
      {video && (
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover rounded-2xl"
        />
      )}

      {/* Dark overlay for readability */}
      {video && <div className="absolute inset-0 bg-black/70 rounded-2xl" />}

      {/* Default background if no video */}
      {!video && <div className="absolute inset-0 bg-white dark:bg-black rounded-2xl" />}

      <div className="relative z-10">
        {/* Icon */}
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-500 transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
          {description}
        </p>

        {/* Features */}
        {features && features.length > 0 && (
          <ul className="space-y-3 mb-6">
            {features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start text-sm text-gray-600 dark:text-gray-300"
              >
                <span className="text-primary-500 mr-2" aria-hidden="true">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Learn More Link */}
        {href && (
          <div className="flex items-center text-primary-500 font-semibold group-hover:gap-2 transition-all duration-300">
            Learn More
            <span className="ml-2 group-hover:ml-0 transition-all duration-300" aria-hidden="true">→</span>
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={`Learn more about ${title}`}
        className="block h-full"
        onClick={handleAnchorClick}
      >
        {CardContent}
      </Link>
    );
  }

  return CardContent;
};

export default ServiceCard;
