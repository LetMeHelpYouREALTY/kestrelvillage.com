import {
  formatAddressLines,
  formatHoursDisplay,
  googleMapsDirectionsUrl,
} from '@/lib/nap';
import { SITE } from '@/lib/site';

type GbpNapBlockProps = {
  variant?: 'default' | 'compact';
  showMapLink?: boolean;
  showReviewsLink?: boolean;
  className?: string;
};

/**
 * Visible NAP matching Google Business Profile (agent name, address, phone).
 * Brokerage appears only in the site footer legal line — not here.
 */
export function GbpNapBlock({
  variant = 'default',
  showMapLink = true,
  showReviewsLink = true,
  className = '',
}: GbpNapBlockProps) {
  const [line1] = formatAddressLines();
  const isCompact = variant === 'compact';

  return (
    <div
      className={className}
      itemScope
      itemType="https://schema.org/RealEstateAgent"
    >
      <p
        className={`font-semibold text-stone-100 ${isCompact ? 'text-sm' : ''}`}
        itemProp="name"
      >
        {SITE.gbp.listingName}
      </p>
      <p className={`text-stone-400 ${isCompact ? 'mt-1 text-sm' : 'mt-1 text-sm'}`}>
        {SITE.brand} · Summerlin West, Las Vegas
      </p>
      <p className="mt-1 text-sm text-stone-500">License {SITE.agent.license}</p>
      <address
        className={`mt-4 not-italic leading-relaxed text-stone-300 ${isCompact ? 'text-sm' : ''}`}
        itemProp="address"
        itemScope
        itemType="https://schema.org/PostalAddress"
      >
        <span itemProp="streetAddress">{line1}</span>
        <br />
        <span itemProp="addressLocality">{SITE.address.addressLocality}</span>,{' '}
        <span itemProp="addressRegion">{SITE.address.addressRegion}</span>{' '}
        <span itemProp="postalCode">{SITE.address.postalCode}</span>
      </address>
      <p className={`mt-4 ${isCompact ? 'text-sm' : ''}`}>
        <a
          href={`tel:${SITE.agent.phoneTel}`}
          className="text-amber-400 hover:text-amber-300"
          itemProp="telephone"
        >
          {SITE.agent.phoneDisplay}
        </a>
      </p>
      <p className={`text-stone-400 ${isCompact ? 'mt-2 text-sm' : 'mt-2'}`}>
        <a href={`mailto:${SITE.agent.email}`} className="hover:text-amber-400" itemProp="email">
          {SITE.agent.email}
        </a>
      </p>
      <p className={`mt-3 text-sm text-stone-400`}>
        Hours: {formatHoursDisplay()}
      </p>
      {(showMapLink || showReviewsLink) && (
        <div className="mt-5 flex flex-wrap gap-3">
          {showMapLink && (
            <a
              href={googleMapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
            >
              Directions
            </a>
          )}
          {showReviewsLink && (
            <a
              href={SITE.gbp.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
            >
              View Google Reviews
            </a>
          )}
        </div>
      )}
    </div>
  );
}