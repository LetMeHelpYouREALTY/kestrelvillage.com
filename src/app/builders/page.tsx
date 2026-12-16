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

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

export const metadata: Metadata = {
  title: 'Kestrel Village Builders | Woodside, Lennar, Pulte, Taylor Morrison, KB Home',
  description:
    'Compare Kestrel Village builders with Dr. Jan Duffy: Woodside, Lennar, Pulte, Taylor Morrison, and KB Home. Search MLS inventory and register before model visits.',
  alternates: { canonical: absoluteUrl('/builders') },
  openGraph: {
    title: 'Kestrel Village Builders | Dr. Jan Duffy',
    description: 'Builder comparison and buyer representation for Kestrel Village new construction.',
    url: absoluteUrl('/builders'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.exterior.src }],
  },
  robots: { index: true, follow: true },
};

const builders = [
  {
    name: 'Woodside Homes',
    logo: '🏠',
    tagline: 'Building Dreams Since 1977',
    description: 'Woodside Homes has been building quality homes in the Southwest for over 45 years. Known for innovative floor plans, energy-efficient construction, and exceptional customer service. Part of the Sekisui House family, bringing Japanese craftsmanship to American homebuilding.',
    communities: [
      { name: 'Dove Rock', status: 'Now Preselling', price: 'From $520K', type: 'Townhomes', link: '/communities/dove-rock' },
      { name: 'Vireo', status: 'Final Opportunity', price: 'From $477K', type: '2-3 Story', link: '/communities/vireo' },
      { name: 'Falcon Crest', status: 'Now Selling', price: 'From $580K', type: 'Single-Story', link: '/communities/falcon-crest' },
    ],
    features: [
      'Energy Star® certified homes',
      'Smart home technology ready',
      'Premium kitchen and bath finishes',
      'Flexible floor plan options',
      '10-year structural warranty',
    ],
    website: 'https://www.woodsidehomes.com',
  },
  {
    name: 'Taylor Morrison',
    logo: '🏛️',
    tagline: 'Contemporary Spanish Architecture',
    description: 'Taylor Morrison brought contemporary Spanish architecture to Kestrel Village with their Crested Canyon community. Known for quality craftsmanship, innovative designs, and healthy home features. Crested Canyon is now sold out—contact Dr. Jan Duffy for resale opportunities.',
    communities: [
      { name: 'Crested Canyon', status: 'Sold Out', price: 'Resales Only', type: '2-3 Story', link: '/communities/crested-canyon' },
    ],
    features: [
      'Contemporary Spanish architecture',
      '9-foot ceilings throughout',
      'Rooftop decks on 3-story plans',
      'Healthy home products',
      'Secure gated community',
    ],
    website: 'https://www.taylormorrison.com',
  },
  {
    name: 'Lennar',
    logo: '🏡',
    tagline: 'Everything\'s Included®',
    description: 'Lennar is one of America\'s largest homebuilders, known for their Everything\'s Included® program that bundles premium features at no extra cost. Famous for their NextGen® homes—the home within a home perfect for multigenerational living.',
    communities: [
      { name: 'Mockingbird', status: 'Now Selling', price: 'From $838K', type: 'Two-Story', link: '/communities/mockingbird' },
    ],
    features: [
      'Everything\'s Included® upgrades',
      'NextGen® multigenerational suites',
      'Wi-Fi CERTIFIED™ homes',
      'Lennar Home Automation',
      'Premium appliance packages',
    ],
    website: 'https://www.lennar.com',
  },
  {
    name: 'Pulte Homes',
    logo: '🏘️',
    tagline: 'Life Tested® Designs',
    description: 'Pulte Homes builds Life Tested® homes designed around how people actually live. With 70+ years of experience, Pulte focuses on smart design, quality construction, and innovative features that adapt to your lifestyle.',
    communities: [
      { name: 'Blacktail', status: 'Now Selling', price: 'From $636K', type: 'Three-Story', link: '/communities/blacktail' },
    ],
    features: [
      'Life Tested® floor plans',
      'Rooftop decks',
      'Built-in smart home features',
      'Energy-efficient construction',
      'PulteGroup Quality Promise',
    ],
    website: 'https://www.pulte.com',
  },
  {
    name: 'KB Home',
    logo: '🏗️',
    tagline: 'Built to Order®',
    description: 'KB Home offers two neighborhoods in Kestrel Commons with their Built to Order® approach. Nighthawk features gated two-story homes, while Quail Cove introduces KB Home\'s first-ever three-story floor plans in Las Vegas.',
    communities: [
      { name: 'Nighthawk', status: 'Now Selling', price: 'From mid-$500K', type: 'Two-Story', link: '/communities/nighthawk' },
      { name: 'Quail Cove', status: 'Now Selling', price: 'From $455K', type: 'Three-Story', link: '/communities/quail-cove' },
    ],
    features: [
      'Built to Order® personalization',
      'First 3-story homes in Las Vegas (Quail Cove)',
      'Gated neighborhoods with private parks',
      'Tankless water heaters',
      'Smart thermostats included',
    ],
    website: 'https://www.kbhome.com',
  },
];

