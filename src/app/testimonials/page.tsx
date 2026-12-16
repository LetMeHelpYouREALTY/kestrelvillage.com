import type { Metadata } from 'next';
import { CalendlyInline } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { IMAGES } from '@/lib/images';
import { breadcrumbSchema, realEstateAgentSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Client Testimonials | Kestrel Village | Dr. Jan Duffy',
  description:
    'Stories from Kestrel Village new-construction buyers who worked with Dr. Jan Duffy in Summerlin West. Browse homes and book a private showing.',
  alternates: { canonical: absoluteUrl('/testimonials') },
  openGraph: {
    title: 'Testimonials | Kestrel Village | Dr. Jan Duffy',
    description: 'Buyer experiences with Dr. Jan Duffy at Kestrel Village new construction.',
    url: absoluteUrl('/testimonials'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.consultation.src }],
  },
  robots: { index: true, follow: true },
};

const testimonials = [
  {
    quote:
      'Jan made our new construction purchase stress-free. She was at every design center meeting and caught several items we would have missed. We love our home in Kestrel Village.',
    author: 'Sarah & Mike T.',
    context: 'Quail Cove buyers',
    year: '2025',
  },
  {
    quote:
      "As first-time buyers we had no idea what to expect. Dr. Jan explained every step, negotiated closing costs with the builder, and we closed on time. Couldn't recommend her more.",
    author: 'Jennifer L.',
    context: 'Dove Rock',
    year: '2025',
  },
  {
    quote:
      'We looked at several agents before choosing Jan. Her knowledge of Summerlin and the builders was unmatched. She got us into Mockingbird before the phase sold out.',
    author: 'David and Amy R.',
    context: 'Mockingbird',
    year: '2024',
  },
  {
    quote:
      'Jan registered us before we ever stepped foot in the model—so important! She reviewed our contract line by line and saved us thousands on upgrades. True advocate.',
    author: 'Marcus K.',
    context: 'Nighthawk',
    year: '2025',
  },
  {
    quote:
      'Relocating from California, we needed someone who knew the area and could move fast. Jan coordinated everything remotely until we arrived. Our Blacktail home is perfect.',
    author: 'The Nguyen Family',
    context: 'Blacktail',
    year: '2024',
  },
];

export default function TestimonialsPage() {
  // No Review JSON-LD: first-party testimonials about the business are self-serving.

  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Testimonials', path: '/testimonials' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/testimonials',
          name: 'Kestrel Village Client Testimonials',
          description: 'Buyer stories from Kestrel Village new construction purchases.',
        })}
      />

      <PageHero
        brand="Dr. Jan Duffy"
        h1={
          <>
            Kestrel Village buyers <span className="italic text-amber-400">share their experience</span>
          </>
        }
        subhead="Real notes from new-construction purchases across Summerlin West—then browse live inventory and book your own private showing."
        imageSrc={IMAGES.consultation.src}
        imageAlt={IMAGES.consultation.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: SITE.agent.phoneDisplay, href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            See what&apos;s available <span className="italic text-amber-400">today</span>
          </>
        }
      />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl space-y-8">
          {testimonials.map((t, i) => (
            <blockquote
              key={i}
              className="rounded-sm border border-stone-800 bg-stone-900/50 p-6 md:p-8"
            >
              <p className="text-lg leading-relaxed text-stone-200">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 flex flex-wrap items-center gap-2 text-sm text-stone-500">
                <cite className="not-italic font-medium text-amber-400">{t.author}</cite>
                <span>—</span>
                <span>{t.context}</span>
                <span>· {t.year}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="border-t border-stone-800 bg-stone-900/50 px-6 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <h2
              className="text-3xl font-light"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              More feedback on <span className="italic text-amber-400">Google</span>
            </h2>
            <p className="mt-4 text-stone-400">
              Read additional public reviews on Dr. Jan Duffy&apos;s Google Business Profile.
            </p>
            <a
              href={SITE.gbpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border border-stone-600 px-6 py-3 text-stone-300 transition-colors hover:border-amber-500/50 hover:text-amber-400"
            >
              View Google Profile
            </a>
          </div>
          <SectionMedia src={IMAGES.luxuryInterior.src} alt={IMAGES.luxuryInterior.alt} />
        </div>
      </section>

      <section className="px-6 py-12">
        <p className="mx-auto max-w-3xl text-center text-sm text-stone-500">
          {SITE.agent.name}, {SITE.agent.brokerage} · License {SITE.agent.license} ·{' '}
          {SITE.address.streetAddress}, {SITE.address.addressLocality}, {SITE.address.addressRegion}{' '}
          {SITE.address.postalCode} ·{' '}
          <a href={`tel:${SITE.agent.phoneTel}`} className="text-amber-400">
            {SITE.agent.phoneDisplay}
          </a>
        </p>
      </section>

      <section className="border-t border-stone-800 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <CalendlyInline
            event="showing"
            description="Call before any model visit. Book a private Kestrel Village showing with Dr. Jan Duffy as your buyer’s agent."
          />
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>What do clients say about Dr. Jan Duffy?</>}
        directAnswer="Client comments on this page reflect personal experiences. For your Kestrel Village search, call (725) 720-2805 to book a showing or buyer consultation with Dr. Jan Duffy."
        entityBullets={[
          'Agent: Dr. Jan Duffy',
          'Focus: Kestrel Village representation',
          'Phone: (725) 720-2805'
        ]}
        faqs={[
          { question: 'How do I work with Dr. Jan Duffy?', answer: 'Book a private showing or buyer consultation, and call before any builder model visit.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}