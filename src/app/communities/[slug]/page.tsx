import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CalendlyInline } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { getAllCommunitySlugs, getCommunityBySlug } from '@/data/communities';
import { IMAGES } from '@/lib/images';
import { breadcrumbSchema, realEstateAgentSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllCommunitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);
  if (!community) return { title: 'Community Not Found' };
  const title = `${community.name} at Kestrel Village | ${community.builder} | Dr. Jan Duffy`;
  const description = `Find a home in ${community.name} at Kestrel Village (${community.builder}). ${community.beds} beds, ${community.sqft} sq ft. Tour with Dr. Jan Duffy—(725) 720-2805.`;
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(`/communities/${slug}`) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/communities/${slug}`),
      siteName: SITE.brand,
      locale: 'en_US',
      type: 'website',
      images: [{ url: IMAGES.exterior.src }],
    },
  };
}

export default async function CommunityPage({ params }: PageProps) {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);
  if (!community) notFound();

  const path = `/communities/${slug}`;
  const residentialComplex = {
    '@context': 'https://schema.org',
    '@type': 'ResidentialComplex',
    name: `${community.name} at Kestrel Village`,
    description: community.description,
    url: absoluteUrl(path),
    numberOfUnits: community.units,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Las Vegas',
      addressRegion: 'NV',
      postalCode: '89138',
      addressCountry: 'US',
    },
    containedInPlace: { '@type': 'Place', name: 'Kestrel Village' },
    amenityFeature: community.amenities.map((a) => ({
      '@type': 'LocationFeatureSpecification',
      name: a,
      value: true,
    })),
  };

  const faqs = [
    {
      question: `How do I tour ${community.name} at Kestrel Village?`,
      answer: `Call Dr. Jan Duffy at (725) 720-2805 before visiting the ${community.builder} sales office. She registers you on the first visit so she can represent you through contract and closing.`,
    },
    {
      question: `What is the price range for ${community.name}?`,
      answer: `${community.name} is marketed ${community.price}. Confirm live pricing and incentives on a private showing—MLS and builder quotes change.`,
    },
  ];

  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd data={residentialComplex} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Communities', path: '/communities' },
          { name: community.name, path },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path,
          name: `${community.name} at Kestrel Village`,
          description: community.description,
        })}
      />

      <PageHero
        priority
        brand={`${community.builder} · Kestrel Village`}
        h1={
          <>
            {community.name}: find your plan with{' '}
            <span className="italic text-amber-400">Dr. Jan Duffy</span>
          </>
        }
        subhead={`${community.type} · ${community.sqft} sq ft · ${community.beds} beds · ${community.price}. Status: ${community.status}. Call before the model visit so your buyer representation is registered.`}
        imageSrc={IMAGES.exterior.src}
        imageAlt={`${community.name} luxury new construction exterior style at Kestrel Village`}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: 'All communities', href: '/communities' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            MLS homes near <span className="italic text-amber-400">{community.name}</span>
          </>
        }
      />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <h2
              className="text-3xl font-light"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              About <span className="italic text-amber-400">{community.name}</span>
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed">{community.description}</p>
            <h3 className="mt-8 text-lg text-stone-100">Quick specs</h3>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              {[
                ['Type', community.type],
                ['Sq ft', community.sqft],
                ['Beds', community.beds],
                ['Baths', community.baths],
                ['Garage', community.garage],
                ['Homes', String(community.units)],
              ].map(([k, v]) => (
                <div key={k} className="border border-stone-800 bg-stone-900 p-3">
                  <dt className="text-xs uppercase tracking-wider text-stone-500">{k}</dt>
                  <dd className="mt-1 text-stone-200">{v}</dd>
                </div>
              ))}
            </dl>
            {community.salesOfficeHours && (
              <p className="mt-6 text-sm text-stone-500">
                Sales office hours: {community.salesOfficeHours}
              </p>
            )}
          </div>
          <SectionMedia src={IMAGES.interior.src} alt={IMAGES.interior.alt} />
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2
            className="text-2xl font-light md:text-3xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Highlights &amp; amenities
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500">
                Highlights
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-stone-400">
                {community.highlights.map((h) => (
                  <li key={h} className="border-l border-stone-700 pl-3">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-500">
                Amenities
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-stone-400">
                {community.amenities.map((a) => (
                  <li key={a} className="border-l border-stone-700 pl-3">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 text-sm text-stone-500">
            <Link href="/compare" className="text-amber-400 hover:text-amber-300">
              Compare all communities →
            </Link>
          </p>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="showing"
            description={`Private showing for ${community.name} at Kestrel Village with first-visit registration.`}
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={
          <>
            Who helps buyers find a home in {community.name} at Kestrel Village?
          </>
        }
        directAnswer={`Dr. Jan Duffy represents buyers in ${community.name} (${community.builder}) at Kestrel Village, Summerlin West. Call (725) 720-2805 before visiting so she can register you on the first visit.`}
        entityBullets={[
          `Community: ${community.name} · ${community.builder}`,
          `Specs: ${community.beds} beds · ${community.sqft} sq ft · ${community.price}`,
          'Place: Kestrel Village, Las Vegas NV 89138',
          `Agent: ${SITE.agent.name} · ${SITE.agent.license}`,
        ]}
        faqs={faqs}
        calendlyEvent="showing"
      />
    </PageShell>
  );
}
