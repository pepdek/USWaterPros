'use client';
import { useState } from 'react';

export default function QuoteForm({ productId }: { productId: string }) {
  const [msg, setMsg] = useState('');
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const r = await fetch('/api/shop/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId, name: fd.get('name'), email: fd.get('email'), zip: fd.get('zip'), website: fd.get('website') }) });
    setMsg(r.ok ? 'Quote request sent. We will reply by email.' : 'Could not send the request. Please try again.');
  }
  return (
    <form onSubmit={onSubmit} className="mt-4 grid gap-3 max-w-md">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label>Name<input name="name" className="field mt-1" required /></label>
      <label>Email<input name="email" type="email" className="field mt-1" required /></label>
      <label>ZIP<input name="zip" className="field mt-1" inputMode="numeric" maxLength={5} required /></label>
      <button className="btn btn-cta" type="submit">Request a freight quote</button>
      {msg && <p role="status">{msg}</p>}
    </form>
  );
}
