import Icon from './Icon';

const BENEFITS: [string, string][] = [
  ['drop', 'Less chlorine taste & smell'], ['badge', 'One fixed, installed price'], ['shield', 'Licensed local plumbers'],
  ['clock', 'Installed in about 4 hours'], ['check', '100% refundable'], ['layers', 'Filters sediment & rust'],
];

export default function BenefitsScroll() {
  return (
    <section className="border-y border-[color:var(--border)] bg-white text-ink py-5" aria-label="Whole-home filtration benefits">
      <div className="mx-auto max-w-6xl px-6 flex flex-wrap justify-center gap-x-8 gap-y-3">
        {BENEFITS.map(([icon, t]) => (
          <span key={t} className="flex items-center gap-2 whitespace-nowrap font-medium text-[15px]">
            <span className="text-[color:var(--accent-hover)]"><Icon name={icon} size={22} /></span>{t}
          </span>
        ))}
      </div>
    </section>
  );
}
