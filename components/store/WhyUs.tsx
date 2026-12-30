import { TIERS, formatUSD } from '@/lib/pricing';
import { STORE } from '@/lib/store';
import Icon from '@/components/Icon';

const BENEFITS: [string, string, string][] = [
  ['tag', 'Instant online pricing', 'What you see online is the price you pay. No in-person estimates. If your home needs something different, we tell you before you commit.'],
  ['calendar', 'Easy online scheduling', 'Pick your install day online. A licensed local plumber installs it in about 4 hours, on the day you pick.'],
  ['wrench', 'Licensed, background-checked pros', 'Every install is done by a licensed local plumber from our vetted list.'],
  ['refund', '100% refundable checkout', `Pay up front with confidence. Every order is ${STORE.refund.toLowerCase()} Checkout is secured by Stripe.`],
];

function Phone() {
  const price = formatUSD(TIERS.find((t) => t.popular)!.price);
  return (
    <div aria-hidden className="relative mx-auto w-[290px] md:w-[320px] select-none">
      <div className="rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface)] p-3">
        <div className="rounded-[16px] bg-white p-5 pb-6 border border-[color:var(--border-soft)]">
          <p className="!py-0 text-center text-[12px] font-medium text-[color:var(--muted)]">Step 2 of 4</p>
          <p className="!py-1 text-center font-sans text-[20px] font-semibold text-ink">Pick your install day</p>
          <div className="mt-3 rounded-[12px] bg-[color:var(--surface-warm)] p-3">
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className={`h-9 rounded-[8px] ${i === 6 ? 'bg-ink' : 'bg-[color:var(--surface)]'}`} />
              ))}
            </div>
          </div>
          <div className="mt-3 rounded-[12px] border border-[color:var(--border-soft)] px-4 py-4 text-center">
            <p className="!py-0 text-[12px] font-medium text-[color:var(--muted)]">Your price, installed</p>
            <p className="!py-0 font-mono text-[40px] font-semibold leading-none text-ink">{price}</p>
          </div>
          <div className="mt-4 rounded-[12px] bg-[color:var(--accent-hover)] py-3.5 text-center font-sans text-[16px] font-semibold text-white">Checkout</div>
        </div>
      </div>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="why" aria-labelledby="why-h" className="bg-ice scroll-mt-24">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 grid gap-12 md:grid-cols-[1fr_1.05fr] md:items-start">
        <div>
          <p className="eyebrow !py-0">Why US Water Pros</p>
          <h2 id="why-h" className="mt-5 !text-ink">
            The smarter way to cleaner water
          </h2>
          <div className="mt-12 hidden md:block"><Phone /></div>
        </div>
        <ul className="flex flex-col gap-4">
          {BENEFITS.map(([icon, title, body]) => (
            <li key={title} className="flex gap-5 rounded-[16px] bg-white p-6 border border-[color:var(--border-soft)]">
              <span className="shrink-0 w-12 h-12 rounded-[12px] bg-[color:var(--surface)] text-ink flex items-center justify-center"><Icon name={icon} size={28} /></span>
              <div>
                <h3 className="font-sans text-[20px] font-semibold leading-tight">{title}</h3>
                <p className="!py-0 mt-2 text-[color:var(--muted)] text-[16px] leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
