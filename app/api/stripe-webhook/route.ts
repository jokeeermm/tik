import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createClient } from '@/lib/supabase/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

export async function POST(req: Request) {
  const supabase = createClient();
  const body = await req.text();
  const sig = req.headers.get('stripe-signature') as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object as Stripe.Checkout.Session;
      const orderId = session.metadata?.order_id;
      const userId = session.metadata?.user_id;
      const paymentIntentId = session.payment_intent as string;

      if (orderId && userId) {
        // Update order status to 'processing' or 'completed'
        const { error: orderUpdateError } = await supabase
          .from('orders')
          .update({ status: 'processing', updated_at: new Date().toISOString() })
          .eq('id', orderId);

        if (orderUpdateError) {
          console.error('Error updating order status:', orderUpdateError);
        }

        // Insert a record into the payments table
        const { error: paymentInsertError } = await supabase
          .from('payments')
          .insert({
            order_id: orderId,
            user_id: userId,
            amount: session.amount_total ? session.amount_total / 100 : 0, // Convert cents to dollars
            currency: session.currency || 'usd',
            status: 'completed',
            transaction_id: paymentIntentId,
            payment_gateway: 'stripe',
          });

        if (paymentInsertError) {
          console.error('Error inserting payment record:', paymentInsertError);
        }
      }
      break;
    // Add more event types as needed (e.g., payment_intent.succeeded, payment_intent.payment_failed)
    default:
      console.warn(`Unhandled event type ${event.type}`);
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
