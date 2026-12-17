import type { Metadata } from 'next';
import { CalendlyTriple } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { IMAGES } from '@/lib/images';
import { GbpNapBlock } from '@/components/seo/GbpNapBlock';
import { formatAddressOneLine, gbpEntityBullets, googleMapsEmbedUrl } from '@/lib/nap';
import { localBusinessSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Dr. Jan Duffy | Book a Kestrel Village Tour',
  description:
    'Contact Dr. Jan Duffy to find a home in Kestrel Village, Summerlin West. Book a showing, buyer consultation, or listing consultation. Call (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/contact') },
  openGraph: {
    title: 'Contact Dr. Jan Duffy | Kestrel Village',
    description: 'Schedule a private showing or buyer consultation for Kestrel Village homes.',
    url: absoluteUrl('/contact'),
    siteName: SITE.siteTitle,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.consultation.src }],
  },
};

export default function ContactPage() {
  return (
    <PageShell>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd
        data={webPageSchema({
          path: '/contact',
          name: 'Contact Dr. Jan Duffy',
          description: 'Book showings and consultations for Kestrel Village homes.',
        })}
      />

      <PageHero
        priority
        brand="Dr. Jan Duffy"
        h1={<>Contact your Kestrel Village home-search advisor</>}
        subhead="Call before any model visit. Book a private showing, a buyer strategy session, or a listing consultation—three calendars, one specialist."
        imageSrc={IMAGES.consultation.src}
        imageAlt={IMAGES.consultation.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: 'Call now', href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Browse homes, then <span className="italic text-amber-400">book below</span>
          </>
        }
      />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <GbpNapBlock />
          <div className="h-[360px] overflow-hidden border border-stone-800">
            <iframe
              src={googleMapsEmbedUrl()}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dr. Jan Duffy office map"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-stone-800 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <h2
            className="mb-10 text-center text-3xl font-light md:text-4xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Book with the <span className="italic text-amber-400">right calendar</span>
          </h2>
          <CalendlyTriple />
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>How do I contact Dr. Jan Duffy for Kestrel Village?</>}
        directAnswer={`Call ${SITE.agent.phoneDisplay}, email ${SITE.agent.email}, or book a showing, buyer consultation, or listing consultation on this page. Office: ${formatAddressOneLine()}.`}
        entityBullets={gbpEntityBullets()}
        faqs={[
          { question: 'What are office hours?', answer: 'Dr. Jan Duffy is available daily 8:00–20:00 for Kestrel Village consultations and tours.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}
