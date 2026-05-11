import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature')!;
  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  switch (event.type) {
    case 'checkout.session.completed':
      const s = event.data.object as any;
      console.log('✅ Payment:', s.id, s.customer_email, s.metadata?.tier);
      // TODO: create NeonForge account, generate API key, email welcome
      break;
    case 'invoice.payment_succeeded':
      console.log('💰 Renewal:', event.data.object.id);
      break;
    case 'invoice.payment_failed':
      console.log('❌ Failed:', (event.data.object as any).customer_email);
      // TODO: alert support +1 (814) 665-2125
      break;
    case 'customer.subscription.deleted':
      console.log('🗑️ Canceled');
      break;
  }
  return NextResponse.json({ received: true });
}
