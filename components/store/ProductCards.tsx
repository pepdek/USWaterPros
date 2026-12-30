import TierIcon from './TierIcon';
import WizardButton from './WizardButton';
import { TIERS, TAX_NOTE, avgTotal, formatUSD } from '@/lib/pricing';

const price = (n: number) => (
  <span className="font-mono font-semibold text-[48px] leading-none text-ink">{formatUSD(n)}</span>
);

export default function ProductCards({ id, variant = 'full', caption, showAvg = false, headingAs: H = 'h3' }: { id?: string; variant?: 'teaser' | 'full'; caption?: string; showAvg?: boolean; headingAs?: 'h2' | 'h3' }) {
  return (
    <ul id={id} className="grid gap-5 md:gap-6 md:grid-cols-3 items-stretch">
      {TIERS.map((t) => (
        <li key={t.id} className={`relative flex flex-col gap-5 rounded-[16px] bg-white p-6 md:p-8 border ${t.popular ? 'border-[color:var(--accent-hover)]' : 'border-[color:var(--border-soft)]'}`}>
          {t.popular && <span className="absolute -top-3 left-6 rounded-full bg-[color:var(--accent-hover)] px-3 py-1 text-[12px] font-medium uppercase tracking-[.04em] text-white">Most homes</span>}
          <span className="text-ink"><TierIcon id={t.id} /></span>
          <div>
            <H className="font-serif text-[28px] font-semibold tracking-[-0.02em] leading-tight">{t.name}</H>
            <p className="!py-0 mt-1.5 text-[color:var(--muted)] text-[16px] leading-snug">{variant === 'teaser' ? t.fit : t.subhead}</p>
          </div>
          <div>
            {price(t.price)}
            <p className="!py-0 mt-2 text-[13px] font-medium uppercase tracking-[.04em] text-[color:var(--muted)]">{caption ?? `Installed, ${TAX_NOTE.replace('installed, ', '')}`}</p>
          </div>
          {variant === 'full' && (
            <ul className="flex flex-col gap-2.5 border-t border-[color:var(--border)] pt-5">
              {t.bullets.map((b) => <li key={b} className="flex gap-2.5 text-[15px] text-[color:var(--fg-2)]"><span className="text-[color:var(--accent-hover)]" aria-hidden>✓</span><span>{b}</span></li>)}
            </ul>
          )}
          <div className="mt-auto flex flex-col gap-3">
            <WizardButton tier={t.id} className="btn btn-cta w-full">Get Instant Price<span className="sr-only"> for {t.name}</span></WizardButton>
            {showAvg && <p className="!py-0 text-center text-[14px] text-[color:var(--muted)]">Avg total price in 2026 is {formatUSD(avgTotal(t.id))}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
