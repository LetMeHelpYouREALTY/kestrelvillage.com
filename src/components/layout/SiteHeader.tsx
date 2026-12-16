'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CalendlyLink } from '@/components/CalendlyLink';
import { SITE } from '@/lib/site';

const NAV = [
  { href: '/kestrel-village', label: 'Kestrel Village' },
  { href: '/communities', label: 'Communities' },
  { href: '/listings', label: 'Homes for Sale' },
  { href: '/why-representation', label: 'Buyer Rep' },
  { href: '/about', label: 'Dr. Jan Duffy' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b border-stone-800/60 bg-stone-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-6">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-amber-500 text-sm font-bold tracking-tight text-stone-950">
            KV
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-stone-100 group-hover:text-amber-400 transition-colors">
              {SITE.brand}
            </span>
            <span className="hidden text-[11px] tracking-wide text-stone-400 sm:block">
              Dr. Jan Duffy · Luxury Home Search
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-sm text-stone-400 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-amber-400 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SITE.agent.phoneTel}`}
            className="hidden text-sm font-medium text-stone-300 hover:text-amber-400 transition-colors md:inline"
          >
            {SITE.agent.phoneDisplay}
          </a>
          <CalendlyLink
            event="showing"
            className="bg-amber-500 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-400 transition-colors"
          >
            Book a Tour
          </CalendlyLink>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-stone-700 text-stone-300 lg:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-stone-800 bg-stone-950 px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-stone-300 hover:text-amber-400"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/sell-your-home-to-buy-at-kestrel-village" className="py-2 text-stone-300 hover:text-amber-400" onClick={() => setOpen(false)}>
              Sell to Buy
            </Link>
            <a href={`tel:${SITE.agent.phoneTel}`} className="py-2 text-amber-400">
              Call {SITE.agent.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
