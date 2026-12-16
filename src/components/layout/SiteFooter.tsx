import Link from 'next/link';
import { CalendlyLink } from '@/components/CalendlyLink';
import { SITE, NAP_LINE } from '@/lib/site';

const FOOTER_LINKS = [
  { href: '/kestrel-village', label: 'About Kestrel Village' },
  { href: '/communities', label: 'Communities' },
  { href: '/listings', label: 'Homes for Sale' },
  { href: '/floor-plans', label: 'Floor Plans' },
  { href: '/builders', label: 'Builders' },
  { href: '/amenities', label: 'Amenities' },
  { href: '/neighborhood-map', label: 'Neighborhood Map' },
  { href: '/why-representation', label: 'Buyer Representation' },
  { href: '/new-construction-guide', label: 'New Construction Guide' },
  { href: '/financing', label: 'Financing' },
  { href: '/sell-your-home-to-buy-at-kestrel-village', label: 'Sell to Buy' },
  { href: '/relocation', label: 'Relocation' },
  { href: '/about', label: 'About Dr. Jan Duffy' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-800 bg-stone-950 px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-semibold text-stone-100">{SITE.agent.name}</p>
            <p className="mt-1 text-sm text-stone-400">{SITE.agent.brokerage}</p>
            <p className="mt-1 text-sm text-stone-500">License {SITE.agent.license}</p>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">{NAP_LINE}</p>
            <p className="mt-2 text-sm text-stone-500">
              Hours: 7 days, {SITE.hours.opens.slice(0, 2)}am–{SITE.hours.closes.slice(0, 2)}pm
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${SITE.agent.phoneTel}`}
                className="bg-amber-500 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-400 transition-colors"
              >
                Call
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
              >
                Directions
              </a>
              <CalendlyLink
                event="showing"
                className="border border-stone-700 px-4 py-2 text-sm text-stone-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors"
              >
                Schedule
              </CalendlyLink>
            </div>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-widest text-amber-500">Explore</h2>
            <ul className="mt-4 space-y-2 text-sm text-stone-400">
              {FOOTER_LINKS.slice(0, 8).map((l) => (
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
              {FOOTER_LINKS.slice(8).map((l) => (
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
          © {new Date().getFullYear()} {SITE.brand}. Information deemed reliable but not guaranteed.
          Prices and availability change. Equal Housing Opportunity.
        </p>
      </div>
    </footer>
  );
}
