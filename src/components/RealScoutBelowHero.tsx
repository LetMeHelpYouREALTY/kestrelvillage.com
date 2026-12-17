import { RealScoutListingsSection } from '@/components/RealScoutListingsSection';
import { RelatedLinks } from '@/components/seo/RelatedLinks';

type RealScoutBelowHeroProps = {
  h2?: React.ReactNode;
  lead?: string;
};

/**
 * RealScout office listings — place immediately under every page hero.
 * Includes AEO lead copy + section-level internal backlinks.
 */
export function RealScoutBelowHero({
  h2 = (
    <>
      Kestrel Village <span className="italic text-amber-400">Homes for Sale</span>
    </>
  ),
  lead = 'Live homes for sale in Summerlin West and Kestrel Village. Filter, save favorites, and book a private tour with Dr. Jan Duffy before any model visit.',
}: RealScoutBelowHeroProps) {
  return (
    <section id="listings" className="border-b border-stone-800/60 bg-stone-900 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-500">Homes for sale · RealScout</p>
          <h2
            className="mt-3 text-3xl font-light md:text-4xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            {h2}
          </h2>
          <p data-aeo-answer="primary" className="mt-4 text-stone-400 leading-relaxed">
            {lead}
          </p>
          <RelatedLinks variant="section" className="mt-5" />
        </div>
        <RealScoutListingsSection />
      </div>
    </section>
  );
}
