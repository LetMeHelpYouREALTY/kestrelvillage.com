import type { Metadata } from 'next';
import { CalendlyTriple } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { IMAGES } from '@/lib/images';
import { breadcrumbSchema, realEstateAgentSchema, webPageSchema } from '@/lib/schema';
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
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.consultation.src }],
  },
};

export default function ContactPage() {
  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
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
          <div>
            <h2
              className="text-3xl font-light"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Office &amp; hours
            </h2>
            <p className="mt-4 text-stone-300">{SITE.agent.name}</p>
            <p className="text-stone-400">{SITE.agent.brokerage}</p>
            <p className="mt-4 text-stone-300">
              {SITE.address.streetAddress}
              <br />
              {SITE.address.addressLocality}, {SITE.address.addressRegion}{' '}
              {SITE.address.postalCode}
            </p>
            <p className="mt-4">
              <a href={`tel:${SITE.agent.phoneTel}`} className="text-xl text-amber-400">
                {SITE.agent.phoneDisplay}
              </a>
            </p>
            <p className="mt-2 text-stone-400">
              <a href={`mailto:${SITE.agent.email}`} className="hover:text-amber-400">
                {SITE.agent.email}
              </a>
            </p>
            <p className="mt-4 text-sm text-stone-500">
              Open daily {SITE.hours.opens}–{SITE.hours.closes}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${SITE.agent.phoneTel}`}
                className="bg-amber-500 px-5 py-2.5 text-sm font-semibold text-stone-950"
              >
                Call
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-stone-700 px-5 py-2.5 text-sm text-stone-300"
              >
                Directions
              </a>
            </div>
          </div>
          <div className="h-[360px] overflow-hidden border border-stone-800">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3222.5!2d-115.328!3d36.1468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8c0f0f0f0f0f0%3A0x0!2s1980%20Festival%20Plaza%20Dr%20%23300%2C%20Las%20Vegas%2C%20NV%2089135!5e0!3m2!1sen!2sus!4v1706000000000!5m2!1sen!2sus"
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
        directAnswer="Call or text (725) 720-2805, email jan@drjanduffy.com, or book a showing, buyer consultation, or listing consultation on this page. Office: 1980 Festival Plaza Drive, Suite 300, Las Vegas, NV 89135."
        entityBullets={[
          'Phone: (725) 720-2805',
          'Email: jan@drjanduffy.com',
          'Address: 1980 Festival Plaza Dr Ste 300, Las Vegas NV 89135'
        ]}
        faqs={[
          { question: 'What are office hours?', answer: 'Dr. Jan Duffy is available daily 8:00–20:00 for Kestrel Village consultations and tours.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}
