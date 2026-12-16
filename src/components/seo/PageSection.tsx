import { RelatedLinks } from '@/components/seo/RelatedLinks';

type PageSectionProps = {
  id?: string;
  eyebrow?: string;
  h2: React.ReactNode;
  /** AEO: direct answer to the H2 (40–60 words) */
  lead?: string;
  children?: React.ReactNode;
  className?: string;
  innerClassName?: string;
  showSectionLinks?: boolean;
};

/**
 * Semantic marketing section: H2 + extractable lead + body. Use for mid-page blocks.
 */
export function PageSection({
  id,
  eyebrow,
  h2,
  lead,
  children,
  className = 'px-6 py-20 md:py-24',
  innerClassName = 'mx-auto max-w-7xl',
  showSectionLinks = true,
}: PageSectionProps) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      data-seo-section
      className={className}
    >
      <div className={innerClassName}>
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.2em] text-amber-500">{eyebrow}</p>
        )}
        <h2
          id={headingId}
          className={`${eyebrow ? 'mt-3' : ''} text-3xl font-light md:text-4xl`}
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          {h2}
        </h2>
        {lead && (
          <p
            data-aeo-answer="primary"
            className="mt-5 max-w-3xl text-base leading-relaxed text-stone-300 md:text-lg"
          >
            {lead}
          </p>
        )}
        {children}
        {showSectionLinks && <RelatedLinks variant="section" className="mt-10" />}
      </div>
    </section>
  );
}