import Link from 'next/link';
import { SERVICES } from '@/lib/services';
import { PHONE, PHONE_HREF, SMS_HREF, SOCIAL } from '@/lib/constants';
import { CITIES } from '@/lib/cities';
import { LOCATIONS } from '@/lib/locations';
import { STORE } from '@/lib/store';
import EmailCapture from '@/components/EmailCapture';

const COMPANY = [['Pricing', '/pricing'], ['Tools & Resources', '/tools'], ['Find Your System', '/quiz'], ['Process', '/#process'], ['Support', '/support'], ['FAQ', '/#faq']];
const LEGAL = [['Terms', '/terms'], ['Privacy', '/privacy']];

function Col({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h2 className="!font-sans !text-ink !text-[13px] !font-medium !leading-snug !tracking-[.04em] uppercase mb-3">{title}</h2>
      <ul className="flex flex-col">
        {links.map(([t, href]) => <li key={t}><Link href={href} className="min-h-11 inline-flex items-center text-[14px] hover:text-ink">{t}</Link></li>)}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[color:var(--surface-warm)] text-[color:var(--muted)] text-sm border-t border-[color:var(--border)]">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-10">
        <EmailCapture />
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-x-10">
          <div className="lg:pr-4">
            <p className="!py-0 font-serif text-[22px] font-semibold tracking-[-0.02em] text-ink">US Water Pros</p>
            <p className="!py-0 mt-1 text-[12px] font-medium uppercase tracking-[.04em] !text-[color:var(--muted)]">Pierce County water filtration</p>
            <p className="mt-3 !text-[15px] leading-relaxed">Whole-home water systems, priced up front and installed by licensed local plumbers.</p>
            <div className="mt-4 border-t border-[color:var(--border)] pt-3"><p className="!py-0 !text-[13px]">{STORE.local}</p><p className="!py-0 !text-[13px]">Serving Pierce, Kitsap &amp; Thurston Counties, WA</p></div>
            <a href={PHONE_HREF} className="btn btn-secondary btn-sm mt-4">{PHONE}</a>
            <ul className="mt-2 flex flex-wrap gap-x-1">
              {SOCIAL.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noopener noreferrer" aria-label={`US Water Pros on ${n} (opens in a new tab)`} className="min-h-11 inline-flex items-center pr-4 font-medium hover:text-ink">{n}</a></li>)}
              <li><a href={SMS_HREF} className="min-h-11 inline-flex items-center font-medium text-ink">Text us</a></li>
            </ul>
          </div>
          <Col title="Services" links={SERVICES.map((s) => [s.name, `/services/${s.slug}`])} />
          <Col title="Service Areas" links={[...LOCATIONS.map((l) => [`${l.name}, ${l.state}`, `/locations/${l.slug}`]), ...CITIES.map((c) => [`${c.name}, WA`, `/services/whole-home-water-filtration-${c.slug}`])]} />
          <Col title="Company" links={COMPANY} />
        </div>
      </div>
      <div className="border-t border-[color:var(--border)]">
        <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="!py-0 !text-[13px]">© {new Date().getFullYear()} US Water Pros · USWaterPros.com · Proudly serving Western Washington</p>
          <ul className="flex gap-5">{LEGAL.map(([t, href]) => <li key={t}><Link href={href} className="min-h-11 inline-flex items-center hover:text-ink">{t}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
