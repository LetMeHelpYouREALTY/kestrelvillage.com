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
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Why Buyer Representation at Kestrel Village | Dr. Jan Duffy',
  description:
    'Builder sales teams work for the builder. Dr. Jan Duffy registers Kestrel Village buyers on the first model visit—negotiation and contracts at no extra buyer cost. Call (725) 720-2805 first.',
  alternates: { canonical: absoluteUrl('/why-representation') },
  openGraph: {
    title: 'Why You Need Your Own Agent for Kestrel New Construction',
    description: 'First-visit registration and independent advocacy for Kestrel Village buyers.',
    url: absoluteUrl('/why-representation'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.exterior.src }],
  },
};

const faqs = [
  {
    question: 'Why call before visiting a Kestrel Village model?',
    answer: `Builders require buyer-agent registration on your first visit. Walking in alone typically assigns the builder's sales team as your contact—and Dr. Jan Duffy may not be able to represent you in that community afterward. Call ${SITE.agent.phoneDisplay} first.`,
  },
  {
    question: 'Does buyer representation cost extra on new construction?',
    answer:
      'On registered new construction, the builder pays the buyer agent commission. Dr. Jan Duffy\'s contract review and negotiation do not add a fee on your side of the transaction.',
  },
  {
    question: 'What can Dr. Jan Duffy negotiate with builders?',
    answer:
      'Upgrade credits, closing-cost contributions, lot-premium adjustments, structural options, warranty terms, and closing timeline flexibility—depending on inventory and incentive windows at each Kestrel Village builder.',
  },
];

const playfair = { fontFamily: 'var(--font-playfair), Georgia, serif' } as const;

