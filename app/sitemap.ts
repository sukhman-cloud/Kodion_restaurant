import { MetadataRoute } from "next";
import { blogs } from "./data/blogs";

const SITE_URL = "https://kodionsoftwares.com";

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

interface RouteConfig {
  path: string;
  priority: number;
  changeFrequency: ChangeFreq;
  lastModified?: Date;
}

const routes: RouteConfig[] = [
  // Homepage
  { path: "", priority: 1.0, changeFrequency: "weekly", lastModified: new Date("2026-04-28") },

  // High-value primary pages
  { path: "/services", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/portfolio", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/about", priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/business-models", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // High-value service pages (core offerings)
  { path: "/services/custom-software-development", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-06-05") },
  { path: "/services/web-development", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/mobile-app-development", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/ai-development", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/ai-automation", priority: 0.9, changeFrequency: "monthly", lastModified: new Date("2026-06-05") },
  { path: "/services/erp-development", priority: 0.85, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/cloud-services", priority: 0.85, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/web-design", priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/digital-marketing", priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/database", priority: 0.8, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/devops", priority: 0.75, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // Specialty AI / cloud sub-services
  { path: "/services/machine-learning", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/nlp", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/computer-vision", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/aws", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // Marketing sub-services
  { path: "/services/seo", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/ppc", priority: 0.65, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/content-marketing", priority: 0.65, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/marketing-automation", priority: 0.65, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // Web technologies hub + sub-pages
  { path: "/services/web-technologies", priority: 0.75, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/web-technologies/react", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/web-technologies/nextjs", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/web-technologies/nodejs", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/web-technologies/wordpress", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/web-technologies/flutter", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/services/web-technologies/react-native", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // Hire pages (commercial intent)
  { path: "/hire/developers", priority: 0.85, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/hire/designers", priority: 0.75, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/hire/project-managers", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // Industries
  { path: "/industries/ecommerce", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/industries/education", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/industries/healthcare", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/industries/food-restaurant", priority: 0.7, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // Business models
  { path: "/business-models/fixed-price", priority: 0.65, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/business-models/time-material", priority: 0.65, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
  { path: "/business-models/dedicated-team", priority: 0.65, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },

  // Lower-frequency content pages
  { path: "/blog", priority: 0.6, changeFrequency: "weekly", lastModified: new Date("2026-04-28") },
  { path: "/careers", priority: 0.5, changeFrequency: "monthly", lastModified: new Date("2026-04-28") },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: route.lastModified ?? new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogs.map((blog) => ({
    url: `${SITE_URL}/blog/${blog.slug}`,
    lastModified: new Date(blog.date),
    changeFrequency: "monthly",
    priority: 0.55,
  }));

  return [...staticEntries, ...blogEntries];
}
