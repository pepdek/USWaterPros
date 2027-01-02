import WizardButton from '@/components/store/WizardButton';
import { SMS_HREF } from '@/lib/constants';

export default function StickyBottomCTA() {
  return (
    <div data-track-source="cta_block" className="max-w-6xl mx-4 md:mx-auto my-8 md:my-12 bg-[color:var(--fg)] text-white p-7 md:p-9 rounded-[16px] text-center md:flex md:items-center md:justify-between md:gap-8">
      <p className="text-[22px] font-semibold mb-4 md:mb-0">See your price in under a minute</p>
      <div className="flex flex-col items-center gap-2 md:items-end">
        <div className="flex gap-2 w-full md:hidden">
          <WizardButton className="btn btn-cta flex-1">Request a quote</WizardButton>
          <a href={SMS_HREF} className="btn btn-secondary flex-1">Text us</a>
        </div>
        <div className="hidden md:flex gap-3">
          <WizardButton className="btn btn-cta">Request a quote</WizardButton>
          <a href={SMS_HREF} className="btn btn-secondary">Text us</a>
        </div>
        <span className="text-xs opacity-80">Request a quote. Prices are estimates.</span>
      </div>
    </div>
  );
}
