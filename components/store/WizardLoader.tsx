'use client';
import { useEffect, useState, type ComponentType } from 'react';
import { openWizard, WIZARD_EVENT } from './openWizard';

export default function WizardLoader() {
  const [Wizard, setWizard] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      import('./Wizard').then((m) => { if (!cancelled) setWizard(() => m.default); });
    };
    const onClick = (e: MouseEvent) => {
      const btn = (e.target as Element | null)?.closest?.('[data-open-wizard]') as HTMLElement | null;
      if (!btn) return;
      const tier = btn.getAttribute('data-open-wizard') || undefined;
      load();
      openWizard({ tier: tier || undefined }, btn);
      const menu = btn.closest('[role=dialog]');
      if (menu) (menu.querySelector('[aria-label="Close menu"]') as HTMLButtonElement | null)?.click();
    };
    const onOpen = () => load();
    document.addEventListener('click', onClick);
    window.addEventListener(WIZARD_EVENT, onOpen);
    const t = window.setTimeout(load, 8000);
    return () => {
      cancelled = true;
      document.removeEventListener('click', onClick);
      window.removeEventListener(WIZARD_EVENT, onOpen);
      window.clearTimeout(t);
    };
  }, []);

  return Wizard ? <Wizard /> : null;
}
