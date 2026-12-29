import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { PRIVACY_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Shop Privacy Notice | US Water Pros',
  description: 'Draft privacy notice for nationwide shop orders. Owner review required before launch.',
  alternates: { canonical: '/shop/privacy' },
};

export default function ShopPrivacy() {
  return (
    <LegalPage title="Shop privacy notice" updated="December 29, 2026 — draft for owner review">
      <p><strong>Draft for owner review.</strong> This notice covers personal information collected for nationwide shop orders. The main <a href="/privacy" className="underline">privacy policy</a> still covers the local install site. Both should be read together until the owner approves a combined update.</p>
      <h2>What a shop order collects</h2>
      <ul>
        <li>Name, email, phone number and shipping address collected by Stripe Checkout</li>
        <li>The products, quantities and order number</li>
        <li>Payment status from Stripe. We do not store card numbers</li>
      </ul>
      <h2>Who receives it</h2>
      <p>To fulfill a shop order we share the details needed to ship with:</p>
      <ul>
        <li>Stripe, which processes the payment and collects the shipping address</li>
        <li>The dropship supplier for that item, Waterdrop or Crystal Quest, so they can ship to you</li>
        <li>The shipping carrier used by that supplier</li>
        <li>Netlify, Supabase and our email provider, which host the site and order records</li>
      </ul>
      <p>We do not sell shop customer lists. Install-lead sharing with outside plumbers is a separate program and is not part of shop checkout.</p>
      <h2>Contact</h2>
      <p>Privacy requests: <a href={`mailto:${PRIVACY_EMAIL}`} className="underline">{PRIVACY_EMAIL}</a>.</p>
    </LegalPage>
  );
}