export default function BuildersPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Builders', path: '/builders' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/builders',
          name: 'Kestrel Village Builders',
          description:
            'Compare Woodside, Lennar, Pulte, Taylor Morrison, and KB Home in Kestrel Village with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        brand="Dr. Jan Duffy"
        h1={
          <>
            Five builders in Kestrel Village—one buyer&apos;s agent{' '}
            <span className="italic text-amber-400">advocating for you</span>
          </>
        }
        subhead="Woodside, Lennar, Pulte, Taylor Morrison, and KB Home each bring distinct plans and incentives. Dr. Jan Duffy registers you on first visit, compares inventory, and negotiates builder contracts."
        imageSrc={IMAGES.exterior.src}
        imageAlt={IMAGES.exterior.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: 'Call first', href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            MLS homes by <span className="italic text-amber-400">builder community</span>
          </>
        }
        lead="Resales and quick-move inventory update live. Book a showing after you shortlist—never tour a model without registering your agent."
      />

      <section className="border-b border-amber-500/20 bg-amber-500/5 px-6 py-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm text-stone-300">
            <strong className="text-amber-400">Before any model visit:</strong> call{' '}
            <a href={`tel:${SITE.agent.phoneTel}`} className="text-amber-400 underline-offset-2 hover:underline">
              {SITE.agent.phoneDisplay}
            </a>
            . Builder registration on your first visit protects your buyer representation rights.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <SectionMedia src={IMAGES.kitchen.src} alt={IMAGES.kitchen.alt} />
          <div>
            <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
              Builder search <span className="italic text-amber-400">without</span> guesswork
            </h2>
            <p className="mt-4 text-stone-400 leading-relaxed">
              Dr. Jan Duffy maps your square-footage, garage, and elevation goals to the right builder
              lineup—then coordinates tours across Dove Rock, Quail Cove, Mockingbird, Blacktail, and more.
            </p>
          </div>
        </div>
      </section>

      {/* Builders */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl space-y-16">
          {builders.map((builder, idx) => (
            <div key={idx} className="border border-stone-800 rounded-sm overflow-hidden">
              <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-8 border-b border-stone-800">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{builder.logo}</span>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-light text-stone-100" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {builder.name}
                    </h2>
                    <p className="text-amber-400 text-sm">{builder.tagline}</p>
                  </div>
                </div>
                <p className="text-stone-400 leading-relaxed max-w-3xl">{builder.description}</p>
              </div>

              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Communities */}
                  <div>
                    <h3 className="text-lg font-semibold text-stone-100 mb-4">Kestrel Village Communities</h3>
                    <div className="space-y-3">
                      {builder.communities.map((community, i) => (
                        <Link
                          key={i}
                          href={community.link}
                          className="flex items-center justify-between p-4 bg-stone-900/50 border border-stone-800 rounded-sm hover:border-amber-500/50 transition-all"
                        >
                          <div>
                            <span className="font-medium text-stone-100">{community.name}</span>
                            <span className="text-stone-500 text-sm ml-2">• {community.type}</span>
                          </div>
                          <div className="text-right">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              community.status === 'Now Selling' || community.status === 'Now Preselling' 
                                ? 'bg-green-500/20 text-green-400' 
                                : community.status === 'Final Opportunity' 
                                  ? 'bg-amber-500/20 text-amber-400'
                                  : 'bg-blue-500/20 text-blue-400'
                            }`}>
                              {community.status}
                            </span>
                            <p className="text-amber-400 text-sm mt-1">{community.price}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h3 className="text-lg font-semibold text-stone-100 mb-4">Builder Features</h3>
                    <ul className="space-y-3">
                      {builder.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-stone-400">
                          <span className="text-amber-500 mt-1">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a 
                      href={builder.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-6 text-amber-400 hover:text-amber-300 text-sm"
                    >
                      Visit {builder.name} Website
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Builder Comparison */}
      <section className="px-6 py-16 bg-stone-900">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-light md:text-3xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              Quick <span className="italic text-amber-400">Comparison</span>
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-stone-800">
                  <th className="py-4 px-4 text-stone-400 font-medium">Builder</th>
                  <th className="py-4 px-4 text-stone-400 font-medium">Starting Price</th>
                  <th className="py-4 px-4 text-stone-400 font-medium">Home Types</th>
                  <th className="py-4 px-4 text-stone-400 font-medium">Signature Feature</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-800/50">
                  <td className="py-4 px-4 text-stone-100">Woodside Homes</td>
                  <td className="py-4 px-4 text-amber-400">From $477K</td>
                  <td className="py-4 px-4 text-stone-300">Townhomes, 1-3 Story</td>
                  <td className="py-4 px-4 text-stone-400">Energy Star® Certified</td>
                </tr>
                <tr className="border-b border-stone-800/50">
                  <td className="py-4 px-4 text-stone-100">KB Home</td>
                  <td className="py-4 px-4 text-amber-400">From $455K</td>
                  <td className="py-4 px-4 text-stone-300">2-Story & 3-Story</td>
                  <td className="py-4 px-4 text-stone-400">Built to Order®</td>
                </tr>
                <tr className="border-b border-stone-800/50">
                  <td className="py-4 px-4 text-stone-100">Taylor Morrison</td>
                  <td className="py-4 px-4 text-stone-500">Sold Out</td>
                  <td className="py-4 px-4 text-stone-300">2-3 Story</td>
                  <td className="py-4 px-4 text-stone-400">Spanish Architecture</td>
                </tr>
                <tr className="border-b border-stone-800/50">
                  <td className="py-4 px-4 text-stone-100">Pulte Homes</td>
                  <td className="py-4 px-4 text-amber-400">From $636K</td>
                  <td className="py-4 px-4 text-stone-300">Three-Story</td>
                  <td className="py-4 px-4 text-stone-400">Rooftop Decks</td>
                </tr>
                <tr className="border-b border-stone-800/50">
                  <td className="py-4 px-4 text-stone-100">Lennar</td>
                  <td className="py-4 px-4 text-amber-400">From $838K</td>
                  <td className="py-4 px-4 text-stone-300">Two-Story</td>
                  <td className="py-4 px-4 text-stone-400">NextGen® Suites</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="showing"
            description="Tour multiple builder models in one trip—with registration and incentive questions handled up front."
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={<>Who represents buyers at Kestrel Village builder sales offices?</>}
        directAnswer={`Dr. Jan Duffy is the Kestrel Village specialist at Berkshire Hathaway HomeServices Nevada Properties. She registers you on the first model visit and compares Woodside, KB Home, Lennar, Pulte, and Taylor Morrison—call ${SITE.agent.phoneDisplay} first.`}
        entityBullets={[
          'Place: Kestrel Village & Kestrel Commons, Summerlin West NV 89138',
          'Builders: Woodside, KB Home, Lennar, Pulte, Taylor Morrison',
          'Agent: Dr. Jan Duffy, license S.0197614.LLC',
          'Service: first-visit registration + builder contract advocacy',
        ]}
        calendlyEvent="showing"
      />
    </PageShell>
  );
}
