import type { Metadata } from 'next';
import { CalendlyInline } from '@/components/CalendlyInline';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { IMAGES } from '@/lib/images';
import { breadcrumbSchema, faqPageSchema, realEstateAgentSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Schools Near Kestrel Village | CCSD Campuses | Dr. Jan Duffy',
  description:
    'Public and private school campuses near Kestrel Village in Summerlin West. Campus names, grade ranges, and approximate distances. Verify zones with CCSD.',
  alternates: { canonical: absoluteUrl('/schools') },
  openGraph: {
    title: 'Schools Near Kestrel Village | Summerlin West',
    description: 'Campus names and distances near Kestrel Village. Confirm assignment with Clark County School District.',
    url: absoluteUrl('/schools'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.familyHome.src }],
  },
  robots: { index: true, follow: true },
};

type SchoolRow = {
  name: string;
  distance: string;
  grades: string;
  type: 'Public' | 'Private';
};

const schools: { elementary: SchoolRow[]; middle: SchoolRow[]; high: SchoolRow[] } = {
  elementary: [
    { name: 'William R. Lummis Elementary', distance: '2.1 mi', grades: 'K-5', type: 'Public' },
    { name: 'John C. Vanderburg Elementary', distance: '2.4 mi', grades: 'K-5', type: 'Public' },
    { name: 'Helen M. Smith Elementary', distance: '2.8 mi', grades: 'K-5', type: 'Public' },
    { name: 'Merryhill Elementary', distance: '3.2 mi', grades: 'K-5', type: 'Private' },
  ],
  middle: [
    { name: 'Sig Rogich Middle School', distance: '2.5 mi', grades: '6-8', type: 'Public' },
    { name: 'Ernest Becker Middle School', distance: '3.1 mi', grades: '6-8', type: 'Public' },
    { name: 'The Meadows School', distance: '4.5 mi', grades: '6-8', type: 'Private' },
  ],
  high: [
    { name: 'Palo Verde High School', distance: '3.8 mi', grades: '9-12', type: 'Public' },
    { name: 'Shadow Ridge High School', distance: '4.2 mi', grades: '9-12', type: 'Public' },
    { name: 'Bishop Gorman High School', distance: '5.1 mi', grades: '9-12', type: 'Private' },
    { name: 'Faith Lutheran High School', distance: '5.5 mi', grades: '9-12', type: 'Private' },
  ],
};

const schoolFaqs = [
  {
    question: 'How do I confirm which CCSD school serves a Kestrel Village address?',
    answer:
      'Use the Clark County School District zoning tools at ccsd.net before you purchase. Assignments follow district boundaries, not builder marketing materials.',
  },
  {
    question: 'Are distances on this page exact?',
    answer:
      'Distances are approximate driving or map estimates from the Kestrel Village area (89138) and can change with specific lot location. Verify with your navigator.',
  },
];

function SchoolCardGrid({ items }: { items: SchoolRow[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((school) => (
        <div
          key={school.name}
          className="rounded-sm border border-stone-800 bg-stone-900/50 p-6 transition-all hover:border-amber-500/30"
        >
          <div className="mb-3 flex items-start justify-between">
            <h3 className="text-lg font-medium text-stone-100">{school.name}</h3>
            <span
              className={`rounded-full px-2 py-1 text-xs ${
                school.type === 'Private'
                  ? 'bg-purple-500/20 text-purple-400'
                  : 'bg-blue-500/20 text-blue-400'
              }`}
            >
              {school.type}
            </span>
          </div>
          <p className="text-sm text-stone-400">
            Grades {school.grades} · approx. {school.distance} from Kestrel Village
          </p>
        </div>
      ))}
    </div>
  );
}

function SchoolGrid({ title, gradeLabel, items }: { title: string; gradeLabel: string; items: SchoolRow[] }) {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2
          className="mb-8 text-2xl font-light md:text-3xl"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          {title} <span className="italic text-amber-400">({gradeLabel})</span>
        </h2>
        <SchoolCardGrid items={items} />
      </div>
    </section>
  );
}

