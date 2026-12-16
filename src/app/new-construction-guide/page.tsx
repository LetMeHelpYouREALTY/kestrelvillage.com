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
  title: 'Kestrel Village New Construction Guide | Dr. Jan Duffy',
  description:
    'Step-by-step guide to buying new construction in Kestrel Village: first-visit registration, deposits, upgrades, and closing with Dr. Jan Duffy. (725) 720-2805.',
  alternates: { canonical: absoluteUrl('/new-construction-guide') },
  openGraph: {
    title: 'New Construction Guide for Kestrel Village',
    description: 'How to buy a builder home in Kestrel Village with your own agent.',
    url: absoluteUrl('/new-construction-guide'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.familyHome.src }],
  },
};

const faqs = [
  {
    question: 'What is the first step to buy new construction in Kestrel Village?',
    answer:
      'Call Dr. Jan Duffy at (725) 720-2805 before visiting any model home. She registers you with the builder on the first visit so she can represent you through contract and closing.',
  },
  {
    question: 'Does buyer representation cost extra on new construction?',
    answer:
      'Typically no. On registered new construction, the builder pays the buyer-broker commission. You still get independent contract review and negotiation.',
  },
];

export default function NewConstructionGuidePage() {
  return (
    <PageShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'New Construction Guide', path: '/new-construction-guide' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/new-construction-guide',
          name: 'Kestrel Village New Construction Guide',
          description: 'How to buy new construction in Kestrel Village with Dr. Jan Duffy.',
        })}
      />

      <PageHero
        priority
        brand="New construction"
        h1={
          <>
            Buy a builder home in{' '}
            <span className="italic text-amber-400">Kestrel Village</span>—the right way
          </>
        }
        subhead="Registration, design center, deposits, and closing. Dr. Jan Duffy walks the sequence so the builder’s contract does not leave you unprotected."
        imageSrc={IMAGES.familyHome.src}
        imageAlt={IMAGES.familyHome.alt}
        primaryCta={{ event: 'buyer', label: 'Book a Buyer Consultation' }}
        secondaryCta={{ label: 'Why representation', href: '/why-representation' }}
      />

      <RealScoutBelowHero />

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2
            className="text-3xl font-light"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Step-by-step <span className="italic text-amber-400">buyer path</span>
          </h2>
          {[
            {
              h3: 'Call before the first model visit',
              body: 'Protect representation. Builders record who walked in with you.',
            },
            {
              h3: 'Shortlist communities and plans',
              body: 'Beds, stories, garage, and budget matched to Kestrel inventory.',
            },
            {
              h3: 'Negotiate upgrades and credits',
              body: 'Design-center options and closing credits reviewed line by line.',
            },
            {
              h3: 'Close with independent advocacy',
              body: 'Punch lists, lender timing, and HOA documents checked before keys.',
            },
          ].map((s) => (
            <div key={s.h3} className="mt-8 border-l border-amber-500/40 pl-5">
              <h3 className="text-lg text-stone-100">{s.h3}</h3>
              <p className="mt-2 text-sm text-stone-400">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <SectionMedia src={IMAGES.tour.src} alt={IMAGES.tour.alt} />
          <CalendlyInline
            event="buyer"
            description="Buyer consultation to plan your Kestrel Village new-construction purchase."
          />
        </div>
      </section>

      <SeoAeoGeoBlock
        h2={<>How do I buy new construction in Kestrel Village?</>}
        directAnswer="Call Dr. Jan Duffy at (725) 720-2805 before visiting models, get registered on the first visit, compare plans across Kestrel communities, then negotiate upgrades and close with independent representation."
        entityBullets={[
          'Process: register → shortlist → negotiate → close',
          'Place: Kestrel Village new construction',
          'Agent: Dr. Jan Duffy · S.0197614.LLC',
          'Cost to buyer: typically $0 extra (builder-paid commission)',
        ]}
        faqs={faqs}
        calendlyEvent="buyer"
      />
    </PageShell>
  );
}
