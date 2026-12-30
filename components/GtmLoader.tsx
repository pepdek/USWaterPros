'use client';
import { useEffect } from 'react';

// Load Tag Manager after the first tap, key, or scroll, or after 10 seconds.
// The homepage can paint before the ~300 KiB of Google scripts run.
export default function GtmLoader({ id }: { id: string }) {
  useEffect(() => {
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const w = window as Window & { dataLayer?: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
      document.head.appendChild(s);
    };
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    const t = window.setTimeout(load, 10000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, load));
      window.clearTimeout(t);
    };
  }, [id]);
  return null;
}
