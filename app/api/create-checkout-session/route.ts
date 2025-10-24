/**
 * API Route: Create Stripe Checkout Session
 *
 * This endpoint creates a Stripe Checkout session for subscription payments.
 * When a user clicks "Subscribe" on the pricing page, this API is called.
 *
 * Flow:
 * 1. Client sends priceId and userId
 * 2. Server creates a Stripe Checkout session
 * 3. Client redirects user to Stripe's hosted checkout page
 * 4. After payment, user is redirected back to success_url
 *
 * @route POST /api/create-checkout-session
 */

import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: NextRequest) {
  try {
    // Parse request body to get the price ID and user ID
    const { priceId, userId } = await req.json();

    // Validate that priceId is provided
    if (!priceId) {
      return NextResponse.json(
        { error: 'Price ID is required' },
        { status: 400 }
      );
    }

    /**
     * Create a Stripe Checkout session
     * This generates a unique checkout page for the customer
     *
     * @see https://stripe.com/docs/api/checkout/sessions/create
     */
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription', // For recurring payments. Use 'payment' for one-time
      payment_method_types: ['card'], // Accept credit/debit cards
      line_items: [
        {
          price: priceId, // The Stripe Price ID from your dashboard
          quantity: 1, // Number of subscriptions (usually 1)
        },
      ],
      // Where to redirect after successful payment
      // {CHECKOUT_SESSION_ID} is replaced by Stripe with the actual session ID
      success_url: `${req.headers.get('origin')}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      // Where to redirect if user cancels
      cancel_url: `${req.headers.get('origin')}/pricing`,
      // Custom data to attach to this session (accessible in webhooks)
      metadata: {
        userId: userId || '', // Link this payment to a user
      },
    });

    // Return the session ID to the client
    // Client will use this to redirect to Stripe Checkout
    return NextResponse.json({ sessionId: session.id });
  } catch (error: any) {
    // Log error for debugging
    console.error('Error creating checkout session:', error);
    // Return error to client
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
