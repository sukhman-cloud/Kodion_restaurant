import {
  SITE_URL,
  PRIMARY_PHONE,
  PRIMARY_EMAIL,
  POSTAL_ADDRESS,
  GEO_COORDINATES,
  OPENING_HOURS,
  KODION_PROFILES,
} from '@/app/data/businessInfo';
import { testimonials } from '@/app/data/home';
import type { Blog } from '@/app/data/blogs';

// Stable @id anchors. Use these everywhere so cross-page entity references resolve.
export const ORG_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOGO_URL = `${SITE_URL}/kodion-softwares-logo-light.png`;

const ORG_REF = { '@id': ORG_ID } as const;

const ratingFromTestimonials = () => {
  const count = testimonials.length;
  if (count === 0) return null;
  const sum = testimonials.reduce((acc, t) => acc + t.rating, 0);
  const avg = sum / count;
  return {
    '@type': 'AggregateRating',
    ratingValue: avg.toFixed(1),
    bestRating: '5',
    worstRating: '1',
    reviewCount: String(count),
    
  } as const;
};

  // Reviews here are nested inside LocalBusiness via its `review` property, so the
  // parent IS the item reviewed. Do NOT add `itemReviewed` — on a nested review it
  // creates a directional conflict (Google Rich Results warning). `itemReviewed` is
  // only valid on standalone, top-level Review objects.
const reviewsFromTestimonials = () =>
  testimonials.map((t) => ({
    '@type': 'Review',
    reviewRating: {
      '@type': 'Rating',
      ratingValue: String(t.rating),
      bestRating: '5',
      worstRating: '1',
    },
    author: { '@type': 'Person', name: t.name },
    reviewBody: t.text,
  }));

/** Core Organization entity. Anchor for every other schema's `provider`/`publisher`. */
export const organizationNode = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Kodion Softwares',
  legalName: 'Kodion Softwares Pvt Ltd',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: LOGO_URL,
    width: 512,
    height: 512,
  },
  image: LOGO_URL,
  description:
    'Kodion Softwares is a full-service custom software development company in Mohali, India specializing in web applications, mobile apps, AI solutions, ERP, and cloud infrastructure.',
  foundingDate: '2017',
  sameAs: KODION_PROFILES,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: PRIMARY_PHONE,
    contactType: 'sales',
    email: PRIMARY_EMAIL,
    availableLanguage: ['English', 'Hindi'],
    areaServed: ['IN', 'US', 'GB', 'AE', 'AU'],
  },
} as const;

/** Physical location node. Anchored by @id so other pages can reference it. */
export const localBusinessNode = {
  '@type': 'LocalBusiness',
  '@id': LOCAL_BUSINESS_ID,
  name: 'Kodion Softwares Pvt Ltd',
  description:
    'Custom software development company specializing in web development, mobile apps, AI solutions, and UI/UX design.',
  url: `${SITE_URL}/`,
  image: LOGO_URL,
  logo: LOGO_URL,
  telephone: PRIMARY_PHONE,
  email: PRIMARY_EMAIL,
  address: POSTAL_ADDRESS,
  geo: GEO_COORDINATES,
  openingHoursSpecification: OPENING_HOURS,
  sameAs: KODION_PROFILES,
  priceRange: '$$',
  parentOrganization: ORG_REF,
  ...(ratingFromTestimonials() ? { aggregateRating: ratingFromTestimonials()! } : {}),
  review: reviewsFromTestimonials(),
};

/** WebSite node — required for Sitelinks Search Box rich result. */
export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Kodion Softwares',
  publisher: ORG_REF,
  inLanguage: 'en',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/blog?search={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
} as const;

/**
 * Global @graph emitted from the root layout. Every page on the site gets
 * Organization + LocalBusiness + WebSite in scope, so per-page schemas can
 * use `{ '@id': ORG_ID }` instead of inlining a fresh Organization object.
 */
export const globalGraph = {
  '@context': 'https://schema.org',
  '@graph': [organizationNode, localBusinessNode, websiteNode],
};

// ─── Page-level builders ──────────────────────────────────────────────

