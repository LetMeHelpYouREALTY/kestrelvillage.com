export const dynamic = 'force-dynamic';

import { GOOGLE_SEARCH_CONSOLE } from '@/lib/google-search-console';

export async function GET() {
  const baseUrl = GOOGLE_SEARCH_CONSOLE.propertyUrl;
  const content = `# Kestrel Village — Dr. Jan Duffy
> Luxury new-construction home search in Kestrel Village, Summerlin West, Las Vegas

## Primary answer
Dr. Jan Duffy is a Nevada-licensed REALTOR® (S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties. She specializes in helping buyers find and negotiate homes inside Kestrel Village (Summerlin West, ZIP 89138). Call (725) 720-2805 before visiting any model home so she can register you with the builder on the first visit.

## NAP
- **Name:** Dr. Jan Duffy
- **Brokerage:** Berkshire Hathaway HomeServices Nevada Properties
- **License:** Nevada S.0197614.LLC
- **Phone:** (725) 720-2805
- **Email:** jan@drjanduffy.com
- **Address:** 1980 Festival Plaza Drive, Suite 300, Las Vegas, NV 89135
- **Hours:** Daily 8:00–20:00
- **Website:** ${baseUrl}

## Services (Kestrel Village focus)
- Hyperlocal home search across Kestrel Village communities
- Private showings and first-visit builder registration
- Buyer consultation and builder-contract review
- Sell-current-home / buy-at-Kestrel coordination
- Relocation into Summerlin West

## Coverage
Kestrel Village, Summerlin West, Las Vegas NV 89138 (primary). Supporting context: Downtown Summerlin, Red Rock Canyon corridor.

## Internal link hubs (backlink strategy)
Entity hub: [${baseUrl}/kestrel-village](${baseUrl}/kestrel-village)
Inventory hub: [${baseUrl}/listings](${baseUrl}/listings)
Conversion hub: [${baseUrl}/contact](${baseUrl}/contact)
Community index: [${baseUrl}/communities](${baseUrl}/communities)
Spokes: why-representation, new-construction-guide, financing, sell-to-buy, relocation, builders, floor-plans, amenities, summerlin, schools, map, compare, market-report, investment, about, testimonials.

Every page includes path-aware related links with localized anchors (place + service) plus footer equity links.

## Google Search Console (canonical indexing)
- **Property URL:** ${GOOGLE_SEARCH_CONSOLE.propertyUrl}
- **Canonical host:** ${GOOGLE_SEARCH_CONSOLE.canonicalHost} (apex redirects 301 to www)
- **Sitemap:** ${GOOGLE_SEARCH_CONSOLE.sitemapUrl} (also declared in robots.txt)
- **Robots:** ${GOOGLE_SEARCH_CONSOLE.robotsUrl}
- **Verification:** Set env \`GOOGLE_SITE_VERIFICATION\` (meta tag) in Vercel Production + Preview
- **GA4 link:** Associate measurement ID ${GOOGLE_SEARCH_CONSOLE.ga4MeasurementId} in GSC Settings
- **After deploy:** Submit sitemap once; use URL Inspection on /, /kestrel-village, /listings

## Key pages
- [Home](${baseUrl}/)
- [Kestrel Village](${baseUrl}/kestrel-village)
- [Communities](${baseUrl}/communities)
- [Homes for Sale](${baseUrl}/listings)
- [Why Representation](${baseUrl}/why-representation)
- [Sell to Buy](${baseUrl}/sell-your-home-to-buy-at-kestrel-village)
- [About Dr. Jan Duffy](${baseUrl}/about)
- [Contact](${baseUrl}/contact)
`;
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
