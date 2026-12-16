import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendlyInline } from '@/components/CalendlyInline';
import { CalendlyLink } from '@/components/CalendlyLink';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { communities } from '@/data/communities';
import { IMAGES } from '@/lib/images';
import {
  itemListSchema,
  realEstateAgentSchema,
  webPageSchema,
} from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kestrel Village Communities | Compare Builders | Dr. Jan Duffy',
  description:
    'Eight Kestrel Village neighborhoods in Summerlin West—townhomes to single-family plans from Woodside, KB Home, Lennar, Pulte, and Taylor Morrison. Tour with Dr. Jan Duffy. (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/communities') },
  openGraph: {
    title: 'Kestrel Village Communities | Summerlin West',
    description: 'Compare builders, square footage, and starting prices across Kestrel Village.',
    url: absoluteUrl('/communities'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.neighborhood.src }],
  },
};

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

const communitiesFaqs = [
  {
    question: 'How many communities are in Kestrel Village?',
    answer:
      'Kestrel Village has eight active new-construction neighborhoods in Summerlin West (89138), built by Woodside, KB Home, Lennar, Pulte, and Taylor Morrison.',
  },
  {
    question: 'Do I need an agent before visiting a model home?',
    answer:
      'Yes—call Dr. Jan Duffy at (725) 720-2805 before your first builder visit so you are registered as a represented buyer at the sales office.',
  },
];

export default function CommunitiesPage() {
  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
<JsonLd
        data={itemListSchema(
          'Kestrel Village Communities',
          communities.map((c, i) => ({
            name: c.name,
            path: `/communities/${c.slug}`,
            position: i + 1,
          }))
        )}
      />
      <JsonLd
        data={webPageSchema({
          path: '/communities',
          name: 'Kestrel Village Communities',
          description: 'Eight new-construction neighborhoods in Summerlin West.',
        })}
      />

      <PageHero
        priority
        brand="Eight neighborhoods"
        h1={
          <>
            Kestrel Village <span className="italic text-amber-400">communities</span>
          </>
        }
        subhead="Contemporary Spanish architecture from Summerlin's major builders—townhomes to single-family estates. Dr. Jan Duffy shortlists plans to your specs, then registers you before each model visit."
        imageSrc={IMAGES.neighborhood.src}
        imageAlt={IMAGES.neighborhood.alt}
        primaryCta={{ event: 'showing', label: 'Book a Community Tour' }}
        secondaryCta={{ label: 'Compare tool', href: '/compare' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Active listings across <span className="italic text-amber-400">communities</span>
          </>
        }
        lead="MLS inventory updates in RealScout. Pick a community card below for plan detail—then schedule a showing with registration handled."
      />

      <section className="border-b border-amber-500/20 bg-amber-500/5 px-6 py-6">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-start gap-3 text-left md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-stone-300">
            <strong className="text-amber-400">Register first:</strong> contact Dr. Jan Duffy before your first
            builder visit in any community below.
          </p>
          <CalendlyLink
            event="showing"
            className="shrink-0 bg-amber-500 px-5 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-400"
          >
            Schedule a Tour
          </CalendlyLink>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2
            className="mb-10 text-3xl font-light md:text-4xl"
            style={playfair}
          >
            Browse by <span className="italic text-amber-400">neighborhood</span>
          </h2>
          <p
            data-aeo-answer="primary"
            className="mb-10 max-w-3xl text-stone-400 leading-relaxed"
          >
            Each card shows builder, home type, square-foot range, and sales status—open a community page
            for plan detail, then call Dr. Jan Duffy before your first model visit for builder registration.
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {communities.map((c) => {
              const statusClass =
                c.status === 'Now Selling'
                  ? 'bg-green-500/20 text-green-400'
                  : c.status === 'Move-In Ready'
                    ? 'bg-amber-500/20 text-amber-400'
                    : 'bg-stone-700 text-stone-400';
              return (
                <Link
                  key={c.slug}
                  href={`/communities/${c.slug}`}
                  className="group block overflow-hidden border border-stone-800 bg-stone-950 transition-colors hover:border-amber-500/50"
                >
                  <div className="border-b border-stone-800 bg-stone-900/50 p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-amber-500">{c.builder}</p>
                        <h3 className="mt-1 text-2xl font-light text-stone-100 group-hover:text-amber-400" style={playfair}>
                          {c.name}
                        </h3>
                      </div>
                      <span className={`shrink-0 px-3 py-1 text-xs ${statusClass}`}>{c.status}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-6 grid grid-cols-2 gap-4 text-sm">
                      <p className="text-stone-200">
                        <span className="block text-xs uppercase text-stone-500">Type</span>
                        {c.type}
                      </p>
                      <p className="text-stone-200">
                        <span className="block text-xs uppercase text-stone-500">Sq Ft</span>
                        {c.sqft}
                      </p>
                      <p className="text-stone-200">
                        <span className="block text-xs uppercase text-stone-500">Beds</span>
                        {c.beds}
                      </p>
                      <p className="text-stone-200">
                        <span className="block text-xs uppercase text-stone-500">Garage</span>
                        {c.garage}
                      </p>
                    </div>
                    <p className="mb-6 min-h-[40px] text-sm text-stone-400">{c.highlight}</p>
                    <div className="flex items-center justify-between border-t border-stone-800 pt-4">
                      <span className="text-2xl font-light text-amber-400" style={playfair}>
                        {c.price}
                      </span>
                      <span className="text-xs text-stone-400">{c.units} homes</span>
                    </div>
                  </div>
                  <div className="border-t border-stone-800 bg-stone-900 p-4 text-center text-sm font-medium text-stone-400 transition-colors group-hover:bg-amber-500 group-hover:text-stone-950">
                    View community →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
              Not sure which community <span className="italic text-amber-400">fits?</span>
            </h2>
            <p data-aeo-answer="primary" className="mt-5 leading-relaxed text-stone-400">
              Dr. Jan Duffy maps garage count, single-story requirements, NextGen suites, and budget to Dove Rock,
              Falcon Crest, Quail Cove, Vireo, and the rest—then tours models with registration completed at the sales
              office.
            </p>
          </div>
          <SectionMedia src={IMAGES.kitchen.src} alt={IMAGES.kitchen.alt} />
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="showing"
            description="Tour one or more Kestrel Village communities—with first-visit registration at each builder."
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={
          <>
            What communities are in <span className="italic text-amber-400">Kestrel Village?</span>
          </>
        }
        directAnswer="Kestrel Village is a master-planned pocket in Summerlin West (Las Vegas NV 89138) with eight builder neighborhoods—townhomes, duplexes, and single-family plans from Woodside, KB Home, Lennar, Pulte, and Taylor Morrison. Dr. Jan Duffy represents buyers at each sales office; call (725) 720-2805 before your first model visit."
        entityBullets={[
          'Place: Kestrel Village, Summerlin West, Las Vegas NV 89138 (elevation 3,000+ ft)',
          'Service: Buyer representation for new construction across all eight communities',
          `${SITE.agent.name} · ${SITE.agent.brokerage} · License ${SITE.agent.license}`,
          `Phone: ${SITE.agent.phoneDisplay} · Office: ${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}`,
        ]}
        faqs={communitiesFaqs}
        calendlyEvent="showing"
      />
    </PageShell>
  );
}
