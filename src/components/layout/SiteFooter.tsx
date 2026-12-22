import Link from 'next/link';
import { CalendlyLink } from '@/components/CalendlyLink';
import { GbpNapBlock } from '@/components/seo/GbpNapBlock';
import { SITE } from '@/lib/site';

/** Localized footer anchors — sitewide internal backlink equity */
const FOOTER_LINKS = [
  { href: '/kestrel-village', label: 'Kestrel Village in Summerlin West' },
  { href: '/communities', label: 'Eight Kestrel Village communities' },
  { href: '/listings', label: 'Kestrel Village homes for sale' },
  { href: '/floor-plans', label: 'Kestrel Village floor plans' },
  { href: '/builders', label: 'Builders in Kestrel Village' },
  { href: '/amenities', label: 'Kestrel Village parks & amenities' },
  { href: '/neighborhood-map', label: 'Kestrel Village neighborhood map' },
  { href: '/compare', label: 'Compare Kestrel Village communities' },
  { href: '/why-representation', label: 'Your buyer’s agent for new construction' },
  { href: '/new-construction-guide', label: 'New construction buying guide' },
  { href: '/financing', label: 'Financing a Summerlin West home' },
  { href: '/sell-your-home-to-buy-at-kestrel-village', label: 'Sell to buy at Kestrel Village' },
  { href: '/relocation', label: 'Relocate to Kestrel Village' },
  { href: '/summerlin', label: 'Summerlin West living' },
  { href: '/market-report', label: 'Kestrel Village market context' },
  { href: '/about', label: 'About Dr. Jan Duffy' },
  { href: '/testimonials', label: 'Client stories with Dr. Jan Duffy' },
  { href: '/contact', label: 'Contact Dr. Jan Duffy' },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950 px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <GbpNapBlock variant="compact" />
            <div className="mt-4">
              <CalendlyLink
                event="showing"
                className="inline-flex border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
              >
                Schedule
              </CalendlyLink>
            </div>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-widest text-amber-500">Explore</h2>
            <ul className="mt-4 space-y-2 text-sm text-stone-400">
              {FOOTER_LINKS.slice(0, 9).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-widest text-amber-500">Work With Jan</h2>
            <ul className="mt-4 space-y-2 text-sm text-stone-400">
              {FOOTER_LINKS.slice(9).map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 text-center text-xs text-stone-600">
          <Link href="/sitemap.xml" className="hover:text-stone-500 transition-colors">
            Sitemap
          </Link>
          {' · '}
          © {new Date().getFullYear()} {SITE.siteTitle}. {SITE.agent.brokerage} · License {SITE.agent.license}. Information deemed
          reliable but not guaranteed.
          Prices and availability change. Equal Housing Opportunity.
        </p>
      </div>
    </footer>
  );
}
