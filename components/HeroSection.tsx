import Image from 'next/image';
import HeroHeadline from './HeroHeadline';
import StatStrip from './store/StatStrip';
import WizardButton from './store/WizardButton';
import { STORE } from '@/lib/store';

export default function HeroSection() {
  return (
    <section data-track-source="hero" className="orbs">
      <div id="quote" className="scroll-mt-28 mx-auto max-w-6xl px-6 pt-8 pb-16 md:pt-14 md:pb-24 grid gap-12 lg:grid-cols-[1.18fr_.82fr] lg:items-center">
        <div>
          <p className="eyebrow !py-0">Pierce County, WA</p>
          <HeroHeadline />
          <p className="mt-6 max-w-xl text-[18px] leading-[1.6] text-[color:var(--muted)]">Whole-house water filtration with the price up front. Enter your ZIP, see the systems that fit your water, and book your install online. Handled by licensed local plumbers in Pierce County, WA.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <WizardButton className="btn btn-cta !min-h-[52px] !px-7">Get Instant Price</WizardButton>
            <a href="#process" className="arrow-link inline-flex min-h-11 items-center gap-1.5 text-[16px] font-medium text-[color:var(--accent-hover)] hover:underline">See how it works <span aria-hidden>›</span></a>
          </div>
          <StatStrip />
        </div>
        <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
          <div className="relative aspect-[4/5] max-h-[640px] w-full overflow-hidden rounded-[16px] border border-[color:var(--border-soft)]">
            <Image src="/images/installs/softener-carbon-garage.jpg" alt="A finished whole-home water system: black filter tank with digital control head and a brine tank, installed in a garage" fill priority sizes="(min-width: 1024px) 44vw, 92vw" className="object-cover" />
          </div>
          <div className="mt-4 rounded-[16px] border border-[color:var(--border-soft)] bg-white p-5">
            <p className="!p-0 text-[13px] font-medium uppercase tracking-[.04em] text-[color:var(--muted)]">Installed, tax included</p>
            <p className="!p-0 mt-1 font-mono text-[40px] font-semibold leading-none text-ink">{STORE.from}<span className="font-sans text-[16px] font-medium tracking-normal text-[color:var(--muted)]"> and up</span></p>
            <p className="!p-0 mt-2 text-[14px] text-[color:var(--muted)]">By a licensed local plumber. 100% refundable.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
