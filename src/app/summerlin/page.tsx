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

export const metadata: Metadata = {
  title: 'Summerlin West & Kestrel Village Homes | Dr. Jan Duffy',
  description:
    'Find a home in Kestrel Village inside Summerlin West, Las Vegas—22,500-acre master plan, trails, and Red Rock access. Buyer representation by Dr. Jan Duffy. (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/summerlin') },
  openGraph: {
    title: 'Summerlin West Homes in Kestrel Village',
    description: 'Hyperlocal search for Kestrel Village inside Summerlin West with Dr. Jan Duffy.',
    url: absoluteUrl('/summerlin'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.vista.src }],
  },
};

const faqs = [
  {
    question: 'Where is Kestrel Village within Summerlin?',
    answer:
      'Kestrel Village is in Summerlin West (ZIP 89138) near the Lake Mead Blvd and 215 corridor, at roughly 3,000+ feet elevation with valley and mountain views.',
  },
  {
    question: 'Who should I call to buy in Summerlin West Kestrel Village?',
    answer:
      'Dr. Jan Duffy specializes in Kestrel Village new construction. Call (725) 720-2805 before visiting model homes so she can register you with the builder on your first visit.',
  },
];

export default function SummerlinPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Summerlin', path: '/summerlin' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/summerlin',
          name: 'Summerlin West & Kestrel Village',
          description: 'Buy in Kestrel Village inside Summerlin West with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        priority
        brand="Summerlin West"
        h1={
          <>
            Kestrel Village inside <span className="italic text-amber-400">Summerlin</span>
          </>
        }
        subhead="Summerlin spans about 22,500 acres with 200+ miles of trails. Dr. Jan Duffy focuses your search on Kestrel Village new construction—not the entire metro."
        imageSrc={IMAGES.vista.src}
        imageAlt={IMAGES.vista.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: 'Kestrel Village overview', href: '/kestrel-village' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Summerlin West <span className="italic text-amber-400">listings</span> near Kestrel
          </>
        }
      />

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2
              className="text-3xl font-light md:text-4xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Why buyers start in <span className="italic text-amber-400">Kestrel Village</span>
            </h2>
            <p className="mt-5 text-stone-400 leading-relaxed">
              Elevation, newer inventory, and proximity to Red Rock Canyon and Downtown Summerlin shopping. Dr. Jan Duffy compares builder incentives community by community.
            </p>
            <h3 className="mt-8 text-lg text-stone-100">Commute and access facts</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-400">
              <li>Minutes to Red Rock Canyon via Charleston Blvd</li>
              <li>About 10 minutes to Downtown Summerlin retail</li>
              <li>215 Beltway access via Lake Mead / Far Hills corridors</li>
            </ul>
            <Link href="/amenities" className="mt-6 inline-block text-sm text-amber-400 hover:text-amber-300">
              Village amenities →
            </Link>
          </div>
          <SectionMedia src={IMAGES.redRock.src} alt={IMAGES.redRock.alt} />
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="showing"
            description="Tour Kestrel Village model homes in Summerlin West with first-visit registration handled."
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={<>Is Kestrel Village part of Summerlin Las Vegas?</>}
        directAnswer="Yes. Kestrel Village is a new-home community in Summerlin West, Las Vegas NV 89138. Dr. Jan Duffy helps buyers find and negotiate homes there—call (725) 720-2805 before any model visit."
        entityBullets={[
          'Parent place: Summerlin / Summerlin West master plan',
          'Focus community: Kestrel Village',
          'Agent: Dr. Jan Duffy · S.0197614.LLC',
          'Service: hyperlocal MLS search + builder registration',
        ]}
        faqs={faqs}
        calendlyEvent="showing"
      />
    </PageShell>
  );
}
