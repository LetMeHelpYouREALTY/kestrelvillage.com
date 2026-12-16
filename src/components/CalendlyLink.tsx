'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useRef } from 'react';
import {
  calendlyEventForPath,
  calendlyUrl,
  type CalendlyEvent,
} from '@/lib/calendly';

const CALENDLY_CSS = 'https://assets.calendly.com/assets/external/widget.css';
const CALENDLY_JS = 'https://assets.calendly.com/assets/external/widget.js';

interface CalendlyAPI {
  initPopupWidget: (opts: { url: string }) => void;
}

function getCalendly(): CalendlyAPI | undefined {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (window as any).Calendly as CalendlyAPI | undefined;
}

type CalendlyLinkProps = {
  children: React.ReactNode;
  className?: string;
  event?: CalendlyEvent;
  'aria-label'?: string;
};

let calendlyLoadPromise: Promise<void> | null = null;

function loadCalendly(): Promise<void> {
  if (calendlyLoadPromise) return calendlyLoadPromise;

  calendlyLoadPromise = new Promise((resolve) => {
    if (!document.querySelector(`link[href="${CALENDLY_CSS}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CALENDLY_CSS;
      document.head.appendChild(link);
    }

    if (!document.querySelector(`script[src="${CALENDLY_JS}"]`)) {
      const script = document.createElement('script');
      script.src = CALENDLY_JS;
      script.async = true;
      script.onload = () => {
        const checkCalendly = () => {
          if (getCalendly()) {
            resolve();
          } else {
            setTimeout(checkCalendly, 50);
          }
        };
        checkCalendly();
      };
      document.body.appendChild(script);
    } else if (getCalendly()) {
      resolve();
    } else {
      const checkCalendly = () => {
        if (getCalendly()) {
          resolve();
        } else {
          setTimeout(checkCalendly, 50);
        }
      };
      checkCalendly();
    }
  });

  return calendlyLoadPromise;
}

export function CalendlyLink({
  children,
  className,
  event,
  'aria-label': ariaLabel,
}: CalendlyLinkProps) {
  const isLoadingRef = useRef(false);
  const pathname = usePathname() || '/';
  const resolvedEvent = event ?? calendlyEventForPath(pathname);
  const CALENDLY_URL = calendlyUrl(pathname, 'popup', resolvedEvent);

  const handleClick = useCallback(
    async (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();

      if (isLoadingRef.current) return;

      if (typeof window !== 'undefined') {
        const calendly = getCalendly();
        if (calendly) {
          calendly.initPopupWidget({ url: CALENDLY_URL });
        } else {
          isLoadingRef.current = true;
          try {
            await loadCalendly();
            const loadedCalendly = getCalendly();
            if (loadedCalendly) {
              loadedCalendly.initPopupWidget({ url: CALENDLY_URL });
            }
          } catch {
            window.open(CALENDLY_URL, '_blank', 'noopener,noreferrer');
          } finally {
            isLoadingRef.current = false;
          }
        }
      }
    },
    [CALENDLY_URL]
  );

  return (
    <a
      href={CALENDLY_URL}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel ?? 'Schedule with Dr. Jan Duffy'}
    >
      {children}
    </a>
  );
}
