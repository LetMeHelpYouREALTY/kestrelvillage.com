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
  title: 'Kestrel Village Investment Homes | Dr. Jan Duffy',
  description:
    'Evaluate Kestrel Village new construction as a long-hold or primary-home purchase with Dr. Jan Duffy. Live MLS, builder terms, and exit timing. (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/investment') },
  openGraph: {
    title: 'Investing in Kestrel Village Homes',
    description: 'Purchase analysis for Kestrel Village with buyer or listing consultation.',
    url: absoluteUrl('/investment'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.sunset.src }],
  },
};

const faqs = [
  {
    question: 'Does Dr. Jan Duffy help investors buy in Kestrel Village?',
    answer:
      'She helps clients evaluate Kestrel Village purchases—including primary residences and long-hold properties—using live MLS data and builder contract review. Call (725) 720-2805 for a consultation. She does not guarantee appreciation or rental yields.',
  },
];

export default function InvestmentPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Investment', path: '/investment' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/investment',
          name: 'Kestrel Village Investment Homes',
          description: 'Purchase analysis for Kestrel Village with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        priority
        brand="Purchase strategy"
        h1={
          <>
            Kestrel Village purchases with <span className="italic text-amber-400">clear terms</span>
          </>
        }
        subhead="New construction contracts, HOA dues, and exit timing matter more than slogans. Dr. Jan Duffy reviews the deal structure—whether primary home or long-hold."
        imageSrc={IMAGES.sunset.src}
        imageAlt={IMAGES.sunset.alt}
        primaryCta={{ event: 'listing', label: 'Book a Listing Consultation' }}
        secondaryCta={{ label: 'Buyer consult', href: '/financing' }}
      />

      <RealScoutBelowHero />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <SectionMedia src={IMAGES.luxuryInterior.src} alt={IMAGES.luxuryInterior.alt} />
          <div>
            <h2
              className="text-3xl font-light"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              What gets analyzed
            </h2>
            <h3 className="mt-8 text-lg text-stone-100">Builder premiums vs. resale comps</h3>
            <p className="mt-2 text-sm text-stone-400">
              Option packages and lot premiums checked against nearby closed sales—not marketing flyers alone.
            </p>
            <h3 className="mt-6 text-lg text-stone-100">Hold and exit assumptions</h3>
            <p className="mt-2 text-sm text-stone-400">
              Timeline to completion, HOA structure, and future list strategy if you sell later. No promised returns.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline event="listing" description="Strategy call for purchase or exit planning around Kestrel Village." />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={<>Can I buy a Kestrel Village home as an investment?</>}
        directAnswer="Buyers can purchase Kestrel Village new construction for primary use or long-hold strategies. Dr. Jan Duffy reviews contracts and MLS comps; she does not guarantee investment returns. Call (725) 720-2805."
        entityBullets={[
          'Focus: Kestrel Village, Summerlin West',
          'Advisor: Dr. Jan Duffy',
          'Tools: RealScout MLS + builder contract review',
          'Disclaimer: no guaranteed appreciation or rental yield',
        ]}
        faqs={faqs}
        calendlyEvent="listing"
      />
    </PageShell>
  );
}
