import { NextRequest, NextResponse } from 'next/server';
import { stripe, DOMAIN } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  const { customerId } = await req.json();
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${DOMAIN}/account`,
  });
  return NextResponse.json({ url: session.url });
}
