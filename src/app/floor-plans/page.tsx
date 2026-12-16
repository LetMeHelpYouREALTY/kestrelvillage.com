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

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

export const metadata: Metadata = {
  title: 'Kestrel Village Floor Plans | New Construction Home Designs',
  description:
    'Compare Kestrel Village floor plans (1,441–3,335 sq ft) with Dr. Jan Duffy. Woodside, Lennar, Pulte, Taylor Morrison, and KB Home—then search live MLS homes.',
  alternates: { canonical: absoluteUrl('/floor-plans') },
  keywords: ['Kestrel Village floor plans', 'Summerlin new construction floor plans', 'Woodside Homes floor plans', 'Lennar NextGen', 'Pulte floor plans', 'Taylor Morrison', 'KB Home'],
  openGraph: {
    title: 'Kestrel Village Floor Plans | Home Designs',
    description: 'Explore floor plans from 1,441 to 3,335 sq ft in Kestrel Village. Townhomes, single-story, two-story, and NextGen options.',
    url: absoluteUrl('/floor-plans'),
    siteName: SITE.brand,
    images: [{ url: IMAGES.interior.src }],
    locale: 'en_US',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

const floorPlans = {
  woodside: {
    name: 'Woodside Homes',
    communities: [
      {
        name: 'Vireo',
        status: 'Final Opportunity',
        plans: [
          { name: 'Aspen', sqft: '1,441', beds: 2, baths: 2.5, stories: 2, garage: 2, price: 'From $477K' },
          { name: 'Sage', sqft: '1,623', beds: 3, baths: 2.5, stories: 2, garage: 2, price: 'From $495K' },
          { name: 'Acacia', sqft: '1,697', beds: 3, baths: 2.5, stories: 3, garage: 2, price: 'From $510K' },
          { name: 'Laurel', sqft: '1,884', beds: 3, baths: 3.5, stories: 3, garage: 2, price: 'From $525K' },
          { name: 'Rowan', sqft: '2,034', beds: 3, baths: 3.5, stories: 3, garage: 2, price: 'From $545K' },
        ],
      },
      {
        name: 'Dove Rock',
        status: 'Now Preselling',
        plans: [
          { name: 'Plan 1', sqft: '1,724', beds: 2, baths: 2.5, stories: 2, garage: 2, price: 'From $520K' },
          { name: 'Plan 2', sqft: '1,923', beds: 3, baths: 2.5, stories: 2, garage: 2, price: 'From $545K' },
          { name: 'Plan 3', sqft: '2,217', beds: 4, baths: 2.5, stories: 2, garage: 2, price: 'From $575K' },
        ],
      },
      {
        name: 'Falcon Crest',
        status: 'Coming Soon',
        plans: [
          { name: 'Plan A', sqft: '1,950', beds: 3, baths: 2.5, stories: 1, garage: 3, price: 'From $580K' },
          { name: 'Plan B', sqft: '2,084', beds: 4, baths: 3, stories: 1, garage: 3, price: 'From $610K' },
          { name: 'Plan C', sqft: '2,218', beds: 5, baths: 3.5, stories: 1, garage: 3, price: 'From $640K' },
        ],
      },
    ],
  },
  lennar: {
    name: 'Lennar',
    communities: [
      {
        name: 'Mockingbird',
        status: 'Now Selling',
        plans: [
          { name: 'Bobby', sqft: '3,000', beds: 5, baths: 3, stories: 2, garage: 2, price: 'From $838K', nextgen: false },
          { name: 'Peter', sqft: '3,167', beds: 5, baths: 4, stories: 2, garage: 3, price: 'From $875K', nextgen: false },
          { name: 'Greg NextGen', sqft: '3,335', beds: 5, baths: 4, stories: 2, garage: 3, price: 'From $920K', nextgen: true },
        ],
      },
    ],
  },
  pulte: {
    name: 'Pulte Homes',
    communities: [
      {
        name: 'Blacktail',
        status: 'Now Selling',
        plans: [
          { name: 'The Kendall', sqft: '2,338', beds: 3, baths: 2.5, stories: 3, garage: 2, price: 'From $636K' },
          { name: 'The Hayden', sqft: '2,503', beds: 3, baths: 2.5, stories: 3, garage: 2, price: 'From $642K' },
          { name: 'The Carson', sqft: '2,473', beds: 3, baths: 2.5, stories: 3, garage: 2, price: 'From $644K' },
          { name: 'The Peyton', sqft: '2,572', beds: 3, baths: 2.5, stories: 3, garage: 2, price: 'From $649K' },
        ],
      },
    ],
  },
  taylorMorrison: {
    name: 'Taylor Morrison',
    communities: [
      {
        name: 'Crested Canyon',
        status: 'Sold Out',
        plans: [
          { name: 'Plan 1', sqft: '1,649', beds: 3, baths: 2, stories: 2, garage: 2, price: 'Sold Out' },
          { name: 'Plan 2', sqft: '1,850', beds: 3, baths: 2, stories: 2, garage: 2, price: 'Sold Out' },
          { name: 'Plan 3', sqft: '2,050', beds: 4, baths: 2, stories: 3, garage: 2, price: 'Sold Out' },
          { name: 'Plan 4', sqft: '2,242', beds: 4, baths: 2, stories: 3, garage: 2, price: 'Sold Out' },
        ],
      },
    ],
  },
  kbHome: {
    name: 'KB Home',
    communities: [
      {
        name: 'Nighthawk',
        status: 'Now Selling',
        plans: [
          { name: 'Plan 1720', sqft: '1,720', beds: 3, baths: 2.5, stories: 2, garage: 2, price: 'From mid-$500K' },
          { name: 'Plan 1787', sqft: '1,787', beds: 3, baths: 2.5, stories: 2, garage: 2, price: 'From mid-$500K' },
          { name: 'Plan 2069', sqft: '2,069', beds: 4, baths: 2.5, stories: 2, garage: 2, price: 'From high $500K' },
          { name: 'Plan 2089', sqft: '2,089', beds: 5, baths: 3, stories: 2, garage: 2, price: 'From $600K' },
          { name: 'Plan 2144', sqft: '2,114', beds: 5, baths: 3, stories: 2, garage: 2, price: 'From $600K' },
          { name: 'Plan 2466', sqft: '2,466', beds: 5, baths: 4, stories: 2, garage: 2, price: 'From mid-$600K' },
        ],
      },
      {
        name: 'Quail Cove',
        status: 'Now Selling',
        plans: [
          { name: 'Plan 1651', sqft: '1,651', beds: 3, baths: 3.5, stories: 3, garage: 2, price: 'From $455K' },
          { name: 'Plan 1920', sqft: '1,920', beds: 4, baths: 3.5, stories: 3, garage: 2, price: 'From low $500K' },
          { name: 'Plan 2226', sqft: '2,226', beds: 4, baths: 3.5, stories: 3, garage: 2, price: 'From mid-$500K' },
          { name: 'Plan 2302', sqft: '2,302', beds: 4, baths: 3.5, stories: 3, garage: 2, price: 'From mid-$500K' },
        ],
      },
    ],
  },
};

const floorPlanFaqs = [
  {
    question: 'What size range are Kestrel Village floor plans?',
    answer:
      'Plans in Kestrel Village generally run from about 1,441 sq ft townhomes up to roughly 3,335 sq ft two-story designs, depending on builder and community. Dr. Jan Duffy matches square footage and bed count to your search.',
  },
  {
    question: 'Which builder offers NextGen suites at Kestrel Village?',
    answer:
      'Lennar’s Mockingbird community includes NextGen floor plans with a private suite. Dr. Jan Duffy can tour available models and check current inventory.',
  },
];

export default function FloorPlansPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Floor Plans', path: '/floor-plans' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/floor-plans',
          name: 'Kestrel Village Floor Plans',
          description: 'Compare builder floor plans and search MLS homes with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        brand="Dr. Jan Duffy"
        h1={
          <>
            Kestrel Village floor plans—{' '}
            <span className="italic text-amber-400">matched to your search</span>
          </>
        }
        subhead="From 1,441 sq ft townhomes to 3,335 sq ft two-story designs across Woodside, KB Home, Lennar, Pulte, and Taylor Morrison. Compare plans, then book a private model tour."
        imageSrc={IMAGES.interior.src}
        imageAlt={IMAGES.interior.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: 'Call', href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            MLS homes by <span className="italic text-amber-400">plan size</span>
          </>
        }
      />

      <section className="border-b border-stone-800/60 px-6 py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <SectionMedia src={IMAGES.kitchen.src} alt={IMAGES.kitchen.alt} />
          <div>
            <h2 className="text-2xl font-light md:text-3xl" style={playfair}>
              Shortlist plans before you tour
            </h2>
            <p className="mt-4 text-sm text-stone-400 leading-relaxed">
              Dr. Jan Duffy has walked every Kestrel Village model—she narrows communities by bed count,
              stories, garage, and budget before you step into a sales office.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="px-6 py-8 bg-stone-900/50 border-b border-stone-800/50">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-light text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>14+</div>
              <div className="text-xs text-stone-500 uppercase tracking-wider mt-1">Floor Plans</div>
            </div>
            <div>
              <div className="text-2xl font-light text-blue-400" style={{ fontFamily: "'Playfair Display', serif" }}>1,441</div>
              <div className="text-xs text-stone-500 uppercase tracking-wider mt-1">Min Sq Ft</div>
            </div>
            <div>
              <div className="text-2xl font-light text-purple-400" style={{ fontFamily: "'Playfair Display', serif" }}>3,335</div>
              <div className="text-xs text-stone-500 uppercase tracking-wider mt-1">Max Sq Ft</div>
            </div>
            <div>
              <div className="text-2xl font-light text-green-400" style={{ fontFamily: "'Playfair Display', serif" }}>2-5</div>
              <div className="text-xs text-stone-500 uppercase tracking-wider mt-1">Bedrooms</div>
            </div>
          </div>
        </div>
      </section>

      {/* Woodside Homes */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl">🏠</span>
            <div>
              <h2 className="text-2xl font-light md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Woodside <span className="italic text-amber-400">Homes</span>
              </h2>
              <p className="text-stone-400 text-sm">3 Communities • Energy Star® Certified</p>
            </div>
          </div>

          {floorPlans.woodside.communities.map((community, idx) => (
            <div key={idx} className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-stone-100">{community.name}</h3>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  community.status === 'Now Selling' || community.status === 'Now Preselling' 
                    ? 'bg-green-500/20 text-green-400' 
                    : community.status === 'Final Opportunity' 
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-blue-500/20 text-blue-400'
                }`}>
                  {community.status}
                </span>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {community.plans.map((plan, i) => (
                  <div key={i} className="bg-stone-900/50 border border-stone-800 rounded-sm p-5 hover:border-amber-500/30 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-medium text-stone-100">{plan.name}</h4>
                      <span className="text-amber-400 font-semibold text-sm">{plan.price}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>📐</span> {plan.sqft} sq ft
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🛏️</span> {plan.beds} bed
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🚿</span> {plan.baths} bath
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🏗️</span> {plan.stories} story
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-stone-800 text-xs text-stone-500">
                      {plan.garage}-car garage
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lennar */}
      <section className="px-6 py-16 bg-stone-900">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl">🏡</span>
            <div>
              <h2 className="text-2xl font-light md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                <span className="italic text-purple-400">Lennar</span>
              </h2>
              <p className="text-stone-400 text-sm">Everything&apos;s Included® • NextGen® Homes</p>
            </div>
          </div>

          {floorPlans.lennar.communities.map((community, idx) => (
            <div key={idx} className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-stone-100">{community.name}</h3>
                <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                  {community.status}
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {community.plans.map((plan, i) => (
                  <div key={i} className={`bg-stone-950 border rounded-sm p-5 hover:border-purple-500/50 transition-all ${
                    plan.nextgen ? 'border-purple-500/30' : 'border-stone-800'
                  }`}>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-lg font-medium text-stone-100">{plan.name}</h4>
                        {plan.nextgen && (
                          <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full">
                            NextGen® Suite
                          </span>
                        )}
                      </div>
                      <span className="text-purple-400 font-semibold text-sm">{plan.price}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>📐</span> {plan.sqft} sq ft
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🛏️</span> {plan.beds} bed
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🚿</span> {plan.baths} bath
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🏗️</span> {plan.stories} story
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-stone-800 text-xs text-stone-500">
                      {plan.garage}-car garage • Everything&apos;s Included®
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* NextGen Explainer */}
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-sm p-6 mt-8">
            <h3 className="text-lg font-semibold text-purple-400 mb-2">What is NextGen®?</h3>
            <p className="text-stone-400 text-sm">
              Lennar&apos;s NextGen® homes feature a &quot;home within a home&quot; — a private suite with its own 
              entrance, living area, bedroom, bathroom, kitchenette, and laundry. Perfect for multigenerational 
              living, adult children, or rental income.
            </p>
          </div>
        </div>
      </section>

      {/* Pulte Homes */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl">🏘️</span>
            <div>
              <h2 className="text-2xl font-light md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Pulte <span className="italic text-blue-400">Homes</span>
              </h2>
              <p className="text-stone-400 text-sm">Life Tested® Designs • Three-Story with Rooftop Decks</p>
            </div>
          </div>

          {floorPlans.pulte.communities.map((community, idx) => (
            <div key={idx} className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-stone-100">{community.name}</h3>
                <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-400">
                  {community.status}
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {community.plans.map((plan, i) => (
                  <div key={i} className="bg-stone-900/50 border border-stone-800 rounded-sm p-5 hover:border-blue-500/30 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-medium text-stone-100">{plan.name}</h4>
                      <span className="text-blue-400 font-semibold text-sm">{plan.price}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>📐</span> {plan.sqft} sq ft
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🛏️</span> {plan.beds} bed
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🚿</span> {plan.baths} bath
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🏗️</span> {plan.stories} story
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-stone-800 text-xs text-stone-500">
                      {plan.garage}-car garage • Rooftop Deck • Life Tested®
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Taylor Morrison */}
      <section className="px-6 py-16 bg-stone-900">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl">🏛️</span>
            <div>
              <h2 className="text-2xl font-light md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                Taylor <span className="italic text-orange-400">Morrison</span>
              </h2>
              <p className="text-stone-400 text-sm">Contemporary Spanish Architecture • 9-Foot Ceilings</p>
            </div>
          </div>

          {floorPlans.taylorMorrison.communities.map((community, idx) => (
            <div key={idx} className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-stone-100">{community.name}</h3>
                <span className={`text-xs px-3 py-1 rounded-full ${community.status === 'Sold Out' ? 'bg-stone-700 text-stone-400' : 'bg-orange-500/20 text-orange-400'}`}>
                  {community.status}
                </span>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {community.plans.map((plan, i) => (
                  <div key={i} className="bg-stone-950 border border-stone-800 rounded-sm p-5 hover:border-orange-500/30 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-medium text-stone-100">{plan.name}</h4>
                      <span className="text-orange-400 font-semibold text-sm">{plan.price}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>📐</span> {plan.sqft} sq ft
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🛏️</span> {plan.beds} bed
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🚿</span> {plan.baths} bath
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🏗️</span> {plan.stories} story
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-stone-800 text-xs text-stone-500">
                      {plan.garage}-car garage • 9-ft ceilings • Gated
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* KB Home */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl">🏗️</span>
            <div>
              <h2 className="text-2xl font-light md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                KB <span className="italic text-cyan-400">Home</span>
              </h2>
              <p className="text-stone-400 text-sm">Built to Order® • 2 Neighborhoods in Kestrel Commons • First 3-Story in Las Vegas</p>
            </div>
          </div>

          {floorPlans.kbHome.communities.map((community, idx) => (
            <div key={idx} className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-stone-100">{community.name}</h3>
                <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                  {community.status}
                </span>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {community.plans.map((plan, i) => (
                  <div key={i} className="bg-stone-900/50 border border-stone-800 rounded-sm p-5 hover:border-cyan-500/30 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-medium text-stone-100">{plan.name}</h4>
                      <span className="text-cyan-400 font-semibold text-sm">{plan.price}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>📐</span> {plan.sqft} sq ft
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🛏️</span> {plan.beds} bed
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🚿</span> {plan.baths} bath
                      </div>
                      <div className="flex items-center gap-2 text-stone-400">
                        <span>🏗️</span> {plan.stories} story
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-stone-800 text-xs text-stone-500">
                      {plan.garage}-car garage • WaterSense® • Loft Available
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Kestrel Commons Note */}
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-sm p-6 mt-8">
            <h3 className="text-lg font-semibold text-cyan-400 mb-2">Kestrel Commons by KB Home</h3>
            <p className="text-stone-400 text-sm">
              Nighthawk and Quail Cove are located in Kestrel Commons, west of the 215 Beltway on elevated topography 
              overlooking the Las Vegas Valley. Quail Cove features KB Home&apos;s first-ever three-story floor plans in Las Vegas. 
              Easy access to Downtown Summerlin for shopping, dining, and entertainment.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="showing"
            description="Tour the floor plans on your shortlist with first-visit builder registration handled."
          />
        </div>
      </section>

      <p className="mx-auto max-w-3xl px-6 pb-4 text-center text-xs text-stone-600">
        Floor plans and pricing change without notice. Confirm availability with Dr. Jan Duffy or the builder.
      </p>

      <SeoAeoGeoBlock
        h2={<>Who helps buyers compare Kestrel Village floor plans?</>}
        directAnswer={`Dr. Jan Duffy is the Kestrel Village specialist at Berkshire Hathaway HomeServices Nevada Properties. She shortlists builder plans from 1,441–3,335 sq ft and books private model tours—call ${SITE.agent.phoneDisplay} before your first visit.`}
        entityBullets={[
          'Place: Kestrel Village, Summerlin West, Las Vegas NV 89138',
          'Builders: Woodside, KB Home, Lennar, Pulte, Taylor Morrison',
          'Agent: Dr. Jan Duffy, license S.0197614.LLC',
          'Service: floor-plan matching + MLS inventory search',
        ]}
        faqs={floorPlanFaqs}
        calendlyEvent="showing"
      />
    </PageShell>
  );
}