export default function WhyRepresentationPage() {
  return (
    <PageShell>
      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Why Representation', path: '/why-representation' },
        ])}
      />
      <JsonLd
        data={webPageSchema({
          path: '/why-representation',
          name: 'Why Buyer Representation Matters',
          description: 'First-visit registration and advocacy for Kestrel Village new construction.',
        })}
      />

      <PageHero
        priority
        brand="Buyer advocacy"
        h1={
          <>
            Why you need your own agent at{' '}
            <span className="italic text-amber-400">Kestrel Village</span>
          </>
        }
        subhead="Model-home teams are courteous—and they represent the builder. Dr. Jan Duffy registers you on the first visit, negotiates incentives, and reviews contracts for your side only."
        imageSrc={IMAGES.exterior.src}
        imageAlt={IMAGES.exterior.alt}
        primaryCta={{ event: 'buyer', label: 'Book a Buyer Consultation' }}
        secondaryCta={{ label: `Call ${SITE.agent.phoneDisplay}`, href: `tel:${SITE.agent.phoneTel}` }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Browse inventory—then <span className="italic text-amber-400">book before you tour</span>
          </>
        }
      />

      <section className="border-y border-amber-500/20 bg-amber-500/5 px-6 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-xl font-medium text-stone-100 md:text-2xl">
            First-visit registration is required
          </h2>
          <p className="mt-4 text-stone-300 leading-relaxed">
            Woodside, KB Home, Lennar, Pulte, and Taylor Morrison sales offices register your agent on your{' '}
            <strong className="text-amber-400">very first walk-through</strong>. If you tour alone, the builder team
            becomes your default contact—and independent buyer representation in that community can end there.
          </p>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-light md:text-3xl" style={playfair}>
                Without your own agent
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-stone-400">
                {[
                  'Sales counselor priority is the builder contract, not your leverage',
                  'No independent review of upgrade pricing or incentive stacks',
                  'Contract drafts reviewed only on the builder side',
                  'Lost registration window after an unaccompanied first visit',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-rose-400" aria-hidden>
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-light md:text-3xl" style={playfair}>
                With Dr. Jan Duffy
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-stone-400">
                {[
                  'Registration at the sales office before you sign anything',
                  'Comparison across Kestrel communities and builder incentive calendars',
                  'Contract review since 2008 on Las Vegas new construction',
                  'Inspection and walkthrough advocacy through closing',
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-amber-400" aria-hidden>
                      +
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <SectionMedia src={IMAGES.tour.src} alt={IMAGES.tour.alt} />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Process</p>
            <h2 className="mt-3 text-3xl font-light md:text-4xl" style={playfair}>
              How registration <span className="italic text-amber-400">works</span>
            </h2>
            <div className="mt-8 space-y-6">
              {[
                { h3: 'Call first', body: 'Discuss budget, communities, and tour dates before any model doors open.' },
                { h3: 'Meet at the sales office', body: 'Dr. Jan Duffy registers you as her client with the builder on that first visit.' },
                { h3: 'Tour and compare', body: 'Walk plans across Dove Rock, Falcon Crest, Quail Cove, and your short list with side-by-side notes.' },
                { h3: 'Negotiate and close', body: 'Upgrade credits, deposits, and timelines—guided through closing on the buyer side.' },
              ].map((step, i) => (
                <div key={step.h3} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-amber-500 text-sm font-bold text-stone-950">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-stone-100">{step.h3}</h3>
                    <p className="mt-1 text-sm text-stone-400">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-800/60 bg-stone-900 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
            What she negotiates on <span className="italic text-amber-400">your behalf</span>
          </h2>
          <NegotiationGrid />
        </div>
      </section>

      <section id="faq" className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-light md:text-4xl" style={playfair}>
            Buyer representation <span className="italic text-amber-400">FAQ</span>
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="border border-stone-800 bg-stone-900/40">
                <summary className="cursor-pointer list-none px-5 py-4 text-stone-100">
                  <h3 className="text-base font-medium">{faq.question}</h3>
                </summary>
                <p className="border-t border-stone-800 px-5 py-4 text-sm leading-relaxed text-stone-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <CalendlyInline
            event="buyer"
            description="Learn how first-visit registration works before you tour Kestrel Village models."
          />
          <p className="mt-8 text-sm text-stone-500">
            Ready to tour?{' '}
            <CalendlyLink event="showing" className="text-amber-400 hover:text-amber-300">
              Book a private showing
            </CalendlyLink>{' '}
            ·{' '}
            <Link href="/contact" className="text-amber-400 hover:text-amber-300">
              Contact
            </Link>
          </p>
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>Why do I need my own agent for Kestrel Village new construction?</>}
        directAnswer="Builder sales teams represent the builder. Dr. Jan Duffy represents you—registration on the first visit, contract review, and negotiation, typically at no extra cost because the builder pays the commission. Call (725) 720-2805."
        entityBullets={[
          'Issue: first-visit registration',
          'Benefit: independent advocacy',
          'Agent: Dr. Jan Duffy'
        ]}
        faqs={[
          { question: 'What if I already visited alone?', answer: 'Contact Dr. Jan Duffy immediately; representation rules vary by builder and timing.' }
        ]}
        calendlyEvent="buyer"
      />

    </PageShell>
  );
}

function NegotiationGrid() {
  const items = [
    { h3: 'Upgrade credits', body: 'Flooring, cabinets, countertops, and appliance packages—priced against incentive menus.' },
    { h3: 'Closing-cost credits', body: 'Builder contributions toward title, escrow, and lender fees when inventory allows.' },
    { h3: 'Lot premiums', body: 'Corner, view, and backing adjustments on Kestrel Village homesites.' },
    { h3: 'Structural options', body: 'Bedroom, garage, and layout mods when the plan supports them.' },
    { h3: 'Warranty terms', body: 'Clarify builder vs. third-party warranty coverage in the contract.' },
    { h3: 'Closing timeline', body: 'Rate locks, delayed closings, or acceleration when the build schedule shifts.' },
  ];
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.h3} className="border border-stone-800 bg-stone-950 p-6">
          <h3 className="text-lg font-medium text-stone-100">{item.h3}</h3>
          <p className="mt-2 text-sm text-stone-400">{item.body}</p>
        </div>
      ))}
    </div>
  );
}