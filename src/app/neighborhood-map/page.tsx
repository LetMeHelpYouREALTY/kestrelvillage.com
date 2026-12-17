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
import { placeSchema, realEstateAgentSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

function directionsUrl(communityName: string): string {
  const query = encodeURIComponent(
    `${communityName} Kestrel Village Summerlin Las Vegas NV 89138`
  );
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

const keyAmenities = [
  { name: 'Red Rock Canyon', distance: '~5 min', desc: 'Scenic drive, hiking' },
  { name: 'Downtown Summerlin', distance: '~10 min', desc: 'Shopping, dining, events' },
  { name: 'TPC Summerlin', distance: '~8 min', desc: 'PGA Tour golf course' },
  { name: 'Grand Park', distance: '~5 min', desc: 'Sports, trails, playgrounds' },
  { name: 'I-215 Beltway', distance: '~3 min', desc: 'Quick access to valley' },
];

export const metadata: Metadata = {
  title: 'Kestrel Village Neighborhood Map | Communities & Directions',
  description:
    'Map of all 8 Kestrel Village communities in Summerlin West. Directions to sales offices, distances to Red Rock, Downtown Summerlin, and more.',
  alternates: { canonical: absoluteUrl('/neighborhood-map') },
  openGraph: {
    title: 'Kestrel Village Neighborhood Map | Dr. Jan Duffy',
    description:
      'Explore Kestrel Village communities and Summerlin West amenities on the map.',
    url: absoluteUrl('/neighborhood-map'),
    siteName: SITE.siteTitle,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.vista.src }],
  },
  robots: { index: true, follow: true },
};

export default function NeighborhoodMapPage() {
  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd data={placeSchema()} />
      <JsonLd
        data={webPageSchema({
          path: '/neighborhood-map',
          name: 'Kestrel Village Neighborhood Map',
          description: 'Communities, directions, and amenities near Kestrel Village.',
        })}
      />

      <PageHero
        brand="Dr. Jan Duffy"
        h1={
          <>
            Kestrel Village <span className="italic text-amber-400">neighborhood map</span>
          </>
        }
        subhead="All eight Summerlin West communities at 3,000+ ft elevation—directions to model homes, plus drive times to Red Rock and Downtown Summerlin."
        imageSrc={IMAGES.vista.src}
        imageAlt={IMAGES.vista.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: SITE.agent.phoneDisplay, href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Inventory on the <span className="italic text-amber-400">map</span>
          </>
        }
      />

      <section className="border-b border-stone-800/50 px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-sm uppercase tracking-widest text-amber-500">Kestrel Village area</h2>
          <div className="h-[400px] overflow-hidden rounded-sm border border-stone-800 md:h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51562.5!2d-115.33!3d36.25!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8bf3b2b3d3b3b%3A0x3b3b3b3b3b3b3b3b!2sKestrel%20Village%2C%20Summerlin%20West%2C%20Las%20Vegas%2C%20NV%2089138!5e0!3m2!1sen!2sus!4v1706000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kestrel Village Neighborhood Map"
            />
          </div>
          <p className="mt-4 text-center text-sm text-stone-500">
            Summerlin West, Las Vegas, NV 89138 · Call Dr. Jan Duffy before your first visit:{' '}
            <a href={`tel:${SITE.agent.phoneTel}`} className="text-amber-400">
              {SITE.agent.phoneDisplay}
            </a>
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2
            className="mb-8 text-2xl font-light md:text-3xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            All eight <span className="italic text-amber-400">communities</span>
          </h2>
          <p
            data-aeo-answer="primary"
            className="mb-8 max-w-3xl text-stone-400 leading-relaxed"
          >
            Eight Kestrel Village neighborhoods in Summerlin West (ZIP 89138) sit above 3,000 feet—use
            each card for community detail or Google Maps directions to the model/home sales office.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {communities.map((c) => (
              <div
                key={c.slug}
                className="rounded-sm border border-stone-800 bg-stone-900/50 p-4 transition-colors hover:border-amber-500/30"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase text-amber-500">{c.builder}</p>
                    <h3 className="mt-0.5 font-semibold text-stone-100">{c.name}</h3>
                    <p className="mt-1 text-sm text-stone-400">{c.price}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${
                      c.status === 'Now Selling' || c.status === 'Now Preselling'
                        ? 'bg-green-500/20 text-green-400'
                        : c.status === 'Move-In Ready' || c.status === 'Final Opportunity'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-stone-700 text-stone-400'
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href={`/communities/${c.slug}`}
                    className="text-sm font-medium text-amber-400 transition-colors hover:text-amber-300"
                  >
                    Community details →
                  </Link>
                  <a
                    href={directionsUrl(c.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-stone-400 transition-colors hover:text-amber-400"
                  >
                    Directions
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-900/30 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <SectionMedia src={IMAGES.redRock.src} alt={IMAGES.redRock.alt} />
            <div>
              <h2
                className="mb-8 text-2xl font-light md:text-3xl"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Key amenities & <span className="italic text-amber-400">drive times</span>
              </h2>
              <p
                data-aeo-answer="primary"
                className="mb-8 max-w-3xl text-stone-400 leading-relaxed"
              >
                Typical drive times from Kestrel Village to Red Rock Canyon, Downtown Summerlin, and
                the I-215 beltway help you plan showings around commute and outdoor time—not lifestyle
                stereotypes.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {keyAmenities.map((a) => (
                  <div key={a.name} className="rounded-sm border border-stone-800 bg-stone-950/50 p-4">
                    <p className="font-semibold text-stone-100">{a.name}</p>
                    <p className="mt-0.5 text-sm text-amber-400">{a.distance}</p>
                    <p className="mt-1 text-sm text-stone-500">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <p className="mx-auto max-w-3xl text-center text-sm text-stone-500">
          {SITE.agent.name} · {SITE.address.streetAddress}, {SITE.address.addressLocality},{' '}
          {SITE.address.addressRegion} {SITE.address.postalCode} · {SITE.agent.phoneDisplay}
        </p>
      </section>

      <section className="border-t border-stone-800 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <CalendlyInline
            event="showing"
            description="Book a VIP model-home tour. Dr. Jan Duffy registers you with the builder before your first visit."
          />
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>How do I find Kestrel Village communities on a map?</>}
        directAnswer="Use this neighborhood map for community locations and sales-office directions, then tour with Dr. Jan Duffy after calling (725) 720-2805 for first-visit registration."
        entityBullets={[
          'Tool: neighborhood map',
          'Place: Kestrel Village, Summerlin West',
          'Agent: Dr. Jan Duffy'
        ]}
        faqs={[
          { question: 'Can I get directions to model homes?', answer: 'Yes—use the map links, and meet Dr. Jan Duffy there so registration is handled.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}
