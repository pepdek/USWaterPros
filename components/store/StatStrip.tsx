import { STORE } from '@/lib/store';

export default function StatStrip() {
  const stats: [React.ReactNode, string][] = [
    [`${STORE.from}+`, 'Starting price'],
    [`${STORE.installHours} hrs`, 'Install time'],
    ['100%', 'Refundable'],
    ['Tacoma', 'Locally owned'],
  ];
  return (
    <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6 border-t border-[color:var(--border)] pt-6">
      {stats.map(([n, l]) => (
        <div key={l} className="flex flex-col-reverse gap-1">
          <dt className="text-[12px] font-medium uppercase tracking-[.04em] text-[color:var(--muted)]">{l}</dt>
          <dd className="font-mono text-[28px] sm:text-[32px] font-semibold leading-none text-ink">{n}</dd>
        </div>
      ))}
    </dl>
  );
}
