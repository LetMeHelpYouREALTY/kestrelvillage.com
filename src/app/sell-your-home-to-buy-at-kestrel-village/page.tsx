import type { Metadata } from 'next';
import Link from 'next/link';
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

const PAGE_PATH = '/sell-your-home-to-buy-at-kestrel-village';

export const metadata: Metadata = {
  title: 'Sell to Buy at Kestrel Village | Listing + New Build | Dr. Jan Duffy',
  description:
    'Sell your current Las Vegas home and buy new construction at Kestrel Village. Dr. Jan Duffy coordinates list-side timing, deposits, and buyer registration. (725) 720-2805.',
  alternates: { canonical: absoluteUrl(PAGE_PATH) },
  openGraph: {
    title: 'Sell Your Home to Buy at Kestrel Village',
    description: 'Listing strategy aligned with Kestrel Village builder timelines and deposits.',
    url: absoluteUrl(PAGE_PATH),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.sunset.src }],
  },
};

const listingApproach = [
  {
    h3: 'Market pricing for your timeline',
    body: 'Comparable sales near your current home, builder deposit deadlines, and your Kestrel community choice—so list price supports both closings.',
  },
  {
    h3: 'Preparation before photos go live',
    body: 'Repairs, staging priorities, and disclosure prep so your listing shows well while you tour Kestrel models with representation intact.',
  },
  {
    h3: 'MLS marketing through BHHS Nevada Properties',
    body: 'Professional photography and MLS exposure while Dr. Jan Duffy keeps your buyer registration current at each builder sales office.',
  },
  {
    h3: 'Negotiation across both transactions',
    body: 'List-side offers and builder upgrade credits coordinated in one plan—contingencies aligned so you are not juggling two contracts alone.',
  },
];

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

export default function SellToBuyAtKestrelPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Sell to Buy', path: PAGE_PATH },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: PAGE_PATH,
          name: 'Sell to Buy at Kestrel Village',
          description: 'Listing and Kestrel Village new-build coordination with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        priority
        brand="Sell · Buy"
        h1={
          <>
            Sell your home to buy at{' '}
            <span className="italic text-amber-400">Kestrel Village</span>
          </>
        }
        subhead="Kestrel new construction moves on deposit and design-center clocks. Dr. Jan Duffy lists your current home with a timeline tied to the floor plan you want—while still registering you before every model visit."
        imageSrc={IMAGES.sunset.src}
        imageAlt={IMAGES.sunset.alt}
        primaryCta={{ event: 'listing', label: 'Book a Listing Consultation' }}
        secondaryCta={{ label: 'Browse Kestrel inventory', href: '/listings' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            See <span className="italic text-amber-400">Kestrel</span> inventory while you list
          </>
        }
        lead="Track available homes and new plans in RealScout—then align your list date with builder hold times."
      />

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Two transactions, one advisor</p>
          <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
            What is my home worth{' '}
            <span className="italic text-amber-400">before I reserve at Kestrel?</span>
          </h2>
          <p className="mt-5 max-w-3xl text-stone-400 leading-relaxed">
            A sell-to-buy plan starts with your current equity, not a generic Summerlin pitch. We pair your list price
            and carry costs with builder deposits, rate-lock windows, and the communities on your Kestrel short list.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {listingApproach.map((item) => (
              <div key={item.h3} className="border border-stone-800 bg-stone-900/40 p-6">
                <h3 className="text-lg font-medium text-stone-100">{item.h3}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
              Order of operations
            </h2>
            <ol className="mt-8 space-y-6 text-sm text-stone-400">
              {[
                {
                  h3: 'Listing consultation first',
                  body: 'Review home condition, comparable sales, and how long you need to list before committing builder deposits.',
                },
                {
                  h3: 'Buyer registration before models',
                  body: `Call ${SITE.agent.phoneDisplay} before any sales-office visit so representation stays with Dr. Jan Duffy at each builder.`,
                },
                {
                  h3: 'Contingency design',
                  body: 'Sale contingencies, rent-backs, and bridge plans mapped to your Kestrel community and estimated completion date.',
                },
              ].map((step) => (
                <li key={step.h3} className="border-l border-amber-500/40 pl-4">
                  <h3 className="font-medium text-stone-100">{step.h3}</h3>
                  <p className="mt-1 leading-relaxed">{step.body}</p>
                </li>
              ))}
            </ol>
            <Link href="/why-representation" className="mt-8 inline-block text-sm text-amber-400 hover:text-amber-300">
              Why buyer registration matters →
            </Link>
          </div>
          <SectionMedia src={IMAGES.familyHome.src} alt={IMAGES.familyHome.alt} />
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="listing"
            description="Review your current home, target Kestrel communities, and a sell-to-buy timeline."
          />
        </div>
      </section>

      <section className="px-6 py-12">
        <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-stone-600">
          {SITE.agent.name}, REALTOR® | {SITE.agent.brokerage} · License {SITE.agent.license}
          <br />
          {SITE.address.streetAddress}, {SITE.address.addressLocality}, {SITE.address.addressRegion}{' '}
          {SITE.address.postalCode} ·{' '}
          <a href={`tel:${SITE.agent.phoneTel}`} className="text-amber-400">
            {SITE.agent.phoneDisplay}
          </a>
          <br />
          <span className="mt-4 block">
            MLS data via GLVAR. Information deemed reliable but not guaranteed. Register with your agent before
            visiting builder model homes.
          </span>
        </p>
        <p className="mt-6 text-center">
          <Link href="/" className="text-sm text-amber-400 hover:text-amber-300">
            ← Kestrel Village home search
          </Link>
        </p>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>Can I sell my current home to buy at Kestrel Village?</>}
        directAnswer="Yes. Dr. Jan Duffy coordinates listing strategy and Kestrel Village buyer representation so both timelines align. Book a listing consultation or call (725) 720-2805."
        entityBullets={[
          'Service: sell-to-buy coordination',
          'Place: Kestrel Village purchase',
          'Agent: Dr. Jan Duffy'
        ]}
        faqs={[
          { question: 'What calendar should sellers use?', answer: 'Use the listing consultation calendar for pricing and timing; use showing for Kestrel model tours.' }
        ]}
        calendlyEvent="listing"
      />

    </PageShell>
  );
}