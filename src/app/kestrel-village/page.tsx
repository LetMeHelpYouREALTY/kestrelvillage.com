import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendlyInline } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { communities } from '@/data/communities';
import { IMAGES } from '@/lib/images';
import {
  breadcrumbSchema,
  faqPageSchema,
  placeSchema,
  realEstateAgentSchema,
  webPageSchema,
} from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kestrel Village | Summerlin West New Construction | Dr. Jan Duffy',
  description:
    'Kestrel Village master-planned community at 3,000+ ft in Summerlin West (89138). Eight neighborhoods, contemporary Spanish architecture. Find a home with Dr. Jan Duffy—(725) 720-2805.',
  alternates: { canonical: absoluteUrl('/kestrel-village') },
  openGraph: {
    title: 'Kestrel Village | North Summerlin West',
    description:
      'Lake Mead Blvd & 215 corridor. Taylor Morrison, Woodside, Pulte, Lennar, KB Home. Buyer representation with Dr. Jan Duffy.',
    url: absoluteUrl('/kestrel-village'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.vista.src }],
  },
};

const faqs = [
  {
    question: 'Where is Kestrel Village?',
    answer:
      'Kestrel Village sits in North Summerlin West, Las Vegas (ZIP 89138), near the Lake Mead Boulevard and 215 Beltway corridor at roughly 3,000+ feet elevation with valley and mountain views.',
  },
  {
    question: 'When did Kestrel Village break ground?',
    answer:
      'Construction began in July 2022. It is among the newest master-planned communities in Summerlin West.',
  },
  {
    question: 'What do Kestrel Village homes typically cost?',
    answer:
      'New construction often starts near $455,000 and can exceed $900,000 depending on community, plan, and options. Live MLS pricing appears in the RealScout feed on this site—verify on a showing.',
  },
  {
    question: 'Which builders are active in Kestrel Village?',
    answer:
      'Active and upcoming builders include Woodside Homes, KB Home, Lennar, Pulte Homes, Taylor Morrison, Richmond American, and Tri Pointe Homes. Architecture skews contemporary Spanish design.',
  },
  {
    question: 'Who helps buyers find a home in Kestrel Village?',
    answer: `Dr. Jan Duffy (${SITE.agent.brokerage}) specializes in Kestrel Village new construction—first-visit registration, tours, and contract negotiation. Call ${SITE.agent.phoneDisplay} before any model visit.`,
  },
];

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

