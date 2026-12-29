import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';
import { PHONE, PHONE_HREF, SUPPORT_EMAIL } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Shop Shipping and Returns | US Water Pros',
  description: 'Draft shipping, return and warranty terms for equipment-only filter orders. Owner review required before launch.',
  alternates: { canonical: '/shop/shipping-and-returns' },
};

export default function ShippingReturns() {
  return (
    <LegalPage title="Shop shipping and returns" updated="December 29, 2026 — draft for owner review">
      <p><strong>Draft for owner review.</strong> These terms apply only to equipment sold in the nationwide shop at uswaterpros.com/shop. They do not apply to Pierce County installed systems. The local install offer keeps its own terms, including the current install refund promise.</p>
      <h2>What you are buying</h2>
      <p>Shop products are equipment only. Installation is not included. US Water Pros is the seller. Waterdrop or Crystal Quest may ship the item directly to you after we place the supplier order.</p>
      <h2>Shipping</h2>
      <ul>
        <li>We currently plan to ship to addresses in the United States. Alaska, Hawaii and US territories stay on hold until each supplier confirms those destinations.</li>
        <li>Shipping charges shown on this preview are placeholders. Final rates will be confirmed with each supplier before launch.</li>
        <li>If a cart contains items from more than one supplier, the items may arrive in separate packages on different days.</li>
        <li>Delivery estimates will be published after supplier handling times and Stripe payout timing are confirmed. We do not order from a supplier until payment has cleared.</li>
      </ul>
      <h2>Returns</h2>
      <p>Suggested starting terms, only if both suppliers accept them:</p>
      <ul>
        <li>Unused, unopened products may be returned within 30 days of delivery.</li>
        <li>Opened filters, used cartridges and installed equipment are not returnable unless the item arrived damaged or defective.</li>
        <li>Contact us before sending anything back. We will give a return authorization and the supplier return address.</li>
        <li>Who pays return shipping is still to be confirmed with the suppliers and the owner. Damaged or wrong items should be reported promptly with photos.</li>
      </ul>
      <p>Do not rely on the site-wide sentence “every order is 100% refundable” for a shop purchase. That sentence describes the local install offer.</p>
      <h2>Warranty</h2>
      <p>Manufacturer warranty terms apply to shop equipment. US Water Pros will help you start a warranty claim. Confirm each supplier’s warranty process before launch.</p>
      <h2>Contact</h2>
      <p>Call or text <a href={PHONE_HREF} className="underline">{PHONE}</a> or email <a href={`mailto:${SUPPORT_EMAIL}`} className="underline">{SUPPORT_EMAIL}</a>.</p>
    </LegalPage>
  );
}
