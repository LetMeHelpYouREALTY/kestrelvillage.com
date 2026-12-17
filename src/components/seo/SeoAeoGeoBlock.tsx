import { CalendlyLink } from '@/components/CalendlyLink';
import { JsonLd } from '@/components/seo/JsonLd';
import { RelatedLinks } from '@/components/seo/RelatedLinks';
import type { CalendlyEvent } from '@/lib/calendly';
import { faqPageSchema } from '@/lib/schema';
import { formatHoursDisplay } from '@/lib/nap';
import { SITE, NAP_LINE } from '@/lib/site';

type Faq = { question: string; answer: string };

type SeoAeoGeoBlockProps = {
  /** Page-level H2 — answer-engine extractable topic */
  h2: React.ReactNode;
  /** Direct answer in the first 40–60 words (AEO lead) */
  directAnswer: string;
  /** Entity / place / service bullets for GEO */
  entityBullets: string[];
  faqs?: Faq[];
  calendlyEvent?: CalendlyEvent;
  calendlyLabel?: string;
  /** Hide path-aware internal backlink hub (default shown) */
  hideRelatedLinks?: boolean;
};

/**
 * Standard SEO + AEO + GEO closing block for every marketing page:
 * - Direct answer under H2 (AEO / answer engines)
 * - Entity facts + NAP (GEO)
 * - Optional FAQ + FAQPage JSON-LD
 * - Path-aware internal backlinks (hub-spoke equity)
 * - CTA with correct Calendly event
 */
export function SeoAeoGeoBlock({
  h2,
  directAnswer,
  entityBullets,
  faqs = [],
  calendlyEvent = 'showing',
  calendlyLabel,
  hideRelatedLinks = false,
}: SeoAeoGeoBlockProps) {
  return (
    <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-16 md:py-20">
      {faqs.length > 0 && <JsonLd data={faqPageSchema(faqs)} />}
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-500">
          SEO · AEO · Local GEO · Internal links
        </p>
        <h2
          className="mt-3 text-3xl font-light md:text-4xl"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          {h2}
        </h2>
        <p
          data-aeo-answer="primary"
          className="mt-5 text-base leading-relaxed text-stone-300 md:text-lg"
        >
          {directAnswer}
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-100">
              Entity facts
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-stone-400">
              {entityBullets.map((b) => (
                <li key={b} className="border-l border-amber-500/40 pl-3">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-100">
              Local business (NAP)
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">{NAP_LINE}</p>
            <p className="mt-2 text-sm text-stone-500">License {SITE.agent.license}</p>
            <p className="mt-2 text-sm text-stone-500">
              {formatHoursDisplay()} · Area served: Kestrel Village, Summerlin West, Las Vegas NV
              89138
            </p>
            <a
              href={SITE.gbp.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-amber-400 hover:text-amber-300"
            >
              View Google Business Profile &amp; reviews
            </a>
            <CalendlyLink
              event={calendlyEvent}
              className="mt-6 inline-flex bg-amber-500 px-5 py-2.5 text-sm font-semibold text-stone-950 hover:bg-amber-400 transition-colors"
            >
              {calendlyLabel ??
                (calendlyEvent === 'listing'
                  ? 'Book a Listing Consultation'
                  : calendlyEvent === 'buyer'
                    ? 'Book a Buyer Consultation'
                    : 'Book a Private Showing')}
            </CalendlyLink>
          </div>
        </div>

        {faqs.length > 0 && (
          <div className="mt-12">
            <h3
              className="text-2xl font-light text-stone-100"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Frequently asked questions
            </h3>
            <div className="mt-6 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border border-stone-800 bg-stone-950/50"
                >
                  <summary className="cursor-pointer list-none px-5 py-4">
                    <span className="pr-8 text-base font-medium text-stone-100">{faq.question}</span>
                  </summary>
                  <p className="border-t border-stone-800 px-5 py-4 text-sm leading-relaxed text-stone-400">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}

        {!hideRelatedLinks && (
          <RelatedLinks
            className="mt-12"
            title="Related Kestrel Village pages"
          />
        )}
      </div>
    </section>
  );
}
