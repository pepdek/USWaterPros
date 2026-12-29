import type { Metadata } from 'next';
import Link from 'next/link';
import { PHONE, PHONE_HREF } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Installation Help | US Water Pros',
  description: 'Installation options for shop equipment. Pierce County uses the local install packages. Other areas can join the waitlist or ask for help finding an installer.',
  alternates: { canonical: '/install-help' },
};

export default function InstallHelp() {
  return (
    <main id="main">
      <section className="bg-surge">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h1 className="!text-white">Installation help</h1>
          <p className="!text-white mt-4">Shop products are equipment only. Installation is not included.</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10 grid gap-6">
        <div className="panel p-6">
          <h2 className="!text-[26px]">Pierce County</h2>
          <p className="mt-2">If you want a professionally installed whole-home system in Pierce County, use the existing local packages. That checkout is separate from the shop.</p>
          <Link href="/pricing" className="btn btn-cta mt-4">See installed prices</Link>
        </div>
        <div className="panel p-6">
          <h2 className="!text-[26px]">Outside Pierce County</h2>
          <p className="mt-2">We are not selling installer referrals yet. You can shop equipment, join the install waitlist from the homepage ZIP form, or call us. We will not share your details with a plumber unless you later agree to that.</p>
          <p className="mt-3"><Link href="/shop" className="underline font-semibold">Shop equipment</Link> · <a href={PHONE_HREF} className="underline font-semibold">{PHONE}</a></p>
        </div>
      </section>
    </main>
  );
}
