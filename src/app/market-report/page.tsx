import type { Metadata } from 'next';
import { CalendlyInline } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { IMAGES } from '@/lib/images';
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kestrel Village Market Report | Dr. Jan Duffy',
  description:
    'Understand Kestrel Village and Summerlin West pricing context with Dr. Jan Duffy. Live MLS via RealScout—plus listing strategy if you are selling to buy. (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/market-report') },
  openGraph: {
    title: 'Kestrel Village Market Insights',
    description: 'MLS-backed inventory view for Kestrel Village buyers and sellers.',
    url: absoluteUrl('/market-report'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.exterior.src }],
  },
};

const faqs = [
  {
    question: 'Where can I see current Kestrel Village prices?',
    answer:
      'Use the live RealScout MLS listings on this site for current asking prices and status. Dr. Jan Duffy interprets builder incentives and comps on a consultation—call (725) 720-2805.',
  },
  {
    question: 'Do you publish a static average price for Kestrel Village?',
    answer:
      'No. Prices and incentives change frequently. This page points to live MLS data and a consultation rather than a frozen average that could mislead buyers or sellers.',
  },
];

export default function MarketReportPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Market Report', path: '/market-report' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/market-report',
          name: 'Kestrel Village Market Report',
          description: 'Live MLS context for Kestrel Village with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        priority
        brand="Market context"
        h1={
          <>
            Kestrel Village pricing—<span className="italic text-amber-400">live</span>, not guessed
          </>
        }
        subhead="Skip stale averages. Review MLS inventory above, then book time with Dr. Jan Duffy to read builder incentives, days on market, and sell-to-buy timing."
        imageSrc={IMAGES.exterior.src}
        imageAlt={IMAGES.exterior.alt}
        primaryCta={{ event: 'listing', label: 'Book a Listing Consultation' }}
        secondaryCta={{ label: 'Buyer consult', href: '/contact' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Live <span className="italic text-amber-400">MLS</span> is the market report
          </>
        }
        lead="Filter Summerlin West / 89138 inventory. Ask Dr. Jan Duffy what a list price implies for your Kestrel Village purchase or sale."
      />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2
              className="text-3xl font-light"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              What she reviews with you
            </h2>
            <h3 className="mt-8 text-lg text-stone-100">Active vs. pending inventory</h3>
            <p className="mt-2 text-sm text-stone-400">
              How many Kestrel-area homes are competing this week—and which builders are offering credits.
            </p>
            <h3 className="mt-6 text-lg text-stone-100">Sell-side timing</h3>
            <p className="mt-2 text-sm text-stone-400">
              If you must sell to buy, list strategy and contingencies aligned to builder deposit calendars.
            </p>
          </div>
          <SectionMedia src={IMAGES.kitchen.src} alt={IMAGES.kitchen.alt} />
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="listing"
            description="Listing consultation for owners selling to buy at Kestrel Village—or pricing a current Summerlin West home."
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={<>How do I get a current Kestrel Village market update?</>}
        directAnswer="Review live RealScout MLS listings on kestrelvillage.com, then schedule a consultation with Dr. Jan Duffy at (725) 720-2805 for builder incentives and sell-to-buy timing. We do not invent static averages."
        entityBullets={[
          'Data: GLVAR MLS via RealScout office widget',
          'Place: Kestrel Village / Summerlin West 89138',
          'Advisor: Dr. Jan Duffy',
          'Paths: buyer consultation or listing consultation',
        ]}
        faqs={faqs}
        calendlyEvent="listing"
      />
    </PageShell>
  );
}
