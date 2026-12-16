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

export const metadata: Metadata = {
  title: 'Relocate to Kestrel Village Las Vegas | Dr. Jan Duffy',
  description:
    'Moving to Las Vegas? Dr. Jan Duffy runs a focused Kestrel Village home search in Summerlin West—remote tours, builder registration, and closing coordination. (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/relocation') },
  openGraph: {
    title: 'Relocate to Kestrel Village | Dr. Jan Duffy',
    description: 'Out-of-area buyers: find a Kestrel Village home with private showings and buyer advocacy.',
    url: absoluteUrl('/relocation'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.vista.src }],
  },
};

const faqs = [
  {
    question: 'Can Dr. Jan Duffy help if I am relocating from out of state?',
    answer:
      'Yes. She runs a Kestrel Village–focused search, coordinates video or in-person tours, handles first-visit builder registration, and aligns closing timelines with your move. Call (725) 720-2805 to start a buyer consultation.',
  },
  {
    question: 'Should relocating buyers visit Kestrel Village models alone first?',
    answer:
      'No. Builders typically require agent registration on the first visit. Arrive with Dr. Jan Duffy so your buyer representation stays intact.',
  },
];

export default function RelocationPage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Relocation', path: '/relocation' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/relocation',
          name: 'Relocate to Kestrel Village',
          description: 'Out-of-area buyer search for Kestrel Village with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        priority
        brand="Relocation · Kestrel Village"
        h1={
          <>
            Moving to Las Vegas? Start inside{' '}
            <span className="italic text-amber-400">Kestrel Village</span>
          </>
        }
        subhead="Remote buyers get a narrow Summerlin West search—plans, lots, and builder timelines—led by Dr. Jan Duffy so your first visit is registered correctly."
        imageSrc={IMAGES.vista.src}
        imageAlt={IMAGES.vista.alt}
        primaryCta={{ event: 'buyer', label: 'Book a Buyer Consultation' }}
        secondaryCta={{ label: 'View listings', href: '/listings' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Preview <span className="italic text-amber-400">Kestrel</span> inventory before you fly in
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
              Relocation search <span className="italic text-amber-400">playbook</span>
            </h2>
            <h3 className="mt-8 text-lg text-stone-100">1. Virtual shortlist</h3>
            <p className="mt-2 text-sm text-stone-400 leading-relaxed">
              Budget, beds, single-story needs, and arrival date mapped to eight Kestrel communities.
            </p>
            <h3 className="mt-6 text-lg text-stone-100">2. Trip itinerary with registration</h3>
            <p className="mt-2 text-sm text-stone-400 leading-relaxed">
              Model-home sequence planned so every builder visit is registered under Dr. Jan Duffy.
            </p>
            <h3 className="mt-6 text-lg text-stone-100">3. Contract and closing sync</h3>
            <p className="mt-2 text-sm text-stone-400 leading-relaxed">
              Deposit calendars, lender steps, and move-in dates coordinated with your current lease or sale.
            </p>
          </div>
          <SectionMedia src={IMAGES.consultation.src} alt={IMAGES.consultation.alt} />
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <CalendlyInline
            event="buyer"
            description="30-minute relocation consult focused on Kestrel Village communities and your move timeline."
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={<>Who helps relocating buyers find homes in Kestrel Village?</>}
        directAnswer="Dr. Jan Duffy provides hyperlocal buyer representation for Kestrel Village in Summerlin West—ideal for out-of-area movers who need registered model visits and a clear shortlist. Call (725) 720-2805."
        entityBullets={[
          'Audience: relocating / out-of-state buyers',
          'Place: Kestrel Village, Las Vegas NV 89138',
          'Agent: Dr. Jan Duffy · BHHS Nevada Properties',
          'Start: buyer consultation calendar',
        ]}
        faqs={faqs}
        calendlyEvent="buyer"
      />
    </PageShell>
  );
}
