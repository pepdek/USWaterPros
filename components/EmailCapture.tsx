'use client';
import { useState } from 'react';
import Honeypot, { hp } from '@/components/Honeypot';
import { getAttribution, trackEvent } from '@/lib/analytics/track';

export default function EmailCapture() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'busy') return;
    setStatus('busy');
    trackEvent('form_start', { form_type: 'email_capture' });
    const r = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...hp(), name: 'Email list', email, service_type: 'email-list', page_source: 'footer', attribution: getAttribution() }),
    }).then((x) => x.ok).catch(() => false);
    setStatus(r ? 'ok' : 'err');
    if (r) trackEvent('lead_form_submission', { form_type: 'email_capture' });
  }

  return (
    <section aria-labelledby="email-h" className="rounded-[16px] border border-[color:var(--border)] bg-white p-6 md:p-8">
      <h2 id="email-h" className="!text-[22px]">Filter reminders by email</h2>
      <p className="mt-2 !text-[16px] text-[color:var(--muted)]">Leave your email if you want a note when it is time to change filters. We do not sell the list.</p>
      {status === 'ok' ? (
        <p className="mt-4 font-medium text-ink" role="status">Thanks. We saved your email.</p>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col sm:flex-row gap-3 sm:items-end">
          <Honeypot />
          <label className="block flex-1">
            <span className="block text-sm font-medium text-ink mb-1">Email</span>
            <input className="field" type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <button className="btn btn-cta" disabled={status === 'busy'}>{status === 'busy' ? 'Saving…' : 'Save my email'}</button>
        </form>
      )}
      {status === 'err' && <p className="mt-3 text-[color:var(--danger)]" role="alert">That did not save. Check the email and try again, or text us.</p>}
    </section>
  );
}
