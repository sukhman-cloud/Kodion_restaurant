import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { blogs } from '@/app/data/blogs';
import { buildBlogPosting } from '@/app/lib/schema';
import { SITE_URL } from '@/app/data/businessInfo';
import BlogDetailContent from './BlogDetailContent';

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return { title: 'Blog Not Found' };
  }

  const title = `${blog.title} | Kodion Softwares`;
  const url = `${SITE_URL}/blog/${slug}`;

  return {
    title,
    description: blog.excerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'article',
      url,
      siteName: 'Kodion Softwares',
      locale: 'en_IN',
      title: blog.title,
      description: blog.excerpt,
      images: [
        { url: blog.image, width: 1200, height: 630, alt: blog.title },
      ],
      publishedTime: new Date(blog.date).toISOString(),
      authors: [blog.author.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.excerpt,
      images: [blog.image],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const postingSchema = buildBlogPosting(blog);

  return (
    <>
      <Script
        id={`blogposting-schema-${blog.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postingSchema) }}
      />
      <BlogDetailContent blog={blog} />
    </>
  );
}
