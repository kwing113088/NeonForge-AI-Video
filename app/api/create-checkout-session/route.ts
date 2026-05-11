import { NextRequest, NextResponse } from 'next/server';
import { stripe, PRICES, DOMAIN } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    const { tier, customerEmail } = await req.json();
    const priceMap: Record<string, string> = {
      starter: PRICES.starter,
      pro: PRICES.pro,
      enterprise: PRICES.enterprise,
    };
    const priceId = priceMap[tier];
    if (!priceId) return NextResponse.json({ error: 'Invalid tier' }, { status: 400 });

    if (tier === 'enterprise') {
      return NextResponse.json({ url: `mailto:sales@istulsa.info?subject=Enterprise $9,999` });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      customer_email: customerEmail,
      allow_promotion_codes: true,
      billing_address_collection: 'required',
      automatic_tax: { enabled: true },
      tax_id_collection: { enabled: true },
      success_url: `${DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${DOMAIN}/pricing`,
      metadata: { tier, business: 'NeonForge AI Video' },
    });
    return NextResponse.json({ url: session.url });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
