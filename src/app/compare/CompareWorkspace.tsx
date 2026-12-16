'use client';

import { useState } from 'react';
import Link from 'next/link';
import { communities, getCommunityBySlug, type Community } from '@/data/communities';

const MAX_SELECT = 3;

function ComparisonTable({ selected }: { selected: Community[] }) {
  const rows: {
    label: string;
    key: keyof Community | 'salesOfficeHours';
    format?: (c: Community) => string;
  }[] = [
    { label: 'Builder', key: 'builder' },
    { label: 'Type', key: 'type' },
    { label: 'Sq Ft', key: 'sqft' },
    { label: 'Beds', key: 'beds' },
    { label: 'Baths', key: 'baths' },
    { label: 'Garage', key: 'garage' },
    { label: 'Price', key: 'price' },
    { label: 'Status', key: 'status' },
    { label: 'Homes', key: 'units', format: (c) => String(c.units) },
    { label: 'Highlight', key: 'highlight' },
    {
      label: 'Sales office hours',
      key: 'salesOfficeHours',
      format: (c) => c.salesOfficeHours ?? '—',
    },
  ];

  return (
    <div className="-mx-6 overflow-x-auto px-6">
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr className="border-b border-stone-700">
            <th className="w-36 py-3 pr-4 text-sm font-medium uppercase tracking-wider text-stone-500">
              Spec
            </th>
            {selected.map((c) => (
              <th key={c.slug} className="border-l border-stone-800 px-4 py-3">
                <Link
                  href={`/communities/${c.slug}`}
                  className="font-semibold text-stone-100 transition-colors hover:text-amber-400"
                >
                  {c.name}
                </Link>
                <p className="mt-0.5 text-xs text-amber-500">{c.builder}</p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ label, key, format }) => (
            <tr key={key} className="border-b border-stone-800/50">
              <td className="py-3 pr-4 text-sm text-stone-500">{label}</td>
              {selected.map((c) => (
                <td
                  key={c.slug}
                  className="border-l border-stone-800/50 px-4 py-3 text-sm text-stone-300"
                >
                  {format ? format(c) : String((c as Record<string, unknown>)[key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-6 flex flex-wrap gap-4">
        {selected.map((c) => (
          <Link
            key={c.slug}
            href={`/communities/${c.slug}`}
            className="text-sm font-medium text-amber-400 transition-colors hover:text-amber-300"
          >
            View {c.name} details →
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CompareWorkspace() {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const toggle = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= MAX_SELECT) return prev;
      return [...prev, slug];
    });
  };

  const selected = selectedSlugs
    .map((slug) => getCommunityBySlug(slug))
    .filter((c): c is Community => c != null);

  return (
    <>
      <section className="px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-sm uppercase tracking-widest text-amber-500">
            Select communities ({selectedSlugs.length}/{MAX_SELECT})
          </h2>
          <div className="flex flex-wrap gap-4">
            {communities.map((c) => {
              const checked = selectedSlugs.includes(c.slug);
              const disabled = !checked && selectedSlugs.length >= MAX_SELECT;
              return (
                <label
                  key={c.slug}
                  className={`flex cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 transition-colors ${
                    disabled
                      ? 'cursor-not-allowed border-stone-800 bg-stone-900/30 opacity-60'
                      : checked
                        ? 'border-amber-500/50 bg-amber-500/10'
                        : 'border-stone-800 bg-stone-900/50 hover:border-amber-500/30'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(c.slug)}
                    disabled={disabled}
                    className="h-4 w-4 rounded border-stone-600 bg-stone-800 text-amber-500 focus:ring-amber-500"
                  />
                  <span className="font-medium text-stone-100">{c.name}</span>
                  <span className="text-sm text-stone-500">({c.builder})</span>
                </label>
              );
            })}
          </div>
        </div>
      </section>

      {selected.length >= 2 && (
        <section className="border-t border-stone-800/50 px-6 py-12">
          <div className="mx-auto max-w-6xl">
            <h2
              className="mb-8 text-2xl font-light md:text-3xl"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Comparison <span className="italic text-amber-400">table</span>
            </h2>
            <div className="rounded-sm border border-stone-800 bg-stone-900/30 p-4 md:p-6">
              <ComparisonTable selected={selected} />
            </div>
          </div>
        </section>
      )}

      {selected.length < 2 && selectedSlugs.length > 0 && (
        <p className="px-6 pb-12 text-center text-stone-500">
          Select at least 2 communities to see the comparison table.
        </p>
      )}
    </>
  );
}