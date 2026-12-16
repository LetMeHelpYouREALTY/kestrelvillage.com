import Image from 'next/image';
import Link from 'next/link';
import { CalendlyLink } from '@/components/CalendlyLink';
import type { CalendlyEvent } from '@/lib/calendly';
import { CALENDLY_LABELS } from '@/lib/calendly';

type PageHeroProps = {
  brand?: string;
  h1: React.ReactNode;
  subhead: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta?: {
    label?: string;
    event?: CalendlyEvent;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  /** Full-bleed first viewport for landing; compact for inner pages */
  variant?: 'full' | 'compact';
  priority?: boolean;
};

export function PageHero({
  brand = 'Kestrel Village',
  h1,
  subhead,
  imageSrc,
  imageAlt,
  primaryCta,
  secondaryCta,
  variant = 'compact',
  priority = false,
}: PageHeroProps) {
  const event = primaryCta?.event ?? 'showing';
  const ctaLabel = primaryCta?.label ?? CALENDLY_LABELS[event];
  const minH = variant === 'full' ? 'min-h-[100svh]' : 'min-h-[58svh] md:min-h-[64svh]';

  return (
    <header className={`relative flex ${minH} items-end overflow-hidden`}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/55 to-stone-950/25"
        aria-hidden
      />
      <div className="relative z-10 w-full px-6 pb-14 pt-28 md:pb-20 md:pt-32">
        <div className="mx-auto max-w-5xl">
          <p
            className="text-2xl font-light tracking-tight text-amber-400 md:text-3xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            {brand}
          </p>
          <h1
            className="mt-3 max-w-4xl text-4xl font-light leading-[1.1] tracking-tight text-stone-50 md:text-6xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            {h1}
          </h1>
          <p
            data-aeo-answer="primary"
            className="mt-5 max-w-2xl text-base leading-relaxed text-stone-300 md:text-lg"
          >
            {subhead}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CalendlyLink
              event={event}
              className="inline-flex items-center justify-center bg-amber-500 px-7 py-3.5 text-sm font-semibold text-stone-950 hover:bg-amber-400 transition-colors"
            >
              {ctaLabel}
            </CalendlyLink>
            {secondaryCta &&
              (secondaryCta.href.startsWith('tel:') ||
              secondaryCta.href.startsWith('mailto:') ||
              secondaryCta.href.startsWith('http') ? (
                <a
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center border border-stone-400/40 px-7 py-3.5 text-sm text-stone-100 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
                >
                  {secondaryCta.label}
                </a>
              ) : (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center border border-stone-400/40 px-7 py-3.5 text-sm text-stone-100 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
                >
                  {secondaryCta.label}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </header>
  );
}
