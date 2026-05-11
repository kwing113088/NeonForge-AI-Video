import { NextResponse } from 'next/server';
import { stripe, PRICES } from '@/lib/stripe';
export async function GET() {
  const [s, p, e] = await Promise.all([
    stripe.prices.retrieve(PRICES.starter),
    stripe.prices.retrieve(PRICES.pro),
    stripe.prices.retrieve(PRICES.enterprise),
  ]);
  return NextResponse.json({ starter: s, pro: p, enterprise: e });
}
