/** Three primary Calendly event types for this site. */
export const CALENDLY_EVENTS = {
  showing: 'https://calendly.com/drjanduffy/showing',
  buyer: 'https://calendly.com/drjanduffy/buyer-consultation-30-min',
  listing: 'https://calendly.com/drjanduffy/listing-consultation',
} as const;

export type CalendlyEvent = keyof typeof CALENDLY_EVENTS;

export const CALENDLY_LABELS: Record<CalendlyEvent, string> = {
  showing: 'Book a Private Showing',
  buyer: 'Book a Buyer Consultation',
  listing: 'Book a Listing Consultation',
};

export function calendlyEventForPath(pathname: string): CalendlyEvent {
  if (pathname.startsWith('/sell-your-home-to-buy-at-kestrel-village')) return 'listing';
  if (pathname.startsWith('/market-report')) return 'listing';
  if (pathname.startsWith('/investment')) return 'listing';
  if (pathname.startsWith('/financing')) return 'buyer';
  if (pathname.startsWith('/new-construction-guide')) return 'buyer';
  if (pathname.startsWith('/why-representation')) return 'buyer';
  if (pathname.startsWith('/relocation')) return 'buyer';
  if (pathname.startsWith('/about')) return 'buyer';
  if (pathname.startsWith('/contact')) return 'showing';
  return 'showing';
}

/** Booking URL with UTMs; utm_source = bare domain for the Calendly → FUB worker. */
export function calendlyUrl(
  pathname: string,
  medium: string,
  event: CalendlyEvent = calendlyEventForPath(pathname)
): string {
  const path = pathname.replace(/^\/|\/$/g, '');
  const params = new URLSearchParams({
    hide_gdpr_banner: '1',
    utm_source: 'kestrelvillage.com',
    utm_medium: medium,
    utm_campaign: path || 'home',
  });
  return `${CALENDLY_EVENTS[event]}?${params.toString()}`;
}
