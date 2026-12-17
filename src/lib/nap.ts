import { SITE } from '@/lib/site';

/** Schema.org PostalAddress — office NAP matching Google Business Profile. */
export function postalAddressJsonLd() {
  return {
    '@type': 'PostalAddress' as const,
    streetAddress: SITE.address.streetAddress,
    addressLocality: SITE.address.addressLocality,
    addressRegion: SITE.address.addressRegion,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.addressCountry,
  };
}

export function formatAddressLines(): string[] {
  return [
    SITE.address.streetAddress,
    `${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}`,
  ];
}

export function formatAddressOneLine(): string {
  return `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}`;
}

/** Human-readable hours line — keep in sync with GBP “Hours”. */
export function formatHoursDisplay(): string {
  const openH = Number.parseInt(SITE.hours.opens.slice(0, 2), 10);
  const closeH = Number.parseInt(SITE.hours.closes.slice(0, 2), 10);
  const fmt = (h: number) =>
    h === 0 ? '12:00 AM' : h < 12 ? `${h}:00 AM` : h === 12 ? '12:00 PM' : `${h - 12}:00 PM`;
  return `Daily ${fmt(openH)} – ${fmt(closeH)}`;
}

export function googleMapsEmbedUrl(): string {
  const q = encodeURIComponent(formatAddressOneLine());
  return `https://maps.google.com/maps?q=${q}&hl=en&z=14&output=embed`;
}

export function googleMapsDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formatAddressOneLine())}`;
}

/** GBP entity bullets for SeoAeoGeoBlock / llms.txt. */
export function gbpEntityBullets(): string[] {
  return [
    `Site: ${SITE.siteTitle}`,
    `Agent (GBP): ${SITE.gbp.listingName}`,
    `License: ${SITE.agent.license}`,
    `Phone: ${SITE.agent.phoneDisplay}`,
    `Email: ${SITE.agent.email}`,
    `Address: ${formatAddressOneLine()}`,
    `Hours: ${formatHoursDisplay()}`,
    `Service area: Kestrel Village & Summerlin West (Las Vegas NV 89138)`,
  ];
}