'use client';

import { usePathname } from 'next/navigation';
import { PageBreadcrumbs } from '@/components/seo/PageBreadcrumbs';
import { communities } from '@/data/communities';

const LABELS: Record<string, string> = {
  '/': 'Home',
  '/kestrel-village': 'Kestrel Village',
  '/communities': 'Communities',
  '/listings': 'Homes for Sale',
  '/about': 'About Dr. Jan Duffy',
  '/contact': 'Contact',
  '/why-representation': 'Buyer Representation',
  '/new-construction-guide': 'New Construction Guide',
  '/financing': 'Financing',
  '/sell-your-home-to-buy-at-kestrel-village': 'Sell to Buy',
  '/market-report': 'Market Report',
  '/investment': 'Investment',
  '/builders': 'Builders',
  '/floor-plans': 'Floor Plans',
  '/amenities': 'Amenities',
  '/summerlin': 'Summerlin West',
  '/relocation': 'Relocation',
  '/schools': 'Schools',
  '/neighborhood-map': 'Neighborhood Map',
  '/compare': 'Compare Communities',
  '/testimonials': 'Testimonials',
};

function titleCaseSlug(slug: string): string {
  const community = communities.find((c) => c.slug === slug);
  if (community) return community.name;
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function AutoBreadcrumbs() {
  const pathname = usePathname() || '/';
  if (pathname === '/') return null;

  const parts = pathname.split('/').filter(Boolean);
  const items: { name: string; path: string }[] = [{ name: 'Home', path: '/' }];

  let acc = '';
  for (const part of parts) {
    acc += `/${part}`;
    const label =
      LABELS[acc] ??
      (acc.startsWith('/communities/') && parts[0] === 'communities'
        ? titleCaseSlug(part)
        : titleCaseSlug(part));
    items.push({ name: label, path: acc });
  }

  return <PageBreadcrumbs items={items} />;
}
