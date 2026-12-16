/** Canonical NAP + contact — must match GBP / schema everywhere. */
export const SITE = {
  name: 'Kestrel Village Homes | Dr. Jan Duffy',
  brand: 'Kestrel Village',
  domain: 'https://www.kestrelvillage.com',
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
  geo: { latitude: 36.2468, longitude: -115.328 },
  hours: { opens: '08:00', closes: '20:00' },
  priceRange: '$455,000 - $900,000+',
  realScoutAgentId: 'QWdlbnQtMjI1MDUw',
  gbpUrl: 'https://www.bhhsnv.com/drjanduffy',
} as const;

export const NAP_LINE = `${SITE.agent.name} · ${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode} · ${SITE.agent.phoneDisplay}`;

export function absoluteUrl(path = '/'): string {
  if (!path || path === '/') return SITE.domain;
  return `${SITE.domain}${path.startsWith('/') ? path : `/${path}`}`;
}
