import Link from 'next/link';
import { PHONE, PHONE_HREF } from '@/lib/constants';
import { SERVICES } from '@/lib/services';
import { CITIES } from '@/lib/cities';
import HeaderClient from './HeaderClient';

const SERVICE_LINKS = SERVICES.map((s) => [s.name, `/services/${s.slug}`] as [string, string]);
const AREA_LINKS = CITIES.map((c) => [`${c.name}, WA`, `/services/whole-home-water-filtration-${c.slug}`] as [string, string]);

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-white">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex items-center justify-between gap-3 h-16">
          <Link href="/" className="text-ink shrink-0 min-h-11 inline-flex flex-col justify-center leading-none">
            <span className="font-serif text-[22px] font-semibold tracking-[-0.02em]">US Water Pros</span>
            <span className="hidden md:block text-[12px] font-medium tracking-[.04em] uppercase text-[color:var(--muted)] mt-1">Pierce County water filtration</span>
          </Link>
          <HeaderClient phone={PHONE} phoneHref={PHONE_HREF} services={SERVICE_LINKS} areas={AREA_LINKS} />
        </div>
        <Link href="/quiz" prefetch={false} className="md:hidden flex items-center justify-center min-h-10 border-t border-[color:var(--border)] text-[13px] font-medium text-[color:var(--muted)]">Not sure which system? <span aria-hidden className="ml-1">→</span></Link>
      </div>
    </header>
  );
}
