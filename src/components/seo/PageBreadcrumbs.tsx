import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

type Crumb = { name: string; path: string };

type PageBreadcrumbsProps = {
  items: Crumb[];
  className?: string;
};

/** Visible breadcrumbs + BreadcrumbList JSON-LD (GEO / sitelinks). */
export function PageBreadcrumbs({ items, className = '' }: PageBreadcrumbsProps) {
  if (items.length < 2) return null;

  return (
    <div className={`border-b border-stone-800/50 bg-stone-950/80 px-6 py-3 ${className}`}>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-stone-400">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="text-stone-700">/</span>}
                {last ? (
                  <span className="text-stone-300" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="hover:text-amber-400 transition-colors">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