export const buildBreadcrumbList = (
  items: Array<{ name: string; url: string }>,
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

export const buildFAQPage = (
  faqs: Array<{ question: string; answer: string }>,
) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const buildService = (input: {
  name: string;
  description: string;
  url: string;
  serviceType?: string;
  areaServed?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: input.name,
  description: input.description,
  url: input.url,
  ...(input.serviceType ? { serviceType: input.serviceType } : {}),
  areaServed: input.areaServed ?? 'Worldwide',
  provider: ORG_REF,
});

export const buildItemListServices = (
  services: Array<{ name: string; description: string; url: string }>,
) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Custom Software Development Services',
  itemListElement: services.map((s, i) => ({
    '@type': 'Service',
    position: i + 1,
    name: s.name,
    description: s.description,
    url: s.url,
    provider: ORG_REF,
  })),
});

/** Parse a long-form English date like "September 30, 2025" into ISO 8601. */
const toIsoDate = (input: string) => {
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return input;
  return d.toISOString().slice(0, 10);
};

export const buildBlogPosting = (blog: Blog) => {
  const articleBody = blog.content
    .map((section) => {
      if (section.type === 'list' && section.items) return section.items.join(' ');
      return section.text ?? '';
    })
    .join('\n\n')
    .trim();

  const wordCount = articleBody.split(/\s+/).filter(Boolean).length;
  const url = `${SITE_URL}/blog/${blog.slug}`;
  const image = blog.image.startsWith('http') ? blog.image : `${SITE_URL}${blog.image}`;
  const authorAvatar = blog.author.avatar.startsWith('http')
    ? blog.author.avatar
    : `${SITE_URL}${blog.author.avatar}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#blogposting`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: blog.title,
    description: blog.excerpt,
    image: [image],
    datePublished: toIsoDate(blog.date),
    dateModified: toIsoDate(blog.date),
    author: {
      '@type': 'Person',
      name: blog.author.name,
      jobTitle: blog.author.role,
      image: authorAvatar,
    },
    publisher: ORG_REF,
    articleSection: blog.category,
    keywords: blog.category,
    wordCount,
    inLanguage: 'en',
    url,
  };
};

export const buildBlogList = (blogs: Blog[]) => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog#blog`,
  url: `${SITE_URL}/blog`,
  name: 'Kodion Softwares Software Development Blog',
  description:
    'Expert articles on custom software development, AI solutions, mobile apps, and cloud technology from the Kodion Softwares team.',
  publisher: ORG_REF,
  inLanguage: 'en',
  blogPost: blogs.map((b) => ({
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}/blog/${b.slug}#blogposting`,
    headline: b.title,
    url: `${SITE_URL}/blog/${b.slug}`,
    datePublished: toIsoDate(b.date),
    image: b.image.startsWith('http') ? b.image : `${SITE_URL}${b.image}`,
    author: { '@type': 'Person', name: b.author.name },
  })),
});

export const buildContactPage = () => ({
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${SITE_URL}/contact#contactpage`,
  url: `${SITE_URL}/contact`,
  name: 'Contact Kodion Softwares',
  description:
    "Contact Kodion Softwares to discuss your web development, mobile app, or AI project. Based in Mohali, India — serving clients worldwide.",
  inLanguage: 'en',
  isPartOf: { '@id': WEBSITE_ID },
  about: ORG_REF,
  mainEntity: { '@id': LOCAL_BUSINESS_ID },
});

export const buildAboutPage = () => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${SITE_URL}/about#aboutpage`,
  url: `${SITE_URL}/about`,
  name: 'About Kodion Softwares',
  description:
    "About Kodion Softwares — a custom software development company in Mohali, India serving 100+ clients across 25+ industries since 2017.",
  inLanguage: 'en',
  isPartOf: { '@id': WEBSITE_ID },
  about: ORG_REF,
  mainEntity: ORG_REF,
});

export const buildItemList = (input: {
  name: string;
  description?: string;
  items: Array<{ name: string; url: string; description?: string }>;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: input.name,
  ...(input.description ? { description: input.description } : {}),
  numberOfItems: input.items.length,
  itemListElement: input.items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    url: it.url,
    ...(it.description ? { description: it.description } : {}),
  })),
});
