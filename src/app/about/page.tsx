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
import { IMAGES } from '@/lib/images';
import { breadcrumbSchema, realEstateAgentSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Dr. Jan Duffy | Kestrel Village Home-Search Specialist',
  description:
    'Dr. Jan Duffy helps buyers find luxury new construction in Kestrel Village, Summerlin West. Licensed since 2008, $127M+ in Las Vegas sales. Call (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/about') },
  openGraph: {
    title: 'About Dr. Jan Duffy | Kestrel Village REALTOR®',
    description:
      'Hyperlocal buyer representation for Kestrel Village—first-visit registration, builder contracts, and private showings.',
    url: absoluteUrl('/about'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.consultation.src }],
  },
};

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/about',
          name: 'About Dr. Jan Duffy',
          description: 'Kestrel Village luxury new-construction specialist in Summerlin West.',
        })}
      />

      <PageHero
        priority
        brand="Dr. Jan Duffy"
        h1={
          <>
            Your Kestrel Village <span className="italic text-amber-400">home-search</span> specialist
          </>
        }
        subhead="One focus: matching you to the right plan, lot, and builder inside Kestrel Village—with first-visit registration, contract review, and negotiation at no extra cost to you on new construction."
        imageSrc={IMAGES.consultation.src}
        imageAlt={IMAGES.consultation.alt}
        primaryCta={{ event: 'buyer', label: 'Book a Buyer Consultation' }}
        secondaryCta={{ label: 'Browse listings', href: '/listings' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Current <span className="italic text-amber-400">Kestrel Village</span> inventory
          </>
        }
        lead="MLS listings update in RealScout. Spot a home—then book a consultation so your builder registration stays with Dr. Jan Duffy."
      />

      <section className="px-6 py-16 border-b border-stone-800/60">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { value: 'Since 2008', label: 'Nevada license' },
              { value: 'Ph.D.', label: 'Research' },
              { value: '$127M+', label: 'Las Vegas sales' },
              { value: '5.0★', label: 'Realtor.com reviews' },
            ].map((stat) => (
              <div key={stat.label} className="border border-stone-800 bg-stone-900/40 p-6 text-center">
                <p className="text-2xl font-light text-amber-400 md:text-3xl" style={playfair}>
                  {stat.value}
                </p>
                <p className="mt-2 text-xs uppercase tracking-wider text-stone-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Why work with Jan</p>
            <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
              New construction needs a <span className="italic text-amber-400">different</span> playbook
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed">
              Resale offers close in weeks. Builder deals span months of deposits, design-center choices, and
              incentive windows. Dr. Jan Duffy has guided buyers through Kestrel Village communities from Woodside,
              KB Home, Lennar, Pulte, and Taylor Morrison—reviewing contracts since 2008 with a research-trained eye
              on the details that move price and timeline.
            </p>
            <p className="mt-4 text-stone-400 leading-relaxed">
              She does not run a citywide lead funnel. Inventory alerts, model tours, and negotiation stay scoped to
              Kestrel Village and your short list inside Summerlin West (ZIP 89138).
            </p>
            <h3 className="mt-8 text-lg font-medium text-stone-100">What you get on every search</h3>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              {[
                'Buyer registration at the sales office before your first model visit',
                'Side-by-side comparison of plans, lot premiums, and active incentives',
                'Line-by-line contract review and upgrade-credit negotiation',
                'Inspection and walkthrough coordination through closing',
              ].map((item) => (
                <li key={item} className="border-l border-amber-500/40 pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <SectionMedia src={IMAGES.luxuryInterior.src} alt={IMAGES.luxuryInterior.alt} />
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Service scope</p>
          <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
            Built for <span className="italic text-amber-400">Kestrel Village</span> buyers
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                h3: 'Hyperlocal inventory',
                body: 'Eight neighborhoods, multiple builders—shortlists tied to your floor-plan and garage requirements, not generic metro alerts.',
              },
              {
                h3: 'Zero extra buyer fee',
                body: 'On registered new construction, the builder pays commission. Her negotiation and contract work does not add a line item to your side.',
              },
              {
                h3: 'Sell-to-buy coordination',
                body: 'Listing your current home while reserving a Kestrel build? She coordinates both sides—see the dedicated sell-to-buy page.',
              },
            ].map((card) => (
              <div key={card.h3} className="border border-stone-800 bg-stone-950 p-6">
                <h3 className="text-lg font-medium text-stone-100">{card.h3}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-400">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/why-representation" className="text-sm text-amber-400 hover:text-amber-300">
              Why buyer representation matters →
            </Link>
            <Link href="/kestrel-village" className="text-sm text-amber-400 hover:text-amber-300">
              Kestrel Village overview →
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="buyer"
            description="30-minute strategy call: communities, budget, financing timeline, and first-visit registration."
          />
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-light md:text-3xl" style={playfair}>
            {SITE.agent.name}
          </h2>
          <p className="mt-2 text-stone-400">
            {SITE.agent.brokerage} · License {SITE.agent.license}
          </p>
          <p className="mt-4 text-stone-300">
            {SITE.address.streetAddress}, {SITE.address.addressLocality}, {SITE.address.addressRegion}{' '}
            {SITE.address.postalCode}
          </p>
          <p className="mt-4">
            <a href={`tel:${SITE.agent.phoneTel}`} className="text-xl text-amber-400 hover:text-amber-300">
              {SITE.agent.phoneDisplay}
            </a>
          </p>
          <CalendlyLink
            event="showing"
            className="mt-6 inline-flex bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-400"
          >
            Book a Private Showing
          </CalendlyLink>
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>Who is Dr. Jan Duffy for Kestrel Village buyers?</>}
        directAnswer="Dr. Jan Duffy is a Nevada REALTOR® (S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties who specializes in finding Kestrel Village homes in Summerlin West. Call (725) 720-2805 before model visits."
        entityBullets={[
          'Agent: Dr. Jan Duffy',
          'License: S.0197614.LLC',
          'Focus: Kestrel Village home search',
          'Phone: (725) 720-2805'
        ]}
        faqs={[
          { question: 'What does Dr. Jan Duffy specialize in?', answer: 'Hyperlocal buyer representation for Kestrel Village new construction in Summerlin West, Las Vegas.' }
        ]}
        calendlyEvent="buyer"
      />

    </PageShell>
  );
}