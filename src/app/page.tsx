import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendlyInline } from '@/components/CalendlyInline';
import { CalendlyLink } from '@/components/CalendlyLink';
import { PageHero } from '@/components/PageHero';
import { RealScoutBelowHero } from '@/components/RealScoutBelowHero';
import { SectionMedia } from '@/components/SectionMedia';
import { PageShell } from '@/components/layout/PageShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { RelatedLinks } from '@/components/seo/RelatedLinks';
import { LegacyHashRedirect } from '@/components/seo/LegacyHashRedirect';
import { SeoAeoGeoBlock } from '@/components/seo/SeoAeoGeoBlock';
import { communities } from '@/data/communities';
import { IMAGES } from '@/lib/images';
import {
  breadcrumbSchema,
  faqPageSchema,
  placeSchema,
  webPageSchema,
} from '@/lib/schema';
import { SITE, absoluteUrl } from '@/lib/site';

const HOME_TITLE = 'Kestrel Village New Homes | Summerlin West';
const HOME_DESCRIPTION =
  'Kestrel Village new construction in Summerlin West, Las Vegas. Eight communities from $455K. VIP tours with Dr. Jan Duffy: (725) 720-2805.';
const OG_DESCRIPTION =
  "New construction homes from $455K in Las Vegas' most sought-after village. 8 communities by Woodside, KB Home, Taylor Morrison, Lennar & Pulte.";
const TWITTER_DESCRIPTION =
  "New construction homes from $455K in Las Vegas' most sought-after village.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: absoluteUrl('/') },
  openGraph: {
    title: 'Kestrel Village New Homes | Summerlin West Las Vegas',
    description: OG_DESCRIPTION,
    url: absoluteUrl('/'),
    siteName: SITE.brand,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Kestrel Village new construction homes in Summerlin West, Las Vegas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: TWITTER_DESCRIPTION,
    images: ['/opengraph-image'],
  },
};

const faqs = [
  {
    question: 'How does Dr. Jan Duffy help buyers find a home in Kestrel Village?',
    answer:
      'Dr. Jan Duffy registers you with each builder on the first visit, compares active Kestrel Village inventory and incentives across communities, reviews builder contracts, and negotiates upgrades and credits—at no extra cost to you because the builder pays the commission.',
  },
  {
    question: 'Why call before visiting a Kestrel Village model home?',
    answer:
      'Builders require buyer-agent registration on your first visit. If you walk in alone, the builder sales team typically becomes your representative for that community and Dr. Jan Duffy can no longer represent you there. Call (725) 720-2805 first.',
  },
  {
    question: 'What price range are Kestrel Village homes?',
    answer:
      'New construction in Kestrel Village typically starts near $455,000 and runs into the $900,000+ range depending on community, plan, and options. Live MLS prices appear in the RealScout listings on this site.',
  },
  {
    question: 'Where is Kestrel Village in Las Vegas?',
    answer:
      'Kestrel Village is in Summerlin West (ZIP 89138) at roughly 3,000+ feet elevation, minutes from Red Rock Canyon and Downtown Summerlin shopping and dining.',
  },
];

