'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** GSC still sees old `/#section` URLs from the prior one-page site; send them to real routes. */
const HASH_TO_PATH: Record<string, string> = {
  communities: '/communities',
  listings: '/listings',
  book: '/contact',
  contact: '/contact',
  faq: '/kestrel-village',
};

export function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '').toLowerCase();
    if (!hash) return;
    const target = HASH_TO_PATH[hash];
    if (target) router.replace(target);
  }, [router]);

  return null;
}