import { postalAddressJsonLd } from '@/lib/nap';
import { SITE, absoluteUrl } from '@/lib/site';

type FaqItem = { question: string; answer: string };

export function localBusinessSchema(overrides: Record<string, unknown> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'RealEstateAgent'],
    '@id': `${SITE.domain}/#localbusiness`,
    name: SITE.gbp.listingName,
    alternateName: 'Dr. Jan Duffy — Kestrel Village REALTOR®',
    image: `${SITE.domain}/images/consultation.jpg`,
    description:
      'Nevada REALTOR® specializing in Kestrel Village new construction home search in Summerlin West, Las Vegas.',
    url: SITE.domain,
    telephone: SITE.agent.phoneE164,
    email: SITE.agent.email,
    address: postalAddressJsonLd(),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.officeGeo.latitude,
      longitude: SITE.officeGeo.longitude,
    },
    areaServed: [
      { '@type': 'Place', name: 'Kestrel Village', address: { postalCode: '89138' } },
      { '@type': 'Place', name: 'Summerlin West' },
      { '@type': 'City', name: 'Las Vegas' },
    ],
    priceRange: SITE.priceRange,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    sameAs: [SITE.gbp.profileUrl, SITE.gbp.mapsUrl],
    parentOrganization: {
      '@type': 'Organization',
      name: SITE.agent.brokerage,
      '@id': `${SITE.domain}/#org`,
    },
    ...overrides,
  };
}

export function realEstateAgentSchema(overrides: Record<string, unknown> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${SITE.domain}/#agent`,
    name: SITE.gbp.listingName,
    alternateName: 'Dr. Jan Duffy — Kestrel Village Specialist',
    image: `${SITE.domain}/images/consultation.jpg`,
    description:
      'Luxury REALTOR® specializing in finding and negotiating Kestrel Village new construction homes in Summerlin West, Las Vegas.',
    url: SITE.domain,
    telephone: SITE.agent.phoneE164,
    email: SITE.agent.email,
    address: postalAddressJsonLd(),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.officeGeo.latitude,
      longitude: SITE.officeGeo.longitude,
    },
    areaServed: [
      { '@type': 'Place', name: 'Kestrel Village' },
      { '@type': 'Place', name: 'Summerlin West' },
      { '@type': 'Place', name: 'Las Vegas' },
    ],
    priceRange: SITE.priceRange,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    sameAs: [SITE.gbp.profileUrl, SITE.gbp.mapsUrl],
    memberOf: {
      '@type': 'Organization',
      name: SITE.agent.brokerage,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Real Estate License',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Nevada Real Estate Division',
      },
      name: `REALTOR® ${SITE.agent.license}`,
    },
    ...overrides,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function placeSchema(overrides: Record<string, unknown> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Place',
    '@id': `${SITE.domain}/kestrel-village#place`,
    name: 'Kestrel Village',
    description:
      'Master-planned luxury new-home community in Summerlin West, Las Vegas (89138), at 3,000+ ft elevation near Red Rock Canyon.',
    url: absoluteUrl('/kestrel-village'),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Las Vegas',
      addressRegion: 'NV',
      postalCode: '89138',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE.kestrelGeo.latitude,
      longitude: SITE.kestrelGeo.longitude,
    },
    containedInPlace: {
      '@type': 'Place',
      name: 'Summerlin West',
    },
    ...overrides,
  };
}

export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { '@id': `${SITE.domain}/#website` },
    about: { '@id': `${SITE.domain}/kestrel-village#place` },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE.domain}/images/hero-kestrel.jpg`,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '[data-aeo-answer="primary"]'],
    },
    significantLink: [
      absoluteUrl('/kestrel-village'),
      absoluteUrl('/listings'),
      absoluteUrl('/contact'),
      absoluteUrl('/communities'),
    ],
  };
}

export function itemListSchema(
  name: string,
  items: { name: string; path: string; position: number }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item) => ({
      '@type': 'ListItem',
      position: item.position,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
