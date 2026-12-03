import type { Metadata } from 'next';
import Script from 'next/script';
import { SITE_URL } from '@/app/data/businessInfo';
import BlogListContent from './BlogListContent';
import { blogs } from '@/app/data/blogs';
import { buildBlogList } from '@/app/lib/schema';

const TITLE = 'Software Development Blog — Web, Mobile & AI | Kodion';
const DESCRIPTION =
  'Expert articles on custom software development, AI solutions, mobile apps & cloud tech from the Kodion Softwares team. Read the latest insights.';
const PATH = '/blog';

const blogListSchema = buildBlogList(blogs);

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // keywords: 'software development blog, custom software insights, AI development articles, web development tips, mobile app development guide, Kodion blog',
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: `${SITE_URL}${PATH}`,
    siteName: 'Kodion Softwares',
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Kodion Softwares Software Development Blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function BlogPage() {
  return (
    <>
      <Script
        id="blog-list-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <BlogListContent />
    </>
  );
}