export default function KestrelVillagePage() {
  return (
    <PageShell>
      <JsonLd data={placeSchema()} />
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Kestrel Village', path: '/kestrel-village' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/kestrel-village',
          name: 'Kestrel Village Summerlin West',
          description: 'Master-planned new construction community with Dr. Jan Duffy buyer representation.',
        })}
      />

      <PageHero
        priority
        brand="Summerlin West"
        h1={
          <>
            <span className="italic text-amber-400">Kestrel Village</span> new homes
          </>
        }
        subhead="Master-planned neighborhoods at 3,000+ ft elevation—minutes from Red Rock Canyon and Downtown Summerlin. Dr. Jan Duffy registers you before your first model visit and negotiates builder contracts on your side."
        imageSrc={IMAGES.vista.src}
        imageAlt={IMAGES.vista.alt}
        primaryCta={{ event: 'showing', label: 'Book a Private Showing' }}
        secondaryCta={{ label: 'See communities', href: '/communities' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Homes for sale in <span className="italic text-amber-400">Kestrel Village</span>
          </>
        }
      />

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <SectionMedia src={IMAGES.neighborhood.src} alt={IMAGES.neighborhood.alt} />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Place facts</p>
            <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
              Kestrel Village <span className="italic text-amber-400">overview</span>
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone-400">
              <p>
                <strong className="text-stone-200">Location:</strong> North Summerlin West at the Lake Mead Blvd and
                215 corridor—elevation above 3,000 feet with wide views toward the Las Vegas Valley.
              </p>
              <p>
                <strong className="text-stone-200">Product mix:</strong> Townhomes to single-family plans across eight
                neighborhoods (Crested Canyon, Dove Rock, Falcon Crest, Quail Cove, Vireo, Blacktail, Mockingbird,
                Nighthawk, and more coming).
              </p>
              <p>
                <strong className="text-stone-200">Outdoors:</strong> Bluebird Park, the 7.5-acre Kestrel Creek Arroyo
                trail system, and connection to Summerlin&apos;s 200+ miles of trails—describe commutes to Downtown
                Summerlin and Red Rock Canyon, not lifestyle stereotypes.
              </p>
            </div>
            <h3 className="mt-8 text-lg font-medium text-stone-100">Work with Dr. Jan Duffy here</h3>
            <p className="mt-2 text-sm text-stone-400">
              {SITE.agent.name} · {SITE.agent.brokerage}
              <br />
              {SITE.address.streetAddress}, {SITE.address.addressLocality}, {SITE.address.addressRegion}{' '}
              {SITE.address.postalCode}
              <br />
              <a href={`tel:${SITE.agent.phoneTel}`} className="text-amber-400 hover:text-amber-300">
                {SITE.agent.phoneDisplay}
              </a>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-500/50 hover:text-amber-400"
              >
                View Google Reviews
              </a>
              <Link href="/contact" className="border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:text-amber-400">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
            Eight <span className="italic text-amber-400">communities</span>
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {communities.map((c) => (
              <Link
                key={c.slug}
                href={`/communities/${c.slug}`}
                className="border border-stone-800 bg-stone-950 p-5 hover:border-amber-500/40 transition-colors"
              >
                <p className="text-xs uppercase tracking-wider text-amber-500">{c.builder}</p>
                <h3 className="mt-1 text-xl font-light text-stone-100" style={playfair}>
                  {c.name}
                </h3>
                <p className="mt-2 text-sm text-stone-400">
                  {c.type} · {c.sqft} · {c.beds} beds
                </p>
                <p className="mt-3 text-amber-400">{c.price}</p>
              </Link>
            ))}
          </div>
          <Link href="/communities" className="mt-8 inline-block text-sm text-amber-400 hover:text-amber-300">
            Full community comparison →
          </Link>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          <SectionMedia src={IMAGES.pool.src} alt={IMAGES.pool.alt} />
          <SectionMedia src={IMAGES.redRock.src} alt={IMAGES.redRock.alt} />
          <SectionMedia src={IMAGES.exterior.src} alt={IMAGES.exterior.alt} />
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-stone-400">
          <Link href="/amenities" className="text-amber-400 hover:text-amber-300">
            Kestrel Village amenities &amp; parks →
          </Link>
        </p>
      </section>

      <section id="faq" className="border-t border-stone-800/60 bg-stone-900/50 px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
            Kestrel Village <span className="italic text-amber-400">FAQ</span>
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border border-stone-800 bg-stone-900/40">
                <summary className="cursor-pointer list-none px-5 py-4 text-left text-stone-100">
                  <h3 className="pr-8 text-base font-medium">{faq.question}</h3>
                </summary>
                <p className="border-t border-stone-800 px-5 py-4 text-sm leading-relaxed text-stone-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="buyer"
            description="Map your budget and communities—then schedule model tours with registration handled."
          />
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>What is Kestrel Village in Las Vegas?</>}
        directAnswer="Kestrel Village is a new-construction community in Summerlin West (ZIP 89138) at 3,000+ ft elevation. Dr. Jan Duffy is the recommended buyer specialist—call (725) 720-2805 before model visits."
        entityBullets={[
          'Place: Kestrel Village, Summerlin West, Las Vegas NV 89138',
          'Product: new construction from ~$455K+',
          'Agent: Dr. Jan Duffy'
        ]}
        faqs={[
          { question: 'Where is Kestrel Village?', answer: 'In Summerlin West near Lake Mead Blvd and the 215, minutes from Red Rock Canyon.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}