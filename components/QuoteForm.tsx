'use client';
import { useState } from 'react';
import Honeypot, { hp } from '@/components/Honeypot';
import { TIERS, type TierId } from '@/lib/pricing';
import { getAttribution, trackEvent } from '@/lib/analytics/track';

const input = 'field !min-h-[52px]';

export default function QuoteForm({ defaultTier = 'complete', heading = 'Request a quote' }: { defaultTier?: TierId; heading?: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [tier, setTier] = useState<TierId>(defaultTier);
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    if (name.trim().length < 2) return setErr('Enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr('Enter a valid email.');
    if (phone.replace(/\D/g, '').length < 10) return setErr('Enter a 10-digit phone number.');
    if (!/^\d{5}$/.test(zip)) return setErr('Enter a 5-digit ZIP code.');
    setBusy(true);
    const r = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...hp(), service_type: 'quote-request', name, email, phone, zip_code: zip, tier, message, page_source: location.pathname, attribution: getAttribution() }),
    }).then(async (res) => ({ ok: res.ok, json: await res.json().catch(() => ({})) })).catch(() => ({ ok: false, json: {} }));
    setBusy(false);
    if (!r.ok) return setErr('Something went wrong. Please try again or text us.');
    trackEvent('lead_form_submission', { service: 'quote-request', form_type: 'quote_request', quiz_completed: false });
    window.dispatchEvent(new Event('lead-submitted'));
    setDone(true);
  }

  if (done) return <p className="panel p-6">Thanks. We received your quote request and will follow up.</p>;

  return (
    <form id="quote-form" onSubmit={onSubmit} noValidate className="panel p-6 md:p-8 flex flex-col gap-3">
      <Honeypot />
      <h2 className="!text-[28px]">{heading}</h2>
      <p className="!py-0 text-[15px] text-[color:var(--muted)]">Online payment is paused. Send your details and we will follow up with a quote. Prices shown are estimates.</p>
      <label><span className="block mb-1.5 text-[13px] font-medium text-[color:var(--muted)]">Name</span><input className={input} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label><span className="block mb-1.5 text-[13px] font-medium text-[color:var(--muted)]">Email</span><input className={input} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <label><span className="block mb-1.5 text-[13px] font-medium text-[color:var(--muted)]">Phone</span><input className={input} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
      <label><span className="block mb-1.5 text-[13px] font-medium text-[color:var(--muted)]">ZIP</span><input className={input} inputMode="numeric" maxLength={5} autoComplete="postal-code" value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))} /></label>
      <label><span className="block mb-1.5 text-[13px] font-medium text-[color:var(--muted)]">Package of interest</span>
        <select className={input} value={tier} onChange={(e) => setTier(e.target.value as TierId)}>
          {TIERS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </label>
      <label><span className="block mb-1.5 text-[13px] font-medium text-[color:var(--muted)]">Message</span><textarea className={`${input} min-h-[96px]`} value={message} onChange={(e) => setMessage(e.target.value)} /></label>
      {err ? <p role="alert" className="text-coral font-medium text-[13px]">{err}</p> : null}
      <button className="btn btn-cta w-full" disabled={busy}>{busy ? 'Sending…' : 'Request a quote'}</button>
    </form>
  );
}
