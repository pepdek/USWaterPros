import { NextResponse } from 'next/server';

// Install-package card checkout is paused. This route must not create Stripe Checkout sessions.
// Past payment events still process at /api/stripe-webhook.
export async function POST() {
  return NextResponse.json({ error: 'Online payment is paused. Please request a quote.' }, { status: 410 });
}
