'use client';

import { useEffect, useId, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  CALENDLY_LABELS,
  calendlyUrl,
  type CalendlyEvent,
} from '@/lib/calendly';

const CALENDLY_CSS = 'https://assets.calendly.com/assets/external/widget.css';
const CALENDLY_JS = 'https://assets.calendly.com/assets/external/widget.js';

interface CalendlyAPI {
  initInlineWidget: (opts: {
    url: string;
    parentElement: HTMLElement;
    resize?: boolean;
  }) => void;
}

function getCalendly(): CalendlyAPI | undefined {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).Calendly as CalendlyAPI | undefined;
}

let scriptPromise: Promise<void> | null = null;

function loadCalendlyAssets(): Promise<void> {
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve) => {
    if (!document.querySelector(`link[href="${CALENDLY_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CALENDLY_CSS;
      document.head.appendChild(link);
    }
    const existing = document.querySelector(`script[src="${CALENDLY_JS}"]`);
    if (existing && getCalendly()) {
      resolve();
      return;
    }
    if (existing) {
      const check = () => (getCalendly() ? resolve() : setTimeout(check, 40));
      check();
      return;
    }
    const script = document.createElement('script');
    script.src = CALENDLY_JS;
    script.async = true;
    script.onload = () => {
      const check = () => (getCalendly() ? resolve() : setTimeout(check, 40));
      check();
    };
    document.body.appendChild(script);
  });
  return scriptPromise;
}

type CalendlyInlineProps = {
  event: CalendlyEvent;
  title?: string;
  description?: string;
  className?: string;
  height?: number;
};

export function CalendlyInline({
  event,
  title,
  description,
  className = '',
  height = 700,
}: CalendlyInlineProps) {
  const pathname = usePathname() || '/';
  const reactId = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);
  const url = calendlyUrl(pathname, `inline-${event}`, event);
  const heading = title ?? CALENDLY_LABELS[event];

  useEffect(() => {
    let cancelled = false;
    const el = containerRef.current;
    if (!el) return;

    loadCalendlyAssets().then(() => {
      if (cancelled || !containerRef.current) return;
      containerRef.current.innerHTML = '';
      getCalendly()?.initInlineWidget({
        url,
        parentElement: containerRef.current,
        resize: false,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <div className={`overflow-hidden border border-stone-800 bg-stone-900 ${className}`}>
      <div className="border-b border-stone-800 px-6 py-5">
        <h3
          className="text-xl font-light text-stone-100 md:text-2xl"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          {heading}
        </h3>
        {description && (
          <p className="mt-2 text-sm text-stone-400 leading-relaxed">{description}</p>
        )}
      </div>
      <div
        id={`calendly-inline-${event}-${reactId}`}
        ref={containerRef}
        className="calendly-inline-host w-full bg-white"
        style={{ minWidth: 320, height }}
      />
    </div>
  );
}

/** Trio of the three booking types — use on contact / conversion pages. */
export function CalendlyTriple({ className = '' }: { className?: string }) {
  return (
    <div className={`grid gap-8 lg:grid-cols-1 ${className}`}>
      <CalendlyInline
        event="showing"
        description="Tour Kestrel Village model homes and available inventory with Dr. Jan Duffy as your buyer’s agent."
      />
      <CalendlyInline
        event="buyer"
        description="Clarify budget, builders, floor plans, and first-visit registration before you walk into a sales office."
      />
      <CalendlyInline
        event="listing"
        description="Price and time the sale of your current home so you can buy at Kestrel Village without missing inventory."
      />
    </div>
  );
}
