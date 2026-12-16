'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getRelatedLinks, getSectionLinks, type InternalLink } from '@/lib/internal-links';

type RelatedLinksProps = {
  /** Override auto path detection */
  pathname?: string;
  title?: string;
  variant?: 'hub' | 'section';
  className?: string;
  links?: InternalLink[];
};

/**
 * Path-aware internal backlink cluster — localized anchors for SEO equity flow.
 */
export function RelatedLinks({
  pathname: pathnameProp,
  title = 'Keep exploring Kestrel Village',
  variant = 'hub',
  className = '',
  links: linksProp,
}: RelatedLinksProps) {
  const hookPath = usePathname() || '/';
  const pathname = pathnameProp ?? hookPath;
  const links =
    linksProp ??
    (variant === 'section' ? getSectionLinks(pathname) : getRelatedLinks(pathname));

  if (links.length === 0) return null;

  if (variant === 'section') {
    return (
      <nav aria-label="Related pages" className={`flex flex-wrap gap-x-4 gap-y-2 text-sm ${className}`}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="text-amber-400/90 underline-offset-4 hover:text-amber-300 hover:underline transition-colors"
          >
            {l.anchor}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Related Kestrel Village pages"
      className={`border border-stone-800 bg-stone-950/60 px-5 py-6 md:px-6 ${className}`}
    >
      <h3
        className="text-lg font-light text-stone-100 md:text-xl"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        {title}
      </h3>
      <p className="mt-2 text-sm text-stone-500">
        Internal links with place- and service-specific anchors—so search and answer engines can map the
        Kestrel Village entity graph.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group flex items-start gap-2 text-sm text-stone-300 transition-colors hover:text-amber-400"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-amber-500" aria-hidden />
              <span className="underline-offset-4 group-hover:underline">{l.anchor}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
