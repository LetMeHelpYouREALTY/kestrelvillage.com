import { CalendlyInline } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { IMAGES } from '@/lib/images';
import { breadcrumbSchema, realEstateAgentSchema, webPageSchema } from '@/lib/schema';
import { SITE } from '@/lib/site';
import { CompareWorkspace } from './CompareWorkspace';

export default function ComparePage() {
  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Compare Communities', path: '/compare' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/compare',
          name: 'Compare Kestrel Village Communities',
          description:
            'Side-by-side comparison of Kestrel Village communities in Summerlin West.',
        })}
      />

      <PageHero
        brand="Dr. Jan Duffy"
        h1={
          <>
            Compare Kestrel Village communities <span className="italic text-amber-400">side by side</span>
          </>
        }
        subhead="Select up to three builders and neighborhoods—specs, price bands, and status—in one view before you book a private showing."
        imageSrc={IMAGES.neighborhood.src}
        imageAlt={IMAGES.neighborhood.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: SITE.agent.phoneDisplay, href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Live inventory while you <span className="italic text-amber-400">compare</span>
          </>
        }
        lead="MLS homes across Kestrel Village and Summerlin West—filter while you narrow your short list."
      />

      <CompareWorkspace />

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <h2
            className="text-3xl font-light"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Questions on which community fits your budget?
          </h2>
          <SectionMedia src={IMAGES.exterior.src} alt={IMAGES.exterior.alt} />
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-stone-500">
          {SITE.agent.name} · {SITE.address.streetAddress}, {SITE.address.addressLocality},{' '}
          {SITE.address.addressRegion} {SITE.address.postalCode} · {SITE.agent.phoneDisplay}
        </p>
      </section>

      <section className="border-t border-stone-800 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <CalendlyInline
            event="showing"
            description="Tour model homes in the communities on your compare list with Dr. Jan Duffy as your buyer’s agent."
          />
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>How do I compare Kestrel Village communities?</>}
        directAnswer="Use the comparison table on this page for beds, sq ft, builders, and status, then tour shortlisted communities with Dr. Jan Duffy after first-visit registration. Call (725) 720-2805."
        entityBullets={[
          'Tool: side-by-side community compare',
          'Place: Kestrel Village',
          'Agent: Dr. Jan Duffy'
        ]}
        faqs={[
          { question: 'Can Dr. Jan Duffy help choose between communities?', answer: 'Yes. She maps must-haves to the eight Kestrel Village neighborhoods and schedules registered tours.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}