import type { Metadata } from 'next';
import { CalendlyInline } from '@/components/CalendlyInline';
import { CalendlyLink } from '@/components/CalendlyLink';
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
  title: 'Kestrel Village Amenities | Parks, Trails & Recreation',
  description:
    'Explore Kestrel Village amenities with Dr. Jan Duffy: Kestrel Creek Arroyo, Bluebird Park, trails, and Summerlin West recreation—then search live MLS homes.',
  alternates: { canonical: absoluteUrl('/amenities') },
  openGraph: {
    title: 'Kestrel Village Amenities | Dr. Jan Duffy',
    description: 'Parks, trails, and outdoor spaces in Kestrel Village, Summerlin West.',
    url: absoluteUrl('/amenities'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.vista.src }],
  },
  robots: { index: true, follow: true },
};

const villageFeatures = [
  {
    title: 'Walking Trails',
    desc: 'Interconnected paths linking neighborhoods, parks, and future village amenities.',
  },
  {
    title: 'Elevated Views',
    desc: '3,000+ ft elevation provides panoramic Las Vegas valley and mountain vistas.',
  },
  {
    title: 'Walkable Layout',
    desc: 'Sidewalks and trails connect each Kestrel Village community.',
  },
  {
    title: 'Desert Landscaping',
    desc: 'Native, water-efficient landscaping designed for the Mojave climate.',
  },
  {
    title: 'Gated Neighborhoods',
    desc: 'Select communities offer controlled entry and private parks.',
  },
  {
    title: 'Future Retail',
    desc: 'Planned commercial and retail services within the master plan.',
  },
];

const summerlinAmenities = [
  {
    title: 'Downtown Summerlin',
    desc: '1.6 million sq ft of shopping, dining, and entertainment including 125+ stores and a minor league ballpark.',
    distance: '10 min drive',
  },
  {
    title: 'Red Rock Canyon',
    desc: '13-mile scenic drive, hiking, and desert landscapes west of Summerlin.',
    distance: '15 min drive',
  },
  {
    title: 'Championship Golf',
    desc: 'TPC Summerlin (PGA Tour), Bear\'s Best, and Siena Golf Club.',
    distance: '10-15 min drive',
  },
  {
    title: 'Aquatic Center',
    desc: 'Summerlin Pool and Aquatic Center with lap swimming and seasonal programs.',
    distance: '15 min drive',
  },
  {
    title: 'The Smith Center',
    desc: 'Performing arts center hosting Broadway shows, concerts, and cultural events.',
    distance: '20 min drive',
  },
  {
    title: 'Medical Facilities',
    desc: 'Summerlin Hospital Medical Center and medical offices throughout the district.',
    distance: '10 min drive',
  },
];

