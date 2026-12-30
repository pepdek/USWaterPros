import { STORE } from '@/lib/store';

export default function PlatformBanner() {
  return (
    <section aria-label="About the platform" className="border-y border-[color:var(--border)] bg-[color:var(--surface-warm)]">
      <p className="mx-auto max-w-6xl px-6 py-6 text-center text-[color:var(--fg-2)] md:text-lg">
        Powered by <strong>{STORE.platform}</strong>, the on-demand water solutions platform connecting customers with background-checked local plumbers across 50 states.
      </p>
    </section>
  );
}
