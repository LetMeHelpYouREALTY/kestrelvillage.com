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
import { breadcrumbSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kestrel Village Listings | MLS Homes for Sale with Dr. Jan Duffy',
  description:
    'Search live MLS listings for Kestrel Village and Summerlin West (89138). New construction and resale—with buyer representation from Dr. Jan Duffy. Call (725) 720-2805 before model visits.',
  alternates: { canonical: absoluteUrl('/listings') },
  openGraph: {
    title: 'Homes for Sale in Kestrel Village',
    description: 'RealScout MLS search for Kestrel Village. Book a showing with Dr. Jan Duffy.',
    url: absoluteUrl('/listings'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.hero.src }],
  },
};

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

export default function ListingsPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Listings', path: '/listings' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/listings',
          name: 'Kestrel Village MLS Listings',
          description: 'Live MLS listings for Kestrel Village and Summerlin West.',
        })}
      />

      <PageHero
        priority
        brand="Kestrel Village"
        h1={
          <>
            MLS homes for sale in{' '}
            <span className="italic text-amber-400">Kestrel Village</span>
          </>
        }
        subhead="RealScout pulls Greater Las Vegas Association of REALTORS® data daily. Found a listing? Call before you tour—builder and new-build showings need first-visit registration with Dr. Jan Duffy."
        imageSrc={IMAGES.hero.src}
        imageAlt={IMAGES.hero.alt}
        primaryCta={{ event: 'showing', label: 'Book a Private Showing' }}
        secondaryCta={{ label: 'Compare communities', href: '/communities' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Live <span className="italic text-amber-400">MLS</span> search
          </>
        }
        lead="Filter by ZIP 89138 and Summerlin West for Kestrel Village inventory. Prices and availability change—verify status on a showing."
      />

      <section className="border-y border-amber-500/20 bg-amber-500/5 px-6 py-8">
        <div className="mx-auto flex max-w-4xl items-start gap-4">
          <p className="text-sm leading-relaxed text-stone-300">
            <strong className="text-amber-400">Before any model visit:</strong> call{' '}
            <a href={`tel:${SITE.agent.phoneTel}`} className="text-amber-400 hover:text-amber-300">
              {SITE.agent.phoneDisplay}
            </a>
            . Builders register your agent on the first walk-through. Touring alone can limit independent buyer
            representation in that community.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Search smarter</p>
              <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
                How Dr. Jan Duffy uses <span className="italic text-amber-400">this feed</span>
              </h2>
              <div className="mt-8 space-y-6">
                {[
                  {
                    h3: 'New construction tags',
                    body: 'Woodside, Lennar, Pulte, KB Home, and Taylor Morrison plans appear alongside resale—she maps each listing to the right community page.',
                  },
                  {
                    h3: 'Map around 89138',
                    body: 'Summerlin West location filter keeps results inside Kestrel Village instead of wider Las Vegas noise.',
                  },
                  {
                    h3: 'Alerts after you register',
                    body: 'Personalized RealScout onboarding pairs with her buyer file so price drops and new plans surface early.',
                  },
                ].map((tip) => (
                  <div key={tip.h3}>
                    <h3 className="text-lg font-medium text-stone-100">{tip.h3}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-400">{tip.body}</p>
                  </div>
                ))}
              </div>
              <a
                href="http://drjanduffy.realscout.com/onboarding"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block text-sm text-amber-400 hover:text-amber-300"
              >
                Get personalized listings &amp; alerts →
              </a>
            </div>
            <SectionMedia src={IMAGES.tour.src} alt={IMAGES.tour.alt} />
          </div>
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
            Communities behind the <span className="italic text-amber-400">price tags</span>
          </h2>
          <p className="mt-4 max-w-2xl text-stone-400">
            Starting points from community data—not a live quote. Confirm current pricing on a tour with Dr. Jan Duffy.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {communities.slice(0, 8).map((c) => (
              <Link
                key={c.slug}
                href={`/communities/${c.slug}`}
                className="border border-stone-800 bg-stone-950 p-5 transition-colors hover:border-amber-500/40"
              >
                <p className="text-xs uppercase tracking-wider text-amber-500">{c.builder}</p>
                <h3 className="mt-1 text-lg font-light text-stone-100" style={playfair}>
                  {c.name}
                </h3>
                <p className="mt-2 text-sm text-amber-400">{c.price}</p>
                <p className="mt-1 text-xs text-stone-500">
                  {c.type} · {c.sqft}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="showing"
            description="Private tour of a listing or model—with registration handled at the sales office."
          />
        </div>
      </section>

      <section className="px-6 pb-16">
        <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-stone-600">
          Listings provided by Greater Las Vegas Association of REALTORS® MLS. Information deemed reliable but not
          guaranteed. Dr. Jan Duffy, {SITE.agent.brokerage}, License {SITE.agent.license}.{' '}
          {SITE.address.streetAddress}, {SITE.address.addressLocality}, {SITE.address.addressRegion}{' '}
          {SITE.address.postalCode}.{' '}
          <a href={`tel:${SITE.agent.phoneTel}`} className="text-amber-400">
            {SITE.agent.phoneDisplay}
          </a>
        </p>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>Where are Kestrel Village homes for sale listed?</>}
        directAnswer="Live MLS listings appear in the RealScout office widget on this page. Dr. Jan Duffy schedules private showings—call (725) 720-2805 before touring models."
        entityBullets={[
          'Data: GLVAR MLS via RealScout',
          'Place: Kestrel Village / 89138',
          'Agent: Dr. Jan Duffy'
        ]}
        faqs={[
          { question: 'Are prices guaranteed on the website?', answer: 'No. MLS and builder pricing change; verify on a showing with Dr. Jan Duffy.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}