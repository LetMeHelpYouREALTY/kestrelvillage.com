import type { MetadataRoute } from 'next';
import { getAllCommunitySlugs } from '@/data/communities';
import { SITE } from '@/lib/site';

const BASE_URL = SITE.domain;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const slugs = getAllCommunitySlugs();
  const communityUrls: MetadataRoute.Sitemap = slugs.map((slug, i) => ({
    url: `${BASE_URL}/communities/${slug}`,
    lastModified: new Date(weekAgo.getTime() + i * 3600_000),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const pages: { path: string; priority: number; freq: MetadataRoute.Sitemap[0]['changeFrequency']; lastModified: Date }[] = [
    { path: '', priority: 1, freq: 'daily', lastModified: now },
    { path: '/listings', priority: 0.95, freq: 'daily', lastModified: now },
    { path: '/kestrel-village', priority: 0.95, freq: 'weekly', lastModified: weekAgo },
    { path: '/communities', priority: 0.9, freq: 'weekly', lastModified: weekAgo },
    { path: '/contact', priority: 0.9, freq: 'monthly', lastModified: monthAgo },
    { path: '/about', priority: 0.85, freq: 'monthly', lastModified: monthAgo },
    { path: '/sell-your-home-to-buy-at-kestrel-village', priority: 0.85, freq: 'monthly', lastModified: weekAgo },
    { path: '/why-representation', priority: 0.85, freq: 'monthly', lastModified: monthAgo },
    { path: '/financing', priority: 0.85, freq: 'weekly', lastModified: weekAgo },
    { path: '/new-construction-guide', priority: 0.8, freq: 'monthly', lastModified: monthAgo },
    { path: '/builders', priority: 0.8, freq: 'weekly', lastModified: weekAgo },
    { path: '/floor-plans', priority: 0.8, freq: 'weekly', lastModified: weekAgo },
    { path: '/amenities', priority: 0.75, freq: 'monthly', lastModified: monthAgo },
    { path: '/neighborhood-map', priority: 0.75, freq: 'monthly', lastModified: monthAgo },
    { path: '/compare', priority: 0.75, freq: 'weekly', lastModified: weekAgo },
    { path: '/summerlin', priority: 0.75, freq: 'monthly', lastModified: monthAgo },
    { path: '/relocation', priority: 0.75, freq: 'monthly', lastModified: monthAgo },
    { path: '/market-report', priority: 0.75, freq: 'weekly', lastModified: weekAgo },
    { path: '/investment', priority: 0.7, freq: 'monthly', lastModified: monthAgo },
    { path: '/schools', priority: 0.7, freq: 'monthly', lastModified: monthAgo },
    { path: '/testimonials', priority: 0.7, freq: 'monthly', lastModified: monthAgo },
  ];

  return [
    ...pages.map((p) => ({
      url: `${BASE_URL}${p.path}`,
      lastModified: p.lastModified,
      changeFrequency: p.freq,
      priority: p.priority,
    })),
    ...communityUrls,
  ];
}
