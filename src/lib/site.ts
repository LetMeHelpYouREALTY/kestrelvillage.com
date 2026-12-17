/** Canonical NAP + contact — must match Google Business Profile / schema everywhere. */
export const SITE = {
  /** Public site / brand name (header, OG, copyright). */
  siteTitle: 'Kestrel Village Homes By Dr. Jan Duffy',
  /** Short label when space is tight. */
  brand: 'Kestrel Village Homes',
  /** @deprecated Use siteTitle */
  name: 'Kestrel Village Homes By Dr. Jan Duffy',
  domain: 'https://www.kestrelvillage.com',
  /** Primary name on GBP listing — do not vary in visible NAP or LocalBusiness schema. */
  gbp: {
    listingName: 'Dr. Jan Duffy',
    profileUrl: 'https://www.bhhsnv.com/drjanduffy',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Dr.+Jan+Duffy+Berkshire+Hathaway+HomeServices+1980+Festival+Plaza+Drive+Las+Vegas+NV+89135',
  },
  agent: {
    name: 'Dr. Jan Duffy',
    title: 'Kestrel Village REALTOR®',
    license: 'S.0197614.LLC',
    brokerage: 'Berkshire Hathaway HomeServices Nevada Properties',
    phoneDisplay: '(725) 720-2805',
    phoneTel: '+17257202805',
    phoneE164: '+1-725-720-2805',
    email: 'jan@drjanduffy.com',
    salesNote: '$127M+ career sales',
    since: 'Licensed since 2008 · 35 years in Las Vegas',
  },
  address: {
    streetAddress: '1980 Festival Plaza Drive, Suite 300',
    addressLocality: 'Las Vegas',
    addressRegion: 'NV',
    postalCode: '89135',
    addressCountry: 'US',
  },
  /** Office / GBP map pin (Summerlin brokerage suite). */
  officeGeo: { latitude: 36.1468, longitude: -115.328 },
  /** Kestrel Village community centroid (service area, not office NAP). */
  kestrelGeo: { latitude: 36.2468, longitude: -115.328 },
  hours: { opens: '08:00', closes: '20:00' },
  priceRange: '$455,000 - $900,000+',
  realScoutAgentId: 'QWdlbnQtMjI1MDUw',
  /** @deprecated Use SITE.gbp.profileUrl */
  gbpUrl: 'https://www.bhhsnv.com/drjanduffy',
} as const;

/** Visible one-line NAP — matches GBP (not site title or brokerage). */
export const NAP_LINE = `${SITE.gbp.listingName} · ${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode} · ${SITE.agent.phoneDisplay}`;

export function absoluteUrl(path = '/'): string {
  if (!path || path === '/') return SITE.domain;
  return `${SITE.domain}${path.startsWith('/') ? path : `/${path}`}`;
}
