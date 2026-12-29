'use client';
import { useState } from 'react';
import Link from 'next/link';
import { isServedZip } from '@/lib/serviceArea';

// Local install cross-sell. Pierce County goes to the existing install funnel; everyone else gets install help.
export default function PierceCrossSell() {
  const [zip, setZip] = useState('');
  const served = /^\d{5}$/.test(zip) ? isServedZip(zip) : null;
  return (
    <section className="panel p-6 md:p-8">
      <h2 className="!text-[26px]">Want it installed?</h2>
      <p className="mt-2">Shop products are equipment only. Installation is not included.</p>
      <label className="mt-4 block text-[14px] font-medium">Enter a ZIP to see the install option
        <input className="field mt-1" inputMode="numeric" maxLength={5} value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))} placeholder="ZIP code" />
      </label>
      {served === true && <p className="mt-3">You are in Pierce County. See the <Link href="/pricing" className="underline font-semibold">installed whole-home packages</Link>.</p>}
      {served === false && <p className="mt-3">Installed packages are offered in Pierce County. Elsewhere, <Link href="/install-help" className="underline font-semibold">request installation help</Link> or keep shopping for equipment.</p>}
    </section>
  );
}
