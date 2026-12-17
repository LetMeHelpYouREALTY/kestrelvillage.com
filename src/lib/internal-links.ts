/**
 * Internal backlink / hub-spoke strategy for Kestrel Village.
 *
 * Goals (SEO + AEO + GEO):
 * 1. Every page links to the entity hub (/kestrel-village) and conversion hubs (/listings, /contact).
 * 2. Localized anchor text names place + service (e.g. "luxury homes in Kestrel Village").
 * 3. Spokes cross-link to sibling intent pages (buy / sell / finance / relocate).
 * 4. Community pages link up to /communities and across to /compare + nearby spokes.
 * 5. Avoid identical sitewide link dumps — path-specific clusters of 4–6 links.
 */

export type InternalLink = {
  href: string;
  /** Visible localized anchor — keep unique where possible */
  anchor: string;
};

/** Always-on equity links (entity + conversion). */
export const CORE_HUBS: InternalLink[] = [
  {
    href: '/kestrel-village',
    anchor: 'Kestrel Village in Summerlin West',
  },
  {
    href: '/listings',
    anchor: 'Kestrel Village homes for sale',
  },
  {
    href: '/contact',
    anchor: 'Contact Dr. Jan Duffy',
  },
  {
    href: '/about',
    anchor: 'About Dr. Jan Duffy, Kestrel Village REALTOR®',
  },
];

const BY_PATH: Record<string, InternalLink[]> = {
  '/': [
    { href: '/communities', anchor: 'Eight Kestrel Village communities' },
    { href: '/why-representation', anchor: 'Why you need a buyer’s agent for new construction' },
    { href: '/new-construction-guide', anchor: 'New construction buying guide for Kestrel Village' },
    { href: '/sell-your-home-to-buy-at-kestrel-village', anchor: 'Sell your home to buy at Kestrel Village' },
  ],
  '/kestrel-village': [
    { href: '/communities', anchor: 'Browse all Kestrel Village neighborhoods' },
    { href: '/amenities', anchor: 'Kestrel Village parks and amenities' },
    { href: '/summerlin', anchor: 'Summerlin West master-planned context' },
    { href: '/neighborhood-map', anchor: 'Kestrel Village neighborhood map' },
    { href: '/listings', anchor: 'Live homes for sale near Kestrel Village' },
  ],
  '/communities': [
    { href: '/compare', anchor: 'Compare Kestrel Village communities side-by-side' },
    { href: '/builders', anchor: 'Builders in Kestrel Village' },
    { href: '/floor-plans', anchor: 'Kestrel Village floor plans' },
    { href: '/listings', anchor: 'Homes for sale in Kestrel Village' },
  ],
  '/listings': [
    { href: '/communities', anchor: 'Match listings to a Kestrel community' },
    { href: '/financing', anchor: 'Financing options for Summerlin West buyers' },
    { href: '/why-representation', anchor: 'Register before your first model visit' },
    { href: '/contact', anchor: 'Book a private showing with Dr. Jan Duffy' },
  ],
  '/about': [
    { href: '/testimonials', anchor: 'Client stories with Dr. Jan Duffy' },
    { href: '/why-representation', anchor: 'Your buyer’s agent for builder homes' },
    { href: '/kestrel-village', anchor: 'Why focus on Kestrel Village' },
    { href: '/contact', anchor: 'Schedule time with Dr. Jan Duffy' },
  ],
  '/contact': [
    { href: '/listings', anchor: 'Browse homes for sale in Kestrel Village first' },
    { href: '/why-representation', anchor: 'Call before visiting any model home' },
    { href: '/relocation', anchor: 'Relocating to Kestrel Village' },
    { href: '/about', anchor: 'Meet your Kestrel Village specialist' },
  ],
  '/why-representation': [
    { href: '/new-construction-guide', anchor: 'Step-by-step new construction path' },
    { href: '/builders', anchor: 'Kestrel Village builders overview' },
    { href: '/listings', anchor: 'See current Kestrel Village listings' },
    { href: '/contact', anchor: 'Book a buyer consultation' },
  ],
  '/new-construction-guide': [
    { href: '/why-representation', anchor: 'First-visit registration explained' },
    { href: '/financing', anchor: 'Financing a Kestrel Village new build' },
    { href: '/floor-plans', anchor: 'Compare Kestrel Village floor plans' },
    { href: '/communities', anchor: 'Pick a Kestrel Village community' },
  ],
  '/financing': [
    { href: '/new-construction-guide', anchor: 'New construction purchase steps' },
    { href: '/listings', anchor: 'Homes for sale in Kestrel Village' },
    { href: '/sell-your-home-to-buy-at-kestrel-village', anchor: 'Sell to buy at Kestrel Village' },
    { href: '/contact', anchor: 'Talk financing timing with Dr. Jan Duffy' },
  ],
  '/sell-your-home-to-buy-at-kestrel-village': [
    { href: '/market-report', anchor: 'Kestrel Village market context' },
    { href: '/listings', anchor: 'What you could buy in Kestrel Village' },
    { href: '/investment', anchor: 'Purchase strategy for Kestrel Village' },
    { href: '/contact', anchor: 'Book a listing consultation' },
  ],
  '/market-report': [
    { href: '/listings', anchor: 'Live listings show today’s asking prices' },
    { href: '/sell-your-home-to-buy-at-kestrel-village', anchor: 'Sell-to-buy timing for Kestrel Village' },
    { href: '/investment', anchor: 'Evaluate a Kestrel Village purchase' },
    { href: '/communities', anchor: 'Community-level inventory differences' },
  ],
  '/investment': [
    { href: '/market-report', anchor: 'Current pricing context for buyers' },
    { href: '/listings', anchor: 'Kestrel Village homes for sale' },
    { href: '/financing', anchor: 'Financing considerations' },
    { href: '/contact', anchor: 'Strategy call with Dr. Jan Duffy' },
  ],
  '/builders': [
    { href: '/communities', anchor: 'Communities by builder in Kestrel Village' },
    { href: '/floor-plans', anchor: 'Floor plans across Kestrel builders' },
    { href: '/why-representation', anchor: 'Why register with your own agent' },
    { href: '/new-construction-guide', anchor: 'Buying new construction the right way' },
  ],
  '/floor-plans': [
    { href: '/communities', anchor: 'Which community fits your plan' },
    { href: '/compare', anchor: 'Compare communities and specs' },
    { href: '/builders', anchor: 'Who builds in Kestrel Village' },
    { href: '/listings', anchor: 'Available homes matching your plan' },
  ],
  '/amenities': [
    { href: '/kestrel-village', anchor: 'About Kestrel Village living' },
    { href: '/neighborhood-map', anchor: 'Map parks and communities' },
    { href: '/summerlin', anchor: 'Summerlin West trails and access' },
    { href: '/listings', anchor: 'Homes near Kestrel Village amenities' },
  ],
  '/summerlin': [
    { href: '/kestrel-village', anchor: 'Kestrel Village inside Summerlin West' },
    { href: '/amenities', anchor: 'Village amenities and parks' },
    { href: '/schools', anchor: 'Nearby CCSD campus names' },
    { href: '/relocation', anchor: 'Relocate to Summerlin West' },
  ],
  '/relocation': [
    { href: '/kestrel-village', anchor: 'Start your search in Kestrel Village' },
    { href: '/new-construction-guide', anchor: 'New construction guide for movers' },
    { href: '/financing', anchor: 'Financing when relocating' },
    { href: '/listings', anchor: 'Preview homes for sale from out of town' },
  ],
  '/schools': [
    { href: '/kestrel-village', anchor: 'Homes in Kestrel Village, ZIP 89138' },
    { href: '/neighborhood-map', anchor: 'Map communities near campuses' },
    { href: '/summerlin', anchor: 'Summerlin West location context' },
    { href: '/listings', anchor: 'Kestrel Village homes for sale' },
  ],
  '/neighborhood-map': [
    { href: '/communities', anchor: 'All eight Kestrel Village communities' },
    { href: '/amenities', anchor: 'Parks and amenity locations' },
    { href: '/compare', anchor: 'Compare community specs' },
    { href: '/listings', anchor: 'Listings to tour next' },
  ],
  '/compare': [
    { href: '/communities', anchor: 'Open any Kestrel Village community page' },
    { href: '/floor-plans', anchor: 'Floor plan ranges by community' },
    { href: '/builders', anchor: 'Builder details' },
    { href: '/listings', anchor: 'See live listings after you shortlist' },
  ],
  '/testimonials': [
    { href: '/about', anchor: 'About Dr. Jan Duffy' },
    { href: '/why-representation', anchor: 'How a buyer’s agent helps with new construction' },
    { href: '/listings', anchor: 'Start your Kestrel Village search' },
    { href: '/contact', anchor: 'Book a consultation' },
  ],
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/$/, '');
  return trimmed || '/';
}