export default function AmenitiesPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Amenities', path: '/amenities' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/amenities',
          name: 'Kestrel Village Amenities',
          description:
            'Parks, trails, and recreation near Kestrel Village homes with buyer search support from Dr. Jan Duffy.',
        })}
      />

      <PageHero
        brand="Dr. Jan Duffy"
        h1={
          <>
            Kestrel Village amenities—and the homes{' '}
            <span className="italic text-amber-400">steps from the trails</span>
          </>
        }
        subhead="Tour arroyo parks, Bluebird play space, and Summerlin West recreation—then search live MLS inventory and book a private showing with your Kestrel Village buyer’s agent."
        imageSrc={IMAGES.vista.src}
        imageAlt={IMAGES.vista.alt}
        primaryCta={{ event: 'showing', label: 'Book a Trail-Area Showing' }}
        secondaryCta={{ label: 'Call', href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Homes near Kestrel Village{' '}
            <span className="italic text-amber-400">parks &amp; trails</span>
          </>
        }
        lead="Filter MLS listings for Summerlin West and Kestrel Village. When a floor plan fits your lifestyle, schedule a tour—call before any model visit."
      />

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Featured park</p>
            <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
              Kestrel Creek <span className="italic text-green-400">Arroyo</span>
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed">
              The heart of Kestrel Village is this 7.5-acre linear park that winds through the community.
              Opened in 2025, Kestrel Creek Arroyo features meandering walking paths, passive turf areas,
              and shaded seating along desert-adapted landscaping.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-stone-300">
              {[
                '7.5 acres of landscaped green space',
                'Interconnected walking and jogging trails',
                'Passive turf areas for recreation',
                'Shaded seating and gathering spots',
                'Connectivity between neighborhoods',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-green-500">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <SectionMedia src={IMAGES.redRock.src} alt={IMAGES.redRock.alt} />
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <SectionMedia
            src={IMAGES.neighborhood.src}
            alt={IMAGES.neighborhood.alt}
            className="order-2 lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Neighborhood park</p>
            <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
              Bluebird <span className="italic text-amber-400">Park</span>
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed">
              Bluebird Park centers on climbing play structures, age-rated equipment, and open lawn—
              with shaded seating areas overlooking the playground.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-stone-300">
              {[
                'Modern climbing play structures',
                'Age-rated playground equipment',
                'Shaded seating adjacent to play areas',
                'Open lawn areas',
                'Enclosed playground layout',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-amber-500">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-3xl font-light md:text-4xl" style={playfair}>
            Village <span className="italic text-amber-400">features</span>
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {villageFeatures.map((item) => (
              <div
                key={item.title}
                className="border border-stone-800 bg-stone-900/40 p-6 transition-colors hover:border-amber-500/30"
              >
                <h3 className="text-lg font-medium text-stone-100">{item.title}</h3>
                <p className="mt-2 text-sm text-stone-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Beyond the village</p>
          <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
            Summerlin <span className="italic text-amber-400">amenities</span>
          </h2>
          <p className="mt-4 max-w-2xl text-stone-400">
            Kestrel Village sits inside Summerlin West—Dr. Jan Duffy helps you match commute times and
            lifestyle priorities to the right community and lot.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {summerlinAmenities.map((item) => (
              <div
                key={item.title}
                className="border border-stone-800 bg-stone-950/60 p-6 hover:border-amber-500/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-medium text-stone-100">{item.title}</h3>
                  <span className="shrink-0 bg-amber-500/10 px-2 py-1 text-xs text-amber-400">
                    {item.distance}
                  </span>
                </div>
                <p className="mt-2 text-sm text-stone-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
              Year-round <span className="italic text-amber-400">outdoor living</span>
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed">
              Kestrel Village&apos;s elevation runs cooler than the valley floor—relevant when you are
              comparing lots, orientation, and outdoor space across builders.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-2xl text-amber-400" style={playfair}>
                  300+
                </p>
                <p className="mt-1 text-xs text-stone-500">Sunny days (metro avg.)</p>
              </div>
              <div>
                <p className="text-2xl text-amber-400" style={playfair}>
                  3,000+
                </p>
                <p className="mt-1 text-xs text-stone-500">Ft elevation</p>
              </div>
              <div>
                <p className="text-2xl text-amber-400" style={playfair}>
                  5–10°
                </p>
                <p className="mt-1 text-xs text-stone-500">Cooler vs. valley</p>
              </div>
            </div>
            <CalendlyLink
              event="showing"
              className="mt-10 inline-flex bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-400"
            >
              Walk the trails on a private tour
            </CalendlyLink>
          </div>
          <SectionMedia src={IMAGES.pool.src} alt={IMAGES.pool.alt} />
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="showing"
            description="See Kestrel Creek Arroyo, model homes, and available inventory—with first-visit builder registration handled."
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={<>Who helps buyers find homes near Kestrel Village parks and trails?</>}
        directAnswer={`Dr. Jan Duffy is the Kestrel Village specialist at Berkshire Hathaway HomeServices Nevada Properties. She books trail-area showings and searches MLS inventory near Kestrel Creek Arroyo and Bluebird Park—call ${SITE.agent.phoneDisplay} before model visits.`}
        entityBullets={[
          'Place: Kestrel Village, Summerlin West, Las Vegas NV 89138',
          'Amenities: Kestrel Creek Arroyo (7.5 acres), Bluebird Park, village trails',
          'Agent: Dr. Jan Duffy, license S.0197614.LLC',
          'Service: luxury new-construction buyer representation',
        ]}
        faqs={[
          {
            question: 'What is Kestrel Creek Arroyo?',
            answer:
              'Kestrel Creek Arroyo is a 7.5-acre linear park opened in 2025 with walking paths and desert landscaping through Kestrel Village.',
          },
        ]}
        calendlyEvent="showing"
      />
    </PageShell>
  );
}