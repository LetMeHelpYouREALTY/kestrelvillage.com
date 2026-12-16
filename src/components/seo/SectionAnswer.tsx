import { RelatedLinks } from '@/components/seo/RelatedLinks';

type SectionAnswerProps = {
  /** Eyebrow for GEO/topic labeling */
  eyebrow?: string;
  h2: React.ReactNode;
  /** AEO: first paragraph must answer the H2 directly */
  directAnswer: string;
  children?: React.ReactNode;
  showSectionLinks?: boolean;
  className?: string;
};

/**
 * Section-level SEO/AEO/GEO pattern: one H2, extractable direct answer, optional body + mini links.
 */
export function SectionAnswer({
  eyebrow,
  h2,
  directAnswer,
  children,
  showSectionLinks = true,
  className = '',
}: SectionAnswerProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-amber-500">{eyebrow}</p>
      )}
      <h2
        className={`${eyebrow ? 'mt-3' : ''} text-3xl font-light md:text-4xl`}
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        {h2}
      </h2>
      <p
        data-aeo-answer="primary"
        className="mt-5 max-w-3xl text-base leading-relaxed text-stone-300 md:text-lg"
      >
        {directAnswer}
      </p>
      {children && <div className="mt-8">{children}</div>}
      {showSectionLinks && <RelatedLinks variant="section" className="mt-8" />}
    </div>
  );
}