/**
 * Related internal links for a path. Community detail pages inherit /communities cluster
 * plus up-links. Dedupes by href and caps at 6 path-specific + core hubs when requested.
 */
export function getRelatedLinks(
  pathname: string,
  opts: { includeCoreHubs?: boolean; limit?: number } = {}
): InternalLink[] {
  const { includeCoreHubs = true, limit = 8 } = opts;
  const path = normalizePath(pathname);

  let specific: InternalLink[] = [];
  if (BY_PATH[path]) {
    specific = BY_PATH[path];
  } else if (path.startsWith('/communities/')) {
    const slug = path.split('/')[2] ?? '';
    specific = [
      { href: '/communities', anchor: 'All Kestrel Village communities' },
      { href: '/compare', anchor: 'Compare this community to others' },
      { href: '/builders', anchor: 'Builders serving Kestrel Village' },
      { href: '/listings', anchor: `Homes for sale near ${slug.replace(/-/g, ' ')}` },
      { href: '/why-representation', anchor: 'Register before touring this model' },
      { href: '/floor-plans', anchor: 'Floor plans across Kestrel Village' },
    ];
  } else {
    specific = [
      { href: '/communities', anchor: 'Explore Kestrel Village communities' },
      { href: '/listings', anchor: 'Kestrel Village homes for sale' },
      { href: '/why-representation', anchor: 'Your buyer’s agent for new construction' },
    ];
  }

  const seen = new Set<string>();
  const out: InternalLink[] = [];

  const push = (link: InternalLink) => {
    if (link.href === path) return;
    if (seen.has(link.href)) return;
    seen.add(link.href);
    out.push(link);
  };

  for (const l of specific) push(l);
  if (includeCoreHubs) {
    for (const l of CORE_HUBS) push(l);
  }

  return out.slice(0, limit);
}

/** Compact strip for under-hero / mid-page sections (3 links). */
export function getSectionLinks(pathname: string): InternalLink[] {
  return getRelatedLinks(pathname, { includeCoreHubs: false, limit: 3 });
}
