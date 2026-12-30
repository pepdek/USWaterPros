'use client';
import { useEffect, useState, type ComponentType } from 'react';

export default function AnalyticsLoader() {
  const [Comp, setComp] = useState<ComponentType | null>(null);
  useEffect(() => {
    const load = () => { import('./AnalyticsEvents').then((m) => setComp(() => m.default)); };
    const events = ['pointerdown', 'keydown', 'scroll'] as const;
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    const t = window.setTimeout(load, 20000);
    return () => { events.forEach((e) => window.removeEventListener(e, load)); window.clearTimeout(t); };
  }, []);
  return Comp ? <Comp /> : null;
}
