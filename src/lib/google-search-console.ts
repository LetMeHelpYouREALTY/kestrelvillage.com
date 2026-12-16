import { SITE, absoluteUrl } from '@/lib/site';

/** Values referenced in metadata, robots, llms.txt — use www property in GSC. */
export const GOOGLE_SEARCH_CONSOLE = {
  propertyUrl: SITE.domain,
  canonicalHost: 'www.kestrelvillage.com',
  sitemapUrl: absoluteUrl('/sitemap.xml'),
  robotsUrl: absoluteUrl('/robots.txt'),
  llmsUrl: absoluteUrl('/llms.txt'),
  /** GA4 measurement ID (link property in Search Console → Settings → Associations). */
  ga4MeasurementId: 'G-XQ8YL4EWTR',
} as const;