export default function SchoolsPage() {
  return (
    <PageShell>
      <JsonLd data={realEstateAgentSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Schools', path: '/schools' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/schools',
          name: 'Schools Near Kestrel Village',
          description: 'CCSD and private campuses near Kestrel Village in Summerlin West.',
        })}
      />
      <JsonLd data={faqPageSchema(schoolFaqs)} />

      <PageHero
        brand="Dr. Jan Duffy"
        h1={
          <>
            School campuses <span className="italic text-amber-400">near Kestrel Village</span>
          </>
        }
        subhead="Campus names, grade ranges, and approximate distances—then verify your address with Clark County School District before you buy."
        imageSrc={IMAGES.familyHome.src}
        imageAlt={IMAGES.familyHome.alt}
        primaryCta={{ event: 'showing' }}
        secondaryCta={{ label: SITE.agent.phoneDisplay, href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Homes near these <span className="italic text-amber-400">campuses</span>
          </>
        }
        lead="Live MLS listings in Summerlin West. Confirm school assignment separately with CCSD for any address you shortlist."
      />

      <section className="border-b border-stone-800/50 px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-sm border border-stone-800 bg-stone-900/50 p-6">
            <h2 className="mb-2 text-lg font-semibold text-stone-100">Clark County School District (CCSD)</h2>
            <p className="text-stone-400">
              Kestrel Village sits in Summerlin West (89138). Public school assignment is determined by CCSD
              zoning. Examples often referenced for this area include William R. Lummis Elementary, Sig Rogich
              Middle School, and Palo Verde High School—confirm your lot with CCSD before closing.
            </p>
            <a
              href="https://www.ccsd.net"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-amber-400 hover:text-amber-300"
            >
              Clark County School District (ccsd.net) →
            </a>
          </div>
        </div>
      </section>

      <div className="bg-stone-950">
        <SchoolGrid title="Elementary schools" gradeLabel="K-5" items={schools.elementary} />
      </div>

      <div className="bg-stone-900/60">
        <SchoolGrid title="Middle schools" gradeLabel="6-8" items={schools.middle} />
      </div>

      <div className="bg-stone-950">
        <SchoolGrid title="High schools" gradeLabel="9-12" items={schools.high} />
      </div>

      <section className="border-t border-stone-800 px-6 py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <SectionMedia src={IMAGES.neighborhood.src} alt={IMAGES.neighborhood.alt} />
          <div>
            <h2
              className="text-3xl font-light"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Planning around a campus?
            </h2>
            <p className="mt-4 text-stone-400">
              Dr. Jan Duffy can share lot-specific address details so you can verify zones with CCSD. She does not
              assign or guarantee school placement.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-stone-400">
              {schoolFaqs.map((f) => (
                <li key={f.question}>
                  <strong className="text-stone-200">{f.question}</strong>
                  <br />
                  {f.answer}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-xs text-stone-600">
          School information is approximate. Verify assignments with Clark County School District.{' '}
          {SITE.agent.phoneDisplay}
        </p>
      </section>

      <section className="border-t border-stone-800 bg-stone-900 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <CalendlyInline
            event="showing"
            description="Tour Kestrel Village homes and confirm addresses for your CCSD zoning check."
          />
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>Which school campuses serve Kestrel Village?</>}
        directAnswer="Kestrel Village is in the Clark County School District area; nearby campuses include schools such as Sig Rogich Middle School and Palo Verde High School. Confirm attendance boundaries with CCSD. Dr. Jan Duffy helps with the home search—(725) 720-2805."
        entityBullets={[
          'District: Clark County School District',
          'Verify: CCSD attendance boundaries',
          'Agent: Dr. Jan Duffy · home search only'
        ]}
        faqs={[
          { question: 'Does Dr. Jan Duffy rate schools?', answer: 'No. She names campuses and points buyers to CCSD for boundary and program details—Fair Housing compliant.' }
        ]}
        calendlyEvent="buyer"
      />

    </PageShell>
  );
}