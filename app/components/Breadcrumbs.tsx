'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaChevronRight } from 'react-icons/fa';

// Tokens that should keep specific casing rather than the default title-case.
// Source of canonical labels for slug segments that include acronyms or
// specially-cased product names (e.g. "ERP Development", "Next.js Development").
const SEGMENT_LABELS: Record<string, string> = {
  'erp-development': 'ERP Development',
  'ai-development': 'AI Development',
  'web-development': 'Web Development',
  'mobile-app-development': 'Mobile App Development',
  'web-design': 'Web Design',
  'cloud-services': 'Cloud Services',
  'digital-marketing': 'Digital Marketing',
  'web-technologies': 'Web Technologies',
  'machine-learning': 'Machine Learning',
  'computer-vision': 'Computer Vision',
  'content-marketing': 'Content Marketing',
  'marketing-automation': 'Marketing Automation',
  'social-media': 'Social Media Marketing',
  'business-models': 'Business Models',
  'fixed-price': 'Fixed Price',
  'time-material': 'Time & Material',
  'dedicated-team': 'Dedicated Team',
  'food-restaurant': 'Food & Restaurant',
  'project-managers': 'Project Managers',
  'react-native': 'React Native',
  nextjs: 'Next.js',
  nodejs: 'Node.js',
  nlp: 'NLP',
  aws: 'AWS',
  ppc: 'PPC',
  seo: 'SEO',
  devops: 'DevOps',
  database: 'Database',
};

const ACRONYMS = new Set(['ai', 'erp', 'nlp', 'aws', 'gcp', 'ppc', 'seo', 'ui', 'ux', 'api', 'css', 'html', 'sql', 'crm', 'cms', 'saas']);

const formatSegment = (segment: string) => {
  const lookup = SEGMENT_LABELS[segment.toLowerCase()];
  if (lookup) return lookup;
  return segment
    .split('-')
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) return lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === '/') return null;

  const segments = pathname.split('/').filter(Boolean);

  const crumbs = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    const label = formatSegment(segment);
    const isLast = index === segments.length - 1;
    return { href, label, isLast };
  });

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kodionsoftwares.com/' },
      ...crumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: crumb.label,
        item: `https://kodionsoftwares.com${crumb.href}`,
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="hidden flex items-center justify-center gap-2 text-sm flex-wrap"
      >  
        <Link
          href="/"
          className="text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors"
        >
          Home
        </Link>
        {crumbs.map((crumb) => (
          <span key={crumb.href} className="flex items-center gap-2">
            <FaChevronRight
              className="text-[10px] text-gray-400 dark:text-gray-500"
              aria-hidden="true"
            />
            {crumb.isLast ? (
              <span
                aria-current="page"
                className="text-gray-900 dark:text-gray-200 font-medium"
              >
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="text-gray-500 dark:text-gray-400 hover:text-primary-500 transition-colors"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
