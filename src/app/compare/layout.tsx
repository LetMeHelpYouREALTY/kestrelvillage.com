import type { Metadata } from 'next';
import { IMAGES } from '@/lib/images';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Compare Kestrel Village Communities | Side-by-Side | Dr. Jan Duffy',
  description:
    'Compare up to 3 Kestrel Village communities side by side. Specs, price, builder, and features for Summerlin West new construction.',
  alternates: { canonical: absoluteUrl('/compare') },
  openGraph: {
    title: 'Compare Kestrel Village Communities | Dr. Jan Duffy',
    description:
      'Side-by-side comparison of Kestrel Village communities. Select 2–3 to compare specs and price.',
    url: absoluteUrl('/compare'),
    siteName: SITE.siteTitle,
    locale: 'en_US',
    type: 'website',
    images: [{ url: IMAGES.neighborhood.src }],
  },
  robots: { index: true, follow: true },
};

export default function CompareLayout({ children }: { children: React.ReactNode }) {
  return children;
}