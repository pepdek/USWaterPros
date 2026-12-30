'use client';
import { useEffect, useState } from 'react';
import { headline, painForZip, type PainKey } from '@/lib/pain';

export const ZIP_EVENT = 'hero-zip';

export default function HeroHeadlineLive({ initial }: { initial: string }) {
  const [text, setText] = useState(initial);
  useEffect(() => {
    let typed = false;
    const t = window.setTimeout(() => {
      fetch('/api/geo').then((r) => r.json()).then((j) => { if (!typed && j?.pain) setText(headline(j.pain as PainKey)); }).catch(() => {});
    }, 20000);
    const onZip = (e: Event) => { const k = painForZip(String((e as CustomEvent).detail ?? '')); if (k) { typed = true; setText(headline(k)); } };
    window.addEventListener(ZIP_EVENT, onZip);
    return () => { window.clearTimeout(t); window.removeEventListener(ZIP_EVENT, onZip); };
  }, []);
  return <>{text}</>;
}