export default function HomePage() {
  return (
    <PageShell>
      <LegacyHashRedirect />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }])} />
      <JsonLd
        data={webPageSchema({
          path: '/',
          name: 'Kestrel Village Luxury Homes | Dr. Jan Duffy',
          description:
            'Find and tour luxury new construction in Kestrel Village, Summerlin West, with Dr. Jan Duffy.',
        })}
      />
      <JsonLd data={placeSchema()} />
      <JsonLd data={faqPageSchema(faqs)} />

      <PageHero
        variant="full"
        priority
        brand="Kestrel Village"
        h1={
          <>
            Luxury homes in Summerlin West—found with{' '}
            <span className="italic text-amber-400">Dr. Jan Duffy</span>
          </>
        }
        subhead="Hyperlocal search for Kestrel Village new construction: private showings, first-visit builder registration, and contract advocacy from a Las Vegas REALTOR® who works only for you."
        imageSrc={IMAGES.hero.src}
        imageAlt={IMAGES.hero.alt}
        primaryCta={{ event: 'showing', label: 'Book a Private Showing' }}
        secondaryCta={{ label: 'Browse Communities', href: '/communities' }}
      />

      <RealScoutBelowHero
        h2={
          <>
            Search <span className="italic text-amber-400">Kestrel Village</span> inventory now
          </>
        }
        lead="RealScout office listings update from the MLS. Spot a home—then book a showing with Dr. Jan Duffy before you visit any model."
      />

      {/* How she finds your home */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Buyer search service</p>
            <h2
              className="mt-3 text-3xl font-light md:text-5xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              How Dr. Jan Duffy finds your{' '}
              <span className="italic text-amber-400">Kestrel Village</span> home
            </h2>
            <p data-aeo-answer="primary" className="mt-5 text-stone-300 leading-relaxed">
              Dr. Jan Duffy finds Kestrel Village homes by matching your must-haves to eight Summerlin West communities, registering you before the first model visit, and negotiating the builder contract—call (725) 720-2805.
            </p>
            <RelatedLinks variant="section" className="mt-4" />
            <div className="mt-10 space-y-8">
              {[
                {
                  h3: 'Map your must-haves to eight communities',
                  body: 'Beds, single-story vs. multi-level, NextGen suites, garage count, and budget—then shortlist Dove Rock, Falcon Crest, Quail Cove, and the rest.',
                },
                {
                  h3: 'Register before the first model visit',
                  body: 'She meets you at the sales office so your buyer representation stays intact across Woodside, KB Home, Lennar, Pulte, and Taylor Morrison.',
                },
                {
                  h3: 'Negotiate the builder contract',
                  body: 'Upgrade credits, closing timelines, and red-flag clauses—reviewed by someone who has closed $127M+ in Las Vegas sales.',
                },
              ].map((step) => (
                <div key={step.h3}>
                  <h3 className="text-lg font-medium text-stone-100">{step.h3}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-400">{step.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <CalendlyLink
                event="buyer"
                className="inline-flex bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-400 transition-colors"
              >
                Book a Buyer Consultation
              </CalendlyLink>
            </div>
          </div>
          <SectionMedia src={IMAGES.interior.src} alt={IMAGES.interior.alt} />
        </div>
      </section>

      {/* Communities */}
      <section id="communities" className="border-y border-stone-800/60 bg-stone-900 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Eight neighborhoods</p>
            <h2
              className="mt-3 text-3xl font-light md:text-5xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Kestrel Village <span className="italic text-amber-400">communities</span>
            </h2>
            <p data-aeo-answer="primary" className="mt-4 text-stone-400">
              Townhomes to single-family plans from Summerlin&apos;s major builders. Tap a community for specs—then tour with representation.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {communities.map((n) => (
              <Link
                key={n.slug}
                href={`/communities/${n.slug}`}
                className="group block border border-stone-800 bg-stone-950 p-6 transition-colors hover:border-amber-500/40"
              >
                <p className="text-xs uppercase tracking-wider text-amber-500">{n.builder}</p>
                <h3
                  className="mt-2 text-2xl font-light text-stone-100 group-hover:text-amber-400 transition-colors"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  {n.name}
                </h3>
                <p className="mt-3 text-sm text-stone-400">
                  {n.type} · {n.sqft} sq ft · {n.beds} beds
                </p>
                <p className="mt-4 text-amber-400">{n.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why representation + image */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <SectionMedia src={IMAGES.exterior.src} alt={IMAGES.exterior.alt} className="order-2 lg:order-1" />
          <div className="order-1 lg:order-2">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Your advocate</p>
            <h2
              className="mt-3 text-3xl font-light md:text-4xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Builder sales teams sell homes.{' '}
              <span className="italic text-amber-400">Jan represents you.</span>
            </h2>
            <p data-aeo-answer="primary" className="mt-5 text-stone-400 leading-relaxed">
              First-visit registration protects your right to independent advice. Her service costs you nothing extra on new construction—the builder pays the commission.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-stone-300">
              <li className="border-l border-amber-500/50 pl-4">
                <h3 className="font-medium text-stone-100">Zero cost to the buyer</h3>
                <p className="mt-1 text-stone-400">Commission is builder-paid on registered new construction.</p>
              </li>
              <li className="border-l border-amber-500/50 pl-4">
                <h3 className="font-medium text-stone-100">Contract fluency</h3>
                <p className="mt-1 text-stone-400">Hundreds of builder agreements reviewed across Summerlin West.</p>
              </li>
              <li className="border-l border-amber-500/50 pl-4">
                <h3 className="font-medium text-stone-100">Hyperlocal inventory</h3>
                <p className="mt-1 text-stone-400">Focused on Kestrel Village—not generic metro-wide alerts.</p>
              </li>
            </ul>
            <Link
              href="/why-representation"
              className="mt-8 inline-block text-sm text-amber-400 hover:text-amber-300"
            >
              Why buyer representation matters →
            </Link>
          </div>
        </div>
      </section>

      {/* Lifestyle */}
      <section className="border-y border-stone-800/60 bg-stone-900 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Summerlin West lifestyle</p>
              <h2
                className="mt-3 text-3xl font-light md:text-5xl"
                style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Elevation, trails, and <span className="italic text-amber-400">Red Rock</span> access
              </h2>
            </div>
            <p data-aeo-answer="primary" className="text-stone-400">
              Kestrel Creek Arroyo, Bluebird Park, and quick drives to Downtown Summerlin and Red Rock Canyon—describe the place with commute times and amenities, not lifestyle stereotypes.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <SectionMedia src={IMAGES.vista.src} alt={IMAGES.vista.alt} />
            <SectionMedia src={IMAGES.pool.src} alt={IMAGES.pool.alt} />
            <SectionMedia src={IMAGES.redRock.src} alt={IMAGES.redRock.alt} />
          </div>
          <div className="mt-8">
            <Link href="/amenities" className="text-sm text-amber-400 hover:text-amber-300">
              Explore Kestrel Village amenities →
            </Link>
          </div>
        </div>
      </section>

      {/* Sell to buy */}
      <section className="px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Sell · then buy</p>
            <h2
              className="mt-3 text-3xl font-light md:text-4xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Selling your current home to buy at{' '}
              <span className="italic text-amber-400">Kestrel Village</span>
            </h2>
            <p data-aeo-answer="primary" className="mt-5 text-stone-400 leading-relaxed">
              Timing list price, contingencies, and builder deposits is a two-transaction problem. Book a listing consultation so both sides stay coordinated.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CalendlyLink
                event="listing"
                className="bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 hover:bg-amber-400 transition-colors"
              >
                Book a Listing Consultation
              </CalendlyLink>
              <Link
                href="/sell-your-home-to-buy-at-kestrel-village"
                className="border border-stone-700 px-6 py-3 text-sm text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
              >
                Sell-to-buy guide
              </Link>
            </div>
          </div>
          <SectionMedia src={IMAGES.sunset.src} alt={IMAGES.sunset.alt} />
        </div>
      </section>

      {/* Booking widgets — maximize all three */}
      <section id="book" className="border-t border-stone-800/60 bg-stone-900 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Schedule with Dr. Jan Duffy</p>
            <h2
              className="mt-3 text-3xl font-light md:text-5xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Three ways to <span className="italic text-amber-400">start</span>
            </h2>
            <p data-aeo-answer="primary" className="mx-auto mt-4 max-w-2xl text-stone-400">
              Showing · buyer consultation · listing consultation. Pick the path that matches where you are.
            </p>
          </div>
          <div className="space-y-10">
            <CalendlyInline
              event="showing"
              description="Private tour of Kestrel Village models and available homes—with first-visit registration handled."
            />
            <CalendlyInline
              event="buyer"
              description="30-minute strategy call: communities, budget, financing timeline, and which builders fit."
            />
            <CalendlyInline
              event="listing"
              description="List your current home with timing aligned to a Kestrel Village purchase."
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Answers</p>
          <h2
            className="mt-3 text-3xl font-light md:text-4xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Kestrel Village <span className="italic text-amber-400">FAQ</span>
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border border-stone-800 bg-stone-900/40">
                <summary className="cursor-pointer list-none px-5 py-4 text-left text-stone-100">
                  <h3 className="pr-8 text-base font-medium">{faq.question}</h3>
                </summary>
                <p data-aeo-answer="primary" className="border-t border-stone-800 px-5 py-4 text-sm leading-relaxed text-stone-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* NAP / map CTA */}
      <section id="contact" className="border-t border-stone-800/60 bg-stone-900 px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <h2
              className="text-3xl font-light md:text-4xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Meet your <span className="italic text-amber-400">Kestrel Village</span> agent
            </h2>
            <p data-aeo-answer="primary" className="mt-4 text-stone-400 leading-relaxed">
              {SITE.agent.name} · {SITE.agent.brokerage} · License {SITE.agent.license}
            </p>
            <p className="mt-2 text-stone-300">
              {SITE.address.streetAddress}
              <br />
              {SITE.address.addressLocality}, {SITE.address.addressRegion} {SITE.address.postalCode}
            </p>
            <p className="mt-4">
              <a href={`tel:${SITE.agent.phoneTel}`} className="text-xl text-amber-400 hover:text-amber-300">
                {SITE.agent.phoneDisplay}
              </a>
            </p>
            <p className="mt-2 text-sm text-stone-400">
              Hours: daily {SITE.hours.opens}–{SITE.hours.closes}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${SITE.agent.phoneTel}`}
                className="bg-amber-500 px-5 py-2.5 text-sm font-semibold text-stone-950 hover:bg-amber-400"
              >
                Call
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-stone-700 px-5 py-2.5 text-sm text-stone-300 hover:text-amber-400"
              >
                Directions
              </a>
              <Link href="/contact" className="border border-stone-700 px-5 py-2.5 text-sm text-stone-300 hover:text-amber-400">
                Contact page
              </Link>
            </div>
          </div>
          <div className="overflow-hidden border border-stone-800 h-[320px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12889.847361817894!2d-115.33559635!3d36.2467995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8bf3b2b3d3b3b%3A0x3b3b3b3b3b3b3b3b!2sKestrel%20Village%2C%20Las%20Vegas%2C%20NV%2089138!5e0!3m2!1sen!2sus!4v1706000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kestrel Village Las Vegas map"
            />
          </div>
        </div>
      </section>
    
      <SeoAeoGeoBlock
        h2={<>Who helps buyers find luxury homes in Kestrel Village?</>}
        directAnswer="Dr. Jan Duffy specializes in Kestrel Village home search in Summerlin West—private showings, builder registration, and contract advocacy. Call (725) 720-2805."
        entityBullets={[
          'Place: Kestrel Village, Las Vegas NV 89138',
          'Agent: Dr. Jan Duffy · BHHS Nevada Properties',
          'Phone: (725) 720-2805'
        ]}
        faqs={[
          { question: 'What is the starting price in Kestrel Village?', answer: 'New construction typically starts near $455,000; confirm live MLS prices in the RealScout widget.' }
        ]}
        calendlyEvent="showing"
      />

    </PageShell>
  );
}